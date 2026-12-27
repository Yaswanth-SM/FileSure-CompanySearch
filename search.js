/*
 * search.js — Pure, dependency-free matching and ranking for companies.csv.
 *
 * Exposed as window.CompanySearch in the browser (and module.exports in Node
 * so the matching rules can be tested from the command line).
 *
 * Rank order (lower tier number = better match):
 *   0  Exact company number (CIN)
 *   1  Partial company number (starts-with before substring)
 *   2  Company number with 1 typo/swap (near-full length)
 *   3  Exact name (ignores trailing "Private Limited" / "Limited")
 *   4  Name prefix (ignores trailing "Private Limited" / "Limited")
 *   5  All query words match (exact word, or prefix on the last word)
 *   6  Fuzzy or spacing match (Damerau-Levenshtein, adjacent-word join,
 *      and optional prefix on the last word)
 *
 * Within name tiers (3-6), a current-name match always ranks above an
 * old-name match. Tie-breaker: fewer edits, Active first, newer
 * incorporation date, then alphabetical company_number.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.CompanySearch = api;
  }
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';

  const MAX_QUERY_LENGTH = 120;

  const TIER = {
    CIN_EXACT: 0,
    CIN_PARTIAL: 1,
    CIN_FUZZY: 2,
    NAME_EXACT: 3,
    NAME_PREFIX: 4,
    NAME_ALL_WORDS: 5,
    NAME_FUZZY: 6,
  };

  // Words treated as equivalent during normalization (1-to-1 so word
  // indices still line up with the original display text for highlighting).
  const WORD_ALIASES = {
    pvt: 'private',
    ltd: 'limited',
  };

  /**
   * Split raw text into alphanumeric words along with their character offsets
   * in the original string. Used for both normalization and safe highlighting.
   */
  function extractTokens(text) {
    const tokens = [];
    const pattern = /[A-Za-z0-9]+/g;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const lower = match[0].toLowerCase();
      tokens.push({
        norm: WORD_ALIASES[lower] || lower,
        start: match.index,
        end: match.index + match[0].length,
      });
    }
    return tokens;
  }

  /**
   * Normalize a company name for equality and duplicate counting:
   * lowercase, drop punctuation (so "(India)" === "India"), expand Pvt/Ltd,
   * and collapse whitespace.
   */
  function normalizeText(text) {
    if (!text) return '';
    return extractTokens(text)
      .map((t) => t.norm)
      .join(' ');
  }

  /**
   * Remove a trailing "private limited" or "limited" suffix for exact/prefix
   * ranking. Leaves the original text untouched and avoids returning "".
   */
  function stripLegalSuffix(normalized) {
    if (!normalized) return '';
    if (normalized.endsWith(' private limited')) {
      return normalized.slice(0, -' private limited'.length);
    }
    if (normalized.endsWith(' limited')) {
      return normalized.slice(0, -' limited'.length);
    }
    return normalized;
  }

  /** Uppercase CIN with spaces and hyphens removed. */
  function normalizeCin(text) {
    if (!text) return '';
    return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  /**
   * Precompute normalized search fields once per CSV row so keystrokes stay
   * instant even with fuzzy matching over all 600 companies.
   */
  function prepareCompany(row) {
    const nameTokens = extractTokens(row.name || '');
    const oldTokens = extractTokens(row.old_name || '');
    const normName = nameTokens.map((t) => t.norm).join(' ');
    const normOld = oldTokens.map((t) => t.norm).join(' ');

    return {
      ...row,
      cinNorm: normalizeCin(row.company_number),
      nameTokens,
      oldTokens,
      normName,
      normOld,
      coreName: stripLegalSuffix(normName),
      coreOld: stripLegalSuffix(normOld),
    };
  }

  /**
   * Count how many companies in the full dataset share each normalized name
   * (treating Pvt/Private, Ltd/Limited, case, and "(India)"/"India" as equal).
   */
  function buildNameCounts(preparedRows) {
    const counts = new Map();
    for (const row of preparedRows) {
      counts.set(row.normName, (counts.get(row.normName) || 0) + 1);
    }
    return counts;
  }

  /**
   * Restricted Damerau-Levenshtein distance (Optimal String Alignment).
   * Counts insertion, deletion, substitution, AND adjacent letter swaps
   * (e.g. "udyaan" <-> "udayan") as 1 edit. Returns maxDist + 1 early if
   * the strings cannot possibly be within maxDist edits.
   */
  function damerauLevenshtein(a, b, maxDist) {
    const m = a.length;
    const n = b.length;
    if (a === b) return 0;
    if (Math.abs(m - n) > maxDist) return maxDist + 1;

    // Store two previous rows plus the current row for transposition checks.
    let prevPrev = null;
    let prev = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;

    for (let i = 1; i <= m; i++) {
      const curr = new Array(n + 1);
      curr[0] = i;
      let rowMin = curr[0];

      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let best = Math.min(
          prev[j] + 1,      // deletion
          curr[j - 1] + 1,  // insertion
          prev[j - 1] + cost // substitution
        );

        // Adjacent transposition: "ya" <-> "ay" costs 1 edit total.
        if (
          i > 1 &&
          j > 1 &&
          a[i - 1] === b[j - 2] &&
          a[i - 2] === b[j - 1]
        ) {
          best = Math.min(best, prevPrev[j - 2] + 1);
        }

        curr[j] = best;
        if (best < rowMin) rowMin = best;
      }

      if (rowMin > maxDist) return maxDist + 1;
      prevPrev = prev;
      prev = curr;
    }

    return prev[n];
  }

  /** Conservative typo budget based on word length. */
  function maxEditsFor(length) {
    if (length <= 3) return 0;
    if (length <= 6) return 1;
    return 2;
  }

  /**
   * Match a single query word against one target token.
   * Returns { kind, edits, prefixLen } or null.
   */
  function matchWord(qWord, tWord, allowPrefix) {
    if (tWord === qWord) {
      return { kind: 'exact', edits: 0, prefixLen: 0 };
    }
    if (allowPrefix && qWord.length >= 2 && tWord.startsWith(qWord)) {
      return { kind: 'prefix', edits: 0, prefixLen: qWord.length };
    }
    const maxDist = maxEditsFor(qWord.length);
    if (maxDist > 0) {
      const dist = damerauLevenshtein(qWord, tWord, maxDist);
      if (dist <= maxDist) {
        return { kind: 'fuzzy', edits: dist, prefixLen: 0 };
      }
      // Also allow a fuzzy match against the start of a longer target word
      // when this is the last (possibly half-typed) query word.
      if (allowPrefix && qWord.length >= 4 && tWord.length > qWord.length) {
        const prefixDist = damerauLevenshtein(
          qWord,
          tWord.slice(0, qWord.length),
          1
        );
        if (prefixDist <= 1) {
          return { kind: 'fuzzy', edits: prefixDist + 0.5, prefixLen: qWord.length };
        }
      }
    }
    return null;
  }

  /** Convert matched word positions into [start, end] offsets on raw text. */
  function buildRanges(tokens, selections) {
    const ranges = [];
    for (const sel of selections) {
      const token = tokens[sel.index];
      if (!token) continue;
      const end =
        sel.prefixLen > 0 && sel.prefixLen < token.end - token.start
          ? token.start + sel.prefixLen
          : token.end;
      ranges.push({ start: token.start, end });
    }
    return mergeRanges(ranges);
  }

  function mergeRanges(ranges) {
    if (ranges.length <= 1) return ranges;
    const sorted = ranges.slice().sort((a, b) => a.start - b.start);
    const merged = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      const last = merged[merged.length - 1];
      if (sorted[i].start <= last.end) {
        last.end = Math.max(last.end, sorted[i].end);
      } else {
        merged.push(sorted[i]);
      }
    }
    return merged;
  }

  /**
   * Build character highlight ranges for exact/prefix core matches using the
   * actual raw token positions so punctuation like "(India)" stays aligned.
   */
  function buildPrefixRanges(tokens, wordCount, lastPrefixLen) {
    const selections = [];
    for (let i = 0; i < wordCount && i < tokens.length; i++) {
      selections.push({
        index: i,
        prefixLen: i === wordCount - 1 && lastPrefixLen ? lastPrefixLen : 0,
      });
    }
    return buildRanges(tokens, selections);
  }

  /**
   * Try to match every query word against a target's token list.
   * Supports adjacent query-word joining (e.g. "blue peak" -> "bluepeak")
   * and prefix matching on the last query word (e.g. "kaveria tradi").
   */
  function matchWords(queryWords, targetTokens) {
    const used = new Set();
    const selections = [];
    let totalEdits = 0;
    let usedFuzzyOrJoin = false;
    let usedPrefix = false;

    for (let qi = 0; qi < queryWords.length; qi++) {
      const qWord = queryWords[qi];
      const isLast = qi === queryWords.length - 1;

      // 1. Check a single-word match, picking the lowest-cost unused token.
      let best = null;
      for (let ti = 0; ti < targetTokens.length; ti++) {
        if (used.has(ti)) continue;
        const m = matchWord(qWord, targetTokens[ti].norm, isLast);
        if (!m) continue;
        const rank = m.kind === 'exact' ? 0 : m.kind === 'prefix' ? 1 : 2;
        if (!best || rank < best.rank || (rank === best.rank && m.edits < best.edits)) {
          best = { ti, rank, ...m, consumed: 1 };
        }
        if (rank === 0) break;
      }

      // 2. If exact/prefix didn't hit, also try joining this word with the
      //    next query word (handles spacing typos like "blue peak").
      if ((!best || best.rank === 2) && qi + 1 < queryWords.length) {
        const joined = qWord + queryWords[qi + 1];
        const joinedIsLast = qi + 1 === queryWords.length - 1;
        for (let ti = 0; ti < targetTokens.length; ti++) {
          if (used.has(ti)) continue;
          const m = matchWord(joined, targetTokens[ti].norm, joinedIsLast);
          if (!m) continue;
          const penalty = 0.25; // tiny cost so true single-word matches win ties
          const rank = m.kind === 'exact' ? 0 : m.kind === 'prefix' ? 1 : 2;
          if (
            !best ||
            m.edits + penalty < best.edits ||
            (best.rank === 2 && rank < 2)
          ) {
            best = {
              ti,
              rank,
              kind: 'join',
              edits: m.edits + penalty,
              prefixLen: m.prefixLen,
              consumed: 2,
            };
          }
        }
      }

      if (!best) return null;

      used.add(best.ti);
      selections.push({ index: best.ti, prefixLen: best.prefixLen });
      totalEdits += best.edits;
      if (best.kind === 'fuzzy' || best.kind === 'join') usedFuzzyOrJoin = true;
      if (best.kind === 'prefix') usedPrefix = true;
      if (best.consumed === 2) qi++; // skip the word we merged
    }

    return {
      tier: usedFuzzyOrJoin ? TIER.NAME_FUZZY : TIER.NAME_ALL_WORDS,
      penalty: totalEdits + (usedPrefix ? 0.1 : 0),
      ranges: buildRanges(targetTokens, selections),
    };
  }

  /** Score one name field (current name or old name) against the query. */
  function scoreNameField(queryNorm, queryCore, queryWords, tokens, normText, coreText) {
    if (!normText || !queryNorm) return null;

    // Tier 3: Exact match ignoring trailing "Private Limited" / "Limited".
    if (coreText === queryCore) {
      const fullExactPenalty = normText === queryNorm ? 0 : 0.1;
      const wordCount = queryCore ? queryCore.split(' ').length : tokens.length;
      return {
        tier: TIER.NAME_EXACT,
        penalty: fullExactPenalty,
        ranges: buildPrefixRanges(tokens, wordCount, 0),
      };
    }

    // Tier 4: Prefix match ignoring trailing "Private Limited" / "Limited".
    if (queryCore && coreText.startsWith(queryCore)) {
      const qWords = queryCore.split(' ');
      const lastWord = qWords[qWords.length - 1];
      const lastTarget = tokens[qWords.length - 1]?.norm || '';
      const isWholeLastWord = lastTarget === lastWord;
      return {
        tier: TIER.NAME_PREFIX,
        penalty: isWholeLastWord ? 0 : 0.1,
        ranges: buildPrefixRanges(
          tokens,
          qWords.length,
          isWholeLastWord ? 0 : lastWord.length
        ),
      };
    }

    // Tier 5 (all words) and Tier 6 (fuzzy / spacing typos).
    return matchWords(queryWords, tokens);
  }

  /** Score the company number (CIN) against a CIN-like query. */
  function scoreCin(cinQuery, cinNorm) {
    if (!cinQuery || !cinNorm) return null;
    if (cinQuery === cinNorm) {
      return {
        tier: TIER.CIN_EXACT,
        penalty: 0,
        ranges: [{ start: 0, end: cinNorm.length }],
      };
    }

    // Only attempt partial/fuzzy CIN matching when the query has no spaces
    // and includes at least one digit, so plain words never match CINs.
    const hasDigit = /\d/.test(cinQuery);
    if (!hasDigit) return null;

    if (cinQuery.length >= 4) {
      const idx = cinNorm.indexOf(cinQuery);
      if (idx !== -1) {
        return {
          tier: TIER.CIN_PARTIAL,
          penalty: idx === 0 ? 0 : 0.5,
          ranges: [{ start: idx, end: idx + cinQuery.length }],
        };
      }
    }

    // Near-full CIN with 1 wrong/missing/extra/swapped character.
    if (Math.abs(cinQuery.length - cinNorm.length) <= 1) {
      const dist = damerauLevenshtein(cinQuery, cinNorm, 1);
      if (dist === 1) {
        return {
          tier: TIER.CIN_FUZZY,
          penalty: 1,
          ranges: [{ start: 0, end: cinNorm.length }],
        };
      }
    }

    return null;
  }

  /**
   * Find the single best match for one company row.
   * Returns null if there is no match.
   */
  function matchCompany(row, parsedQuery) {
    let best = null;

    if (parsedQuery.cinCandidate) {
      const cinMatch = scoreCin(parsedQuery.cinQuery, row.cinNorm);
      if (cinMatch) {
        best = {
          field: 'cin',
          isOldName: false,
          ...cinMatch,
        };
      }
    }

    // Short-circuit if we already have an exact CIN match.
    if (best && best.tier === TIER.CIN_EXACT) return best;

    const currentMatch = scoreNameField(
      parsedQuery.norm,
      parsedQuery.core,
      parsedQuery.words,
      row.nameTokens,
      row.normName,
      row.coreName
    );
    if (currentMatch) {
      const candidate = { field: 'name', isOldName: false, ...currentMatch };
      if (!best || compareMatches(candidate, best) < 0) {
        best = candidate;
      }
    }

    if (row.normOld) {
      const oldMatch = scoreNameField(
        parsedQuery.norm,
        parsedQuery.core,
        parsedQuery.words,
        row.oldTokens,
        row.normOld,
        row.coreOld
      );
      if (oldMatch) {
        const candidate = { field: 'old_name', isOldName: true, ...oldMatch };
        if (!best || compareMatches(candidate, best) < 0) {
          best = candidate;
        }
      }
    }

    return best;
  }

  /** Compare two match metadata objects (smaller comes first). */
  function compareMatches(a, b) {
    if (a.tier !== b.tier) return a.tier - b.tier;
    if (a.isOldName !== b.isOldName) return a.isOldName ? 1 : -1;
    if (a.penalty !== b.penalty) return a.penalty - b.penalty;
    return 0;
  }

  /** Default tie-breaker: Active first, newer date, alphabetical CIN. */
  function compareRows(a, b) {
    const aActive = a.status === 'Active' ? 0 : 1;
    const bActive = b.status === 'Active' ? 0 : 1;
    if (aActive !== bActive) return aActive - bActive;
    if (a.incorporated !== b.incorporated) {
      return a.incorporated < b.incorporated ? 1 : -1;
    }
    return a.company_number.localeCompare(b.company_number);
  }

  /** Parse raw user input once before looping through all companies. */
  function parseQuery(rawQuery) {
    const trimmed = (rawQuery || '').trim();
    const truncated = trimmed.length > MAX_QUERY_LENGTH;
    const effective = truncated ? trimmed.slice(0, MAX_QUERY_LENGTH) : trimmed;
    const norm = normalizeText(effective);
    const cinQuery = normalizeCin(effective);
    const hasSpaces = /\s/.test(effective);

    return {
      effective,
      truncated,
      norm,
      core: stripLegalSuffix(norm),
      words: norm ? norm.split(' ') : [],
      cinQuery,
      cinCandidate: !hasSpaces && /\d/.test(cinQuery),
    };
  }

  /**
   * Search and rank companies.
   * Returns an array of { company, match } sorted from best to worst.
   */
  function rankCompanies(preparedRows, rawQuery) {
    const parsed = parseQuery(rawQuery);
    if (!parsed.norm && !parsed.cinCandidate) return [];

    const results = [];
    for (const company of preparedRows) {
      const match = matchCompany(company, parsed);
      if (match) results.push({ company, match });
    }

    results.sort((a, b) => {
      const cmp = compareMatches(a.match, b.match);
      return cmp !== 0 ? cmp : compareRows(a.company, b.company);
    });

    return results;
  }

  return {
    MAX_QUERY_LENGTH,
    TIER,
    extractTokens,
    normalizeText,
    stripLegalSuffix,
    normalizeCin,
    prepareCompany,
    buildNameCounts,
    damerauLevenshtein,
    parseQuery,
    rankCompanies,
    compareRows,
  };
});
