# Project build and Antigravity prompt

**Created:** 12/26/2026 19:24:10  
**Updated:** 12/27/2026 23:35:46  
**Exported:** 12/28/2026 0:03:31  
**Link:** [https://claude.ai/chat/bb2764ae-3f84-3adc-9aa2-731c10e4eae5](https://claude.ai/chat/bb2764ae-3f84-3adc-9aa2-731c10e4eae5)  

## User:

> 12/26/2026 19:24:11

```text
Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the [Send your work](https://careers.filesure.in/project/send) tab by Tuesday, 29 December at 11:59 pm India time.

The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:

Find companies by name, old name or company number, even with a spelling mistake
Show enough to tell two similar companies apart
Filter by state and status
Make it clear when nothing matches, and what to try next
[Download the company list (CSV)](https://careers.filesure.in/public/data/companies.csv)

Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

Design counts as much as the code. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll search for misspelt names, old names and near-twins.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
```

this is the project i need to submit and i need to record what all the things i have done so help me out to build me this project and first explain about project and then give prompt for the antigravity to complete the project

## Assistant:

> 12/26/2026 19:24:36

> Checking the deadline and saving-chats requirements.
>
> - Checking the deadline and saving-chats requirements.
> - **Done**

I'll check the company list and how Antigravity saves chats first, so the prompt fits your actual data.

> Planning the phased prompts for the site.
>
> - Updating memory
> - [careers.filesure.in/public/data/companies.csv (filesure.in)](https://careers.filesure.in/public/data/companies.csv)
> - Google Antigravity export chat history to markdown
> - Planning the phased prompts for the site.
> - **Done**

## The project

You're building a **one-page company search** over 600 made-up companies. People type names badly, and your page should still find the right one. It's due **Tuesday 29 December, 11:59 pm IST**.

The CSV has `company_number, name, old_name, state, incorporated, status, paid_up_capital_inr`. The tricky parts:

- **Near-twins:** "Manthan Logistics Private Limited" is registered several times, so each result needs state, year, status and number.
- **Old names that clash:** "Udayan Healthcare Limited" is a current name for some companies and the old name of another.
- **Inconsistent writing:** "Pvt Ltd" vs "Private Limited", and "(India)" vs "India".

You submit a live link, a public GitHub repo, all your AI chats as `.md` files, and a 5 to 10 minute video with your camera on.

## Prompt for Antigravity

Put `companies.csv` in an empty folder, open it in Antigravity and paste this:

```
I'm building a take-home project: a company search page over companies.csv
(600 made-up Indian companies). Users are CAs, lawyers and business owners.
It's judged on design as much as code, and I must explain every part and
change it live in an interview, so keep the code simple.

Stack: plain HTML, CSS and JavaScript. No framework, no build step.
It will be hosted on GitHub Pages.

Search:
- Match current name, old name and company number, tolerating typos.
- Treat Pvt/Private, Ltd/Limited, "(India)"/India, case and punctuation
  as equivalent.
- Rank: exact number, exact name, prefix, all words, then fuzzy.
  A current-name match ranks above an old-name match.
- Write the matching in a small, commented file of its own, no library.

Results:
- Show name, number, state, incorporation date, status and paid-up
  capital (in lakh/crore).
- Say when a result matched on its old name, and highlight what matched.
- Make near-identical companies easy to tell apart.
- Filters for state and status, with a clear-all option.

States to design: empty search box, no matches (suggest what to try,
including removing filters), 1 or 2 characters, very long input, many
results, and CSV failing to load.

Design: calm, trustworthy, readable, mobile first, good on a laptop too,
keyboard accessible. Status must not rely on colour alone.

First, read the CSV and give me a short plan and your design choices.
Don't write code until I approve.
```

## After it builds

Test these yourself, then tell Antigravity exactly what looked wrong:

- `manthan logistic`
- `kaveria foods`
- `udayan healthcare`
- `U41667KA1994PTC104110`
- `qwxzzz`
- a 300-character paste
- all of it again on your phone

## Keeping your record

- **Notes:** after each round, write three lines in `NOTES.md`: what you asked, what went wrong, how you fixed it. This prepares you for the video, but don't read from it on camera.
- **This chat:** it counts too. Export it with a chat-export extension into `ai-chats/`.
- **Antigravity chats:** test the export today. A user [reported in September](https://discuss.ai.google.dev/t/experiencing-issues-with-conversation-export/180854) that the Export Conversation button appeared to do nothing. Open your saved file and check your own messages are there.

Try to have it live by Sunday night, so Monday is for fixes and the video. Read the plan Antigravity gives you and paste it here if you'd like a second opinion before approving.

---

**Sources:**

- [Experiencing issues with conversation export](https://discuss.ai.google.dev/t/experiencing-issues-with-conversation-export/180854)
- [# Experiencing issues with conversation export](https://discuss.ai.google.dev/t/experiencing-issues-with-conversation-export/180854.md)
- [Long conversation will not open / cannot export](https://discuss.ai.google.dev/t/long-conversation-will-not-open-cannot-export/188623)
- [antigravity history](https://pypi.org/project/antigravity-history/)
- [pypi.org](https://pypi.org/project/antigravity-history/0.2.5/)
- [pypi.org](https://pypi.org/project/antigravity-history/0.2.1/)
- [Import/exports chats](https://discuss.ai.google.dev/t/import-exports-chats/172993)

## User:

> 12/26/2026 19:31:29

```text
What I found in companies.csv
600 companies, 7 columns: company_number, name, old_name, state, incorporated, status, paid_up_capital_inr. No quoted fields or missing values except old_name.
10 states: Delhi (70), Uttar Pradesh (70), Gujarat (67), Rajasthan (65), Karnataka (62), Maharashtra (60), West Bengal (57), Tamil Nadu (52), Kerala (52), Telangana (45).
4 statuses: Active (339), Amalgamated (91), Strike Off (85), Under Liquidation (85).
Company numbers (CIN): 600 unique, all 21 chars, starting with U (506 PTC, 94 PLC). The 4-digit year inside each CIN matches incorporated.
Paid-up capital: ₹2 lakh to ₹4.99 crore, all exact multiples of ₹1 lakh (126 under ₹1 Cr, 474 at or above ₹1 Cr).
Dates: 1985-01-05 to 2024-12-17.
Name quirks relevant to search:
old_name is present on 90 rows — and Pvt / Ltd appear only there (35 each).
(India) appears on 20 current names; India appears on 211.
53 old names match another company's current name (so ranking current name above old name matters immediately).
132 exact duplicate names (up to 5 identical rows, e.g. Manthan Logistics Private Limited), including 28 same-name + same-state collisions (e.g. 3 Indrayani Chemicals Private Limited in Rajasthan) and 7 pairs that differ only by (India) vs India.
Proposed file structure

Plain HTML, CSS, and JS — zero build step, GitHub Pages–ready:

index.html — semantic layout, search form, filters, live status region, results list, and empty/error states.
styles.css — mobile-first layout, CSS custom properties (tokens), calm ledger aesthetic, accessible focus and status styles.
search.js — self-contained, commented matching & ranking module (normalizeText, levenshtein, rankCompanies, highlightMatches) with no libraries.
app.js — CSV loading & parsing, Indian currency/date formatting, filters, pagination, keyboard shortcuts, and safe DOM rendering (textContent / <mark>, no unsafe innerHTML).
Search & ranking (search.js)
Normalization
Lowercase, strip punctuation ((, ), ., ,, -, &) to spaces, collapse whitespace.
Replace whole words pvt → private, ltd → limited. Because punctuation is stripped, (India) and India normalize identically.
Company numbers: uppercase and strip spaces/hyphens.
Ranking tiers (each row gets its best match across company_number, name, then old_name):
Exact company number
Exact normalized name (current before old)
Prefix match (current before old)
All query words match (exact word match before prefix; current before old)
Fuzzy match via simple bounded Levenshtein distance — e.g. max 1 edit for 4–6 char words, max 2 for 7+ char words — capped to avoid slow/noisy matches (current before old)
Tie-breaker within the same tier: Active first, then newer incorporation date, then alphabetical CIN (easy to tweak live in the interview).
Highlighting
Highlight matched characters/words with <mark> in the current name, CIN, or old_name.
If the match came from old_name, display a clear Matched old name label and show Formerly: … prominently under the current name.
Also show Formerly: … subtly on current-name matches when an old_name exists (helpful for due diligence).
Results & disambiguation
Each card shows:
Company name + status pill (distinct SVG icon + label + soft tint — never colour alone).
CIN in monospace (tabular-nums), clearly separated.
Distinguishing line: State · Inc. DD Mon YYYY · Paid-up ₹X.XX Cr (or ₹X L / ₹X.XX L below ₹1 Cr).
Formerly: line when applicable, plus the Matched old name badge when that's why it matched.
Telling near-identical companies apart:
When multiple results in the current result set share the same normalized name, show a subtle note on those cards (e.g. 1 of 3 with this name or 3 companies share this name) so users immediately look at the state, year, CIN, and capital row to pick the right entity.
Filters: State and Status <select> controls (clean on mobile, native keyboard access) plus a Clear all button whenever a query or filter is active.
States designed
State	Behaviour
Empty search box	Calm intro with dataset summary (600 companies) and a few clickable example searches (a CIN, an old name, a (India) name, a typo, and a duplicate name). Active filters still work to browse.
1–2 characters	Calm prompt: "Enter at least 3 characters to search names (or paste a full CIN)." Avoids noisy fuzzy hits; filters still apply if chosen.
No matches	Clear message showing what was searched, suggestions to try (spelling, shorter name, old name, CIN), and quick buttons to Remove filters / Clear search.
Very long input	Cap matching at 120 characters with a gentle inline notice so layout and performance stay steady.
Many results	Result count summary (e.g. "Showing 25 of 142 matches") with a Show 25 more button to keep scrolling fast.
CSV fails to load	Friendly error state explaining the likely cause (network error or opening via file:// instead of a local server / GitHub Pages) with a Retry button.
Visual & accessibility choices
Tone: calm, trustworthy, legal/accounting ledger feel — warm off-white background, crisp white cards, deep slate ink, muted navy/indigo accent, hairline borders, no flashy gradients or clutter.
Typography: clean system sans-serif stack (zero external requests, instant load) + ui-monospace for CINs, tabular-nums for dates and capital.
Layout: mobile-first single column, comfortable reading width (~800px centered) on laptop.
Accessibility: semantic landmarks, proper <label>s, aria-live="polite" result count announcements, visible focus rings, WCAG AA contrast, Escape to clear the search box (optional / to focus). Status uses icon + text + subtle tint so colour is never the only cue.
Quick check before I build

Does this plan look good, or would you like to adjust anything first — for example:

Capital format: ₹4.29 Cr / ₹6 L (trim trailing .00) vs always 2 decimals (₹6.00 L)?
Tie-breaker: Active first (as proposed) vs strict alphabetical?
Should 1–2 characters show a gentle prompt (as proposed) or still run strict prefix matching?
```

## Assistant:

> 12/26/2026 19:31:41

> Checking how fuzzy matching handles typos and spacing.
>
> - Checking how fuzzy matching handles typos and spacing.
> - **Done**

It's a strong plan, but fix a few search gaps before approving. Paste this into Antigravity:

```
The plan is good. Make these changes before you build:

1. Spacing typos: "blue peak" should find Bluepeak and "lotus field"
   should find Lotusfield.
2. Count two swapped letters as one edit, so "udyaan" finds Udayan.
3. Allow a half-typed last word together with a typo earlier,
   e.g. "kaveria tradi".
4. When ranking exact and prefix matches, ignore the ending
   "Private Limited" / "Limited", but still display it.
5. Company numbers should also match partially and with one wrong
   character. Rank these below an exact number.
6. Work out "N companies share this name" from all 600 rows, not just
   the current results, so filtering doesn't hide the warning.
   Treat "(India)" and "India" as the same name here.

Your questions: trim trailing .00, keep Active first as the tie-breaker,
and keep the prompt for 1-2 characters.

After building, test these changes with the examples above and tell me
honestly which ones fail.
```

Point 6 matters most for design. If someone filters to one state and the warning disappears, they may think they've found the only company with that name.

Before you send it, make sure you can explain each point, since they may ask in the live round. **Levenshtein distance** is the number of single-letter insertions, deletions or replacements needed to turn one word into another. Plain Levenshtein counts a swap as two, which is why point 2 is there.

## User:

> 12/27/2026 21:38:16

yes it had build the things and let me say you the results

## Assistant:

> 12/27/2026 21:38:19

Go ahead. For each search that went wrong, tell me **what you typed, what you expected and what showed up**. Screenshots are even better, especially from your phone.

If you haven't tried them all yet, run these:

| Type this | What should happen |
|---|---|
| `blue peak` | Bluepeak companies appear |
| `udyaan` | Udayan companies appear |
| `kaveria tradi` | Kaveriya Trading companies appear |
| `manthan logistics` | Several matches, easy to tell apart |
| `udayan healthcare` | Current names rank above the old-name match |
| `U41667KA1994PTC10411` (last digit missing) | Manthan Logistics, Karnataka |
| `qwxzzz` | A helpful "no matches" message |

Also filter `manthan logistics` to one state and check that the card still warns you other companies share the name. And paste in a very long sentence to see whether the layout holds.

## User:

> 12/27/2026 21:39:12

```text
Company name, former name, or company number (CIN)
blue peak

Treats Pvt/Private, Ltd/Limited, and (India)/India as the same. Press / to search, Esc to clear.

State

All states
Status

All statuses
Clear all
25 companies found
Bluepeak Healthcare Private Limited
Active
U26088TG2021PTC126852
Copy
Close spelling / spacing match
Formerly: Everline Steels Private Limited
State
Telangana
Incorporated
7 Jan 2021
Paid-up capital
₹1.58 Cr
Bluepeak Electricals Private Limited
Active
U78052DL2020PTC108494
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Delhi
Incorporated
23 Mar 2020
Paid-up capital
₹1.84 Cr
Bluepeak Textiles Private Limited
Active
U56965RJ2019PTC139456
Copy
Close spelling / spacing match
Formerly: Udayan Textiles Private Limited
State
Rajasthan
Incorporated
4 Nov 2019
Paid-up capital
₹3.61 Cr
Bluepeak Steels Private Limited
Active
U83181KL2017PTC178912
Copy
Close spelling / spacing match
State
Kerala
Incorporated
13 Jun 2017
Paid-up capital
₹2.57 Cr
Bluepeak Textiles India Private Limited
Active
U72573WB2013PTC107809
Copy
Close spelling / spacing match
State
West Bengal
Incorporated
19 Mar 2013
Paid-up capital
₹4 Cr
Bluepeak Software Private Limited
Active
U67635DL2004PTC157677
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Delhi
Incorporated
19 Oct 2004
Paid-up capital
₹4.59 Cr
Bluepeak Infra India Private Limited
Active
U20298TN2003PTC150690
Copy
Close spelling / spacing match
State
Tamil Nadu
Incorporated
21 Oct 2003
Paid-up capital
₹4.38 Cr
Bluepeak Foods Private Limited
Active
U73435TN2002PTC129729
Copy
Close spelling / spacing match
3 companies share this name — check state, date & CIN
State
Tamil Nadu
Incorporated
11 Mar 2002
Paid-up capital
₹2.74 Cr
Bluepeak Chemicals Private Limited
Active
U61825MH1991PTC101233
Copy
Close spelling / spacing match
State
Maharashtra
Incorporated
28 Sep 1991
Paid-up capital
₹3.88 Cr
Bluepeak Software India Private Limited
Active
U33447KL1989PTC101507
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Kerala
Incorporated
20 Apr 1989
Paid-up capital
₹4.46 Cr
Bluepeak Foods Private Limited
Active
U32942KA1989PTC168089
Copy
Close spelling / spacing match
3 companies share this name — check state, date & CIN
State
Karnataka
Incorporated
8 Feb 1989
Paid-up capital
₹1.21 Cr
Bluepeak Packaging India Private Limited
Active
U49853GJ1988PTC142196
Copy
Close spelling / spacing match
Formerly: Rangoliya Steels Private Limited
State
Gujarat
Incorporated
17 May 1988
Paid-up capital
₹2.4 Cr
Bluepeak Infra India Limited
Active
U26441RJ1988PLC100137
Copy
Close spelling / spacing match
State
Rajasthan
Incorporated
18 Mar 1988
Paid-up capital
₹15 L
Bluepeak Software India Private Limited
Strike Off
U26831RJ2022PTC126441
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Rajasthan
Incorporated
19 Apr 2022
Paid-up capital
₹34 L
Bluepeak Trading India Private Limited
Under Liquidation
U82471KL2017PTC178090
Copy
Close spelling / spacing match
State
Kerala
Incorporated
27 Mar 2017
Paid-up capital
₹4.54 Cr
Bluepeak Logistics India Private Limited
Amalgamated
U92318TN2014PTC156170
Copy
Close spelling / spacing match
State
Tamil Nadu
Incorporated
2 Mar 2014
Paid-up capital
₹1.13 Cr
Bluepeak Software Private Limited
Amalgamated
U50097TN2012PTC108357
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Tamil Nadu
Incorporated
17 May 2012
Paid-up capital
₹1.63 Cr
Bluepeak Infra Private Limited
Amalgamated
U86225WB2009PTC173706
Copy
Close spelling / spacing match
State
West Bengal
Incorporated
24 Oct 2009
Paid-up capital
₹63 L
Bluepeak Steels India Private Limited
Under Liquidation
U21066DL2008PTC140141
Copy
Close spelling / spacing match
State
Delhi
Incorporated
17 Jul 2008
Paid-up capital
₹4.83 Cr
Bluepeak Trading Private Limited
Under Liquidation
U97771WB2000PTC128496
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
West Bengal
Incorporated
10 Jan 2000
Paid-up capital
₹1.22 Cr
Bluepeak Electricals Private Limited
Amalgamated
U41446RJ1996PTC110823
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
Rajasthan
Incorporated
6 Nov 1996
Paid-up capital
₹3.29 Cr
Bluepeak Trading Private Limited
Amalgamated
U15116WB1993PTC101096
Copy
Close spelling / spacing match
2 companies share this name — check state, date & CIN
State
West Bengal
Incorporated
15 Oct 1993
Paid-up capital
₹83 L
Bluepeak Agro Limited
Amalgamated
U75012KL1992PLC179597
Copy
Close spelling / spacing match
State
Kerala
Incorporated
28 Nov 1992
Paid-up capital
₹3.65 Cr
Bluepeak Foods Private Limited
Under Liquidation
U15732RJ1988PTC160280
Copy
Close spelling / spacing match
3 companies share this name — check state, date & CIN
State
Rajasthan
Incorporated
24 Feb 1988
Paid-up capital
₹2.23 Cr
Nilgirica Steels India Private Limited
Strike Off
U17006TN2015PTC180967
Copy
Close spelling / spacing match
Matched old name
Formerly: Bluepeak Chemicals Pvt Ltd
State
Tamil Nadu
Incorporated
27 Jun 2015
Paid-up capital
₹4.78 Cr
```

## Assistant:

> 12/27/2026 21:39:21

> Counting the Bluepeak company names.
>
> - Counting the Bluepeak company names.
> - **Done**

Search works here: I checked against the CSV, and all 25 results are right (24 current names plus Nilgirica Steels, matched on its old name, ranked last). The shared-name counts shown are correct too.

The weak spots are in what the user reads. Paste this:

```
"blue peak" returns the right 25 results. Fix the presentation:

1. "Close spelling / spacing match" is on every card. When all results
   are fuzzy, say it once above the list ("No exact match for 'blue
   peak'. Showing close matches.") and remove it from the cards.
2. "Bluepeak Infra India Limited" (Rajasthan) and "Bluepeak Infra India
   Private Limited" (Tamil Nadu) differ only by "Private" and neither is
   flagged. Add a "similar name exists" note for cases like this.
3. The line "Treats Pvt/Private, Ltd/Limited..." sounds like developer
   notes. Replace it with a short, plain hint for a first-time visitor.
4. On a phone, show state, incorporation date and capital compactly so
   more than one or two results fit on screen.
```

I can't judge layout from copied text, so send me a **screenshot from your phone and one from your laptop**. Then carry on with `udyaan`, `kaveria tradi` and `qwxzzz`.

Note item 1 in `NOTES.md` with a before and after screenshot. It's a good "what the AI got wrong" example for your video, since you can show it on screen.

## User:

> 12/27/2026 21:40:03

![1798387803008_image.png](https://claude.ai/api/94ba8e01-ab87-4e9d-a1c0-94ac36454c5c/files/eb65a2fa-2041-4bd2-90ed-dc5d5b9749aa/preview)

## Assistant:

> 12/27/2026 21:40:11

> Tallying the company names by state.
>
> - Tallying the company names by state.
> - **Done**

The typo handling works: `udyaan` finds Udayan, and **34 is the correct count** (27 current names and 7 old names). The highlighting and shared-name warnings on screen are right too.

This screen still has the repeated "Close spelling" tag and the technical hint line. If you haven't sent my last prompt, send it now. If you have, tell Antigravity those two changes didn't happen.

Then add these, which I can see from the screenshot:

```
On laptop, each card is tall and mostly empty, so only five results fit
on screen.
- Put state, incorporation date and paid-up capital on one compact line.
- Put the company number and Copy button on that line too if it fits.
- Keep the name and status as the most prominent things.
- Shorten the warning to "2 with this name".
Don't change the search logic.
```

Next, send me `kaveria tradi`, `qwxzzz` and the **phone view**. For the phone, use the live link if it's up; otherwise narrow the browser with F12 and the device toolbar.

## User:

> 12/27/2026 21:40:54

just say me is this okay?

## Assistant:

> 12/27/2026 21:40:57

**Yes, the search is working.** It's not ready to submit yet: the repeated "Close spelling" tag and tall cards need fixing, and I haven't seen the phone view or the "no matches" screen.

If you meant a newer screen, attach the screenshot, as only the `udyaan` one has come through.

## User:

> 12/27/2026 21:41:18

say me what we have done in this project?

## Assistant:

> 12/27/2026 21:41:22

**Done so far**

1. **Read the brief and the data:** 600 companies, with near-identical names and old names as the main traps.
2. **Planned it:** plain HTML, CSS and JavaScript, built with Antigravity.
3. **Reviewed Antigravity's plan:** I suggested six search fixes, covering spacing typos, swapped letters, half-typed words, the "Private Limited" ending, partial company numbers and shared-name warnings.
4. **Built the page:** search, state and status filters, result cards and highlighting are on screen.
5. **Tested two searches:** `blue peak` and `udyaan` both returned the right companies.

**Still to do**

- Fix the repeated "Close spelling" tag, the technical hint line and the tall cards.
- Add the "similar name exists" note for names that differ only by "Private".
- Test `kaveria tradi`, `qwxzzz`, a company number, the filters, a very long input and your phone.
- Put it online on GitHub Pages and push the code to a public repo.
- Save all AI chats, including this one, into `ai-chats/`.
- Record the video and send everything by **Tuesday 29 December, 11:59 pm IST**.

For your video, only describe fixes you've actually seen working, and use your own words.

## User:

> 12/27/2026 21:42:05

whats the actual work we need to do in this project?

## Assistant:

> 12/27/2026 21:42:08

**Build a search page that finds the right company from a list of 600, even when someone types the name badly, and put it online.**

The page has to:

- Search by name, old name or company number, even with spelling mistakes
- Show enough to tell similar companies apart
- Filter by state and status
- Say clearly when nothing matches, and what to try next
- Look good and be easy to use on both phone and laptop

Then you send four things:

1. The live link
2. A public GitHub repo with your code
3. All your AI chats, unedited, saved as `.md` files
4. A video of about 5 minutes (10 at most) with your camera on, no script

They're judging whether it works, how good the design is, how you guided the AI and caught its mistakes, and whether you understand what you built. If they shortlist you, you'll change something in the page live on a call.

## User:

> 12/27/2026 21:42:57

for 

* Kaveriya Trading Private Limited
Active
U80190KA2024PTC165760CopyClose spelling / spacing match
5 companies share this name — check state, date & CIN
State
Karnataka
Incorporated
2 Oct 2024
Paid-up capital
₹3.67 Cr
* Kaveriya Trading Private Limited
Active
U36548UP1993PTC155348CopyClose spelling / spacing match
Formerly: Rangoliya Steels Pvt Ltd
5 companies share this name — check state, date & CIN
State
Uttar Pradesh
Incorporated
2 May 1993
Paid-up capital
₹4.8 Cr
* Kaveriya Trading Private Limited
Strike Off
U34950MH2019PTC101370CopyClose spelling / spacing match
5 companies share this name — check state, date & CIN
State
Maharashtra
Incorporated
11 May 2019
Paid-up capital
₹85 L
* Kaveriya Trading Private Limited
Under Liquidation
U66002MH2011PTC161650CopyClose spelling / spacing match
5 companies share this name — check state, date & CIN
State
Maharashtra
Incorporated
8 Aug 2011
Paid-up capital
₹3.65 Cr
* Kaveriya Trading India Private Limited
Strike Off
U63583TN2003PTC100274CopyClose spelling / spacing match
State
Tamil Nadu
Incorporated
25 Nov 2003
Paid-up capital
₹1.02 Cr
* Kaveriya Trading Private Limited
Strike Off
U50182KA1985PTC129592CopyClose spelling / spacing match
5 companies share this name — check state, date & CIN
State
Karnataka
Incorporated
4 Apr 1985
Paid-up capital
₹1.43 Cr

## Assistant:

> 12/27/2026 21:43:03

> Comparing registry entries across states and years.
>
> - Comparing registry entries across states and years.
> - **Done**

**Yes, these results are correct**, assuming you typed `kaveria tradi`. All six Kaveriya Trading companies are there: five "Private Limited" and one "India Private Limited". The count of 5 is right, and the Active ones come first.

So the misspelling and half-typed word both work. The only problem is that **"Close spelling / spacing match" is still on every card**. Send this to Antigravity:

```
The "Close spelling / spacing match" tag still appears on every card.
When all results are fuzzy matches, show one message above the list:
"No exact match. Showing close matches." and remove the tag from
the cards. Don't change the search logic.
```

After that, search `qwxzzz` and send me a screenshot of what appears.

## User:

> 12/27/2026 21:43:31

Company name, former name, or company number (CIN)
qwxzzz

Treats Pvt/Private, Ltd/Limited, and (India)/India as the same. Press / to search, Esc to clear.

State

All states
Status

All statuses
Clear all
0 companies found.
No companies match “qwxzzz”
Try one of the following:

Check for extra or missing words, or try a shorter part of the name.
Search by a former company name or part of the CIN (for example, 100685).
Clear search

## Assistant:

> 12/27/2026 21:43:35

> Checking a sample company registration number against records.
>
> - Checking a sample company registration number against records.
> - **Done**

**This passes.** It says clearly that nothing matched and what to try next.

Two things to check:

- **Search `100685`**, since the page suggests it. It should show Manthan Logistics Private Limited in Telangana.
- **Test no results caused by a filter.** Search `blue peak`, then set State to **Delhi** and Status to **Strike Off**. No Bluepeak company fits both, so the page should suggest removing the filters and give you a button for it.

The technical "Treats Pvt/Private..." line is also still there. Send this:

```
Replace the hint "Treats Pvt/Private, Ltd/Limited, and (India)/India
as the same..." with: "Spelling doesn't need to be exact."
Show the "/" and "Esc" keyboard tips only on laptop, not on phones.
```

Send me what appears for the filter test.

## User:

> 12/27/2026 21:44:28

Company name, former name, or company number (CIN)
100685

Treats Pvt/Private, Ltd/Limited, and (India)/India as the same. Press / to search, Esc to clear.

State

All states
Status

All statuses
Clear all
1 company found
Manthan Logistics Private Limited
Active
U16488TG1997PTC100685
Copy
Partial CIN match
Formerly: Harbourly Electricals Private Limited
5 companies share this name — check state, date & CIN
State
Telangana
Incorporated
23 Oct 1997
Paid-up capital
₹4.29 Cr

## Assistant:

> 12/27/2026 21:44:30

**Correct.** It found the right company from part of the number, labelled it as a partial match, and rightly warns that five companies share this name. The "Partial CIN match" tag is worth keeping, since it explains why the result appeared.

Next is the **filter test**: search `blue peak`, set State to **Delhi** and Status to **Strike Off**, and send me what shows.

The "Treats Pvt/Private..." line is still there. If you've already sent that change, refresh with **Ctrl + Shift + R**; if it's still showing, tell Antigravity it didn't apply.

## User:

> 12/27/2026 21:44:52

Company name, former name, or company number (CIN)
blue peak

Treats Pvt/Private, Ltd/Limited, and (India)/India as the same. Press / to search, Esc to clear.

State

Delhi
Status

Strike Off
Clear all
0 companies found.
No companies match “blue peak”
Try one of the following:

25 companies match your search outside the selected filters (State: Delhi, Status: Strike Off).
Check for extra or missing words, or try a shorter part of the name.
Search by a former company name or part of the CIN (for example, 100685).
Remove filters
Clear search

## Assistant:

> 12/27/2026 21:44:55

**This passes, and it's good.** It says 25 companies match outside your filters and gives a button to remove them.

One improvement: it still tells the user to check spelling, when the filters are the only problem. Send this, with the hint change included again:

```
1. When matches exist but filters hide them all, change the heading to
   "No matches in Delhi with status Strike Off" (using the selected
   filters). Say that 25 companies match without filters and show the
   "Remove filters" button first. Hide the spelling suggestions.
2. The line "Treats Pvt/Private..." is still on the page. Replace it
   with "Spelling doesn't need to be exact."
```

After that, the biggest thing left to check is the **phone view**. Push the code to GitHub, turn on GitHub Pages, open the live link on your phone and send me screenshots. Getting it online today leaves time to fix problems before Tuesday.

## User:

> 12/27/2026 21:45:54

no im not going to edit anything after this so just tell me is the project works good? and is this thing is okay to submit?

## Assistant:

> 12/27/2026 21:45:58

**Yes, the search works well and the project is okay to submit**, as long as the page is online. Every search result you showed me was correct, including typos, part of a company number and the no-match screens.

What you'd be leaving in:

- The "Close spelling" tag repeated on every card, unless that change has since been applied
- The technical "Treats Pvt/Private..." hint
- Tall cards on laptop
- A spelling suggestion shown when only the filters are the problem

These affect the design score more than whether it works.

**The one real risk is the phone view**, which they say they'll judge and I haven't seen. Even without editing, open the live link on your phone once to check nothing is cut off or overlapping.

Your submission also needs all of these, and they say it won't be reviewed without the chats and video:

- [ ] Live link that opens without signing in (try a private window)
- [ ] Public GitHub repo with all code pushed
- [ ] This chat and your Antigravity chats as `.md` files in `ai-chats/`
- [ ] Your video, camera on, no script
- [ ] Sent by **Tuesday 29 December, 11:59 pm IST**

## User:

> 12/27/2026 21:46:44

okay help me to do all the submision works?

## Assistant:

> 12/27/2026 21:46:50

> Checking the export for private details and listing the git commands.
>
> - Checking the export for private details and listing the git commands.
> - **Done**

Do these in order. Try to finish today or Monday so Tuesday is spare.

**1. Save the chats**

In your project folder, make a folder called `ai-chats`. Save this chat there with a chat-export extension, and save every Antigravity chat too. Open each file and check your own messages appear in full. Also copy this chat's share link.

**2. Push to GitHub**

On github.com, create a new **public**, empty repository called `company-search`. Then run this in your project folder, replacing `YOUR-USERNAME`:

```
git init
git add .
git commit -m "Company search project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/company-search.git
git push -u origin main
```

Check that `index.html`, `companies.csv` and `ai-chats` show up on GitHub.

**3. Put it online**

In the repo, go to **Settings → Pages**. Choose **Deploy from a branch**, then `main` and `/ (root)`, and save. After a few minutes your link will be `https://YOUR-USERNAME.github.io/company-search/`. Open it in a private window and on your phone.

**4. Record the video**

Turn your camera on, share your screen and aim for 5 minutes. Keep only these points beside you:

- What it does: show a typo, an old name, a company number and no results
- One decision, such as plain JavaScript with no framework, and why
- How you asked Antigravity for a plan before any code
- Something that went wrong, such as the tag on every card (say honestly if it's still there)
- What you'd improve next

Upload it where anyone with the link can watch, and test that link in a private window.

**5. Send**

Export this chat once more so the final messages are included, then push it:

```
git add .
git commit -m "Add final chats"
git push
```

Then open the [Send your work tab](https://careers.filesure.in/project/send) and submit the live link, repo link, chat links and video.

If any step shows an error, paste it here.

## User:

> 12/27/2026 21:53:18

i will explain you about my project its just a tool where we can see about companies just by searching them in a box and if we typo also it will show the nearby spleling companies details and it will say us suggestions about the spellings am i correct? is there anything am i missing out?

## Assistant:

> 12/27/2026 21:53:22

**Mostly right, with one correction:** it doesn't suggest spellings. It has no "Did you mean...?" feature. It **shows the closest matching companies** even when you misspell, so don't claim spelling suggestions in your video.

You're missing these:

- **Search by old name or company number**, not only the current name
- **Telling similar companies apart** using state, date, status, capital and number, plus a warning when names are shared
- **Filters** for state and status
- **A "no matches" message** that says what to try next
- **Made-up data:** 600 sample companies, not real ones

In short: **it helps people find the right company even when they don't know its exact registered name.**

If they ask how typos work, the simple answer is that it counts how many letter changes separate what you typed from a company's name, and accepts small differences. Practise explaining that aloud in your own words, and check `search.js` to make sure it matches.

## User:

> 12/27/2026 21:54:46

explain me what are the things we have used to build our project? and how they are usefull?

## Assistant:

> 12/27/2026 21:54:51

| What we used | How it's useful |
|---|---|
| **HTML** (`index.html`) | The structure: search box, filters and results area |
| **CSS** (`styles.css`) | The look: layout, colours, spacing and phone view |
| **JavaScript** (`app.js`) | Makes the page work: loads the data, applies filters and shows results |
| **JavaScript** (`search.js`) | Finds and ranks matches, including misspelt ones |
| **CSV file** (`companies.csv`) | Holds the 600 sample companies, so no database is needed |
| **Antigravity** | AI coding tool that wrote the code from our instructions |
| **Claude** | Helped understand the task, write prompts and check results |
| **GitHub** | Stores the code publicly for reviewers |
| **GitHub Pages** | Puts the page online for free |

**The main technique** in search is **Levenshtein distance**: counting how many letters must be added, removed or replaced to turn one word into another. A small number means a close match.

**Why no framework?** The project is small, so plain HTML, CSS and JavaScript load quickly, need no build step and are easier to explain and change in a live interview.

The file names come from Antigravity's plan, so check they match your folder. Mention GitHub Pages only if that's where you actually host it.

## User:

> 12/27/2026 22:02:56

Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent what is chat export browser how it works?

## Assistant:

> 12/27/2026 22:02:59

It's a **chat-export browser extension**: a small add-on for Chrome or Edge that saves the chat you have open as a file.

**How to use it**

1. Open the Chrome Web Store and search **"Claude chat export markdown"**.
2. Pick one with good reviews that supports Claude. Check its permissions, because it can read your chats.
3. Click **Add to Chrome**.
4. Open this chat on claude.ai in that browser and scroll to the top so it's all loaded.
5. Click the extension's icon, choose **Markdown (.md)** and export.
6. Move the downloaded file into your project's `ai-chats` folder.
7. Open it in Notepad and check that **your messages and the replies are all there**, from the first to the last.

**Share link**

Also click **Share** at the top of this chat, create the link and paste it into the submission form. Don't use the address bar link, as it's private. Anyone with the share link can read the chat.

**Antigravity chats**

The browser extension won't work there, since Antigravity is a separate app. Use **··· → Export** in its chat panel and save the file into `ai-chats` too. If nothing happens, tell me and I'll walk you through a workaround.

Export this chat **last**, after you've finished asking questions, then push it to GitHub.

## User:

> 12/27/2026 22:07:45

next?

## Assistant:

> 12/27/2026 22:07:48

**Next, save your Antigravity chats.**

1. In Antigravity, open the chat and click **··· → Export**.
2. Save the file into the `ai-chats` folder.
3. Open it and check your own messages are all there.
4. Repeat for every chat you used on this project.

**If nothing happens when you click Export:**

1. Open **Help → Toggle Developer Tools** and go to the **Network** tab.
2. Click **··· → Export** again.
3. Click the request named `ConvertTrajectoryToMarkdown`.
4. In the **Response** tab, copy the text.

That copied text has `\n` codes in place of line breaks, so save it into a file called `raw.json` exactly as shown, including the `{ }`. Then run this in that folder:

```
python -c "import json;open('antigravity-chat.md','w',encoding='utf-8').write(json.load(open('raw.json',encoding='utf-8'))['markdown'])"
```

Delete `raw.json` afterwards.

Once the files are saved, tell me **"done"** and we'll push to GitHub.

## User:

> 12/27/2026 22:16:50

in git there is no save in pages page

## Assistant:

> 12/27/2026 22:16:53

The **Save** button is under **Settings → Pages → Build and deployment**, next to the branch dropdowns. Check these:

1. **Source** should say **Deploy from a branch**. If it says **GitHub Actions**, change it, because that option has no Save button.
2. Under **Branch**, change **None** to **main** and keep **/ (root)**. Then click **Save** beside it. You may need to scroll right or zoom out.
3. **If `main` isn't in the list**, your code hasn't been pushed. Open the repo's main page and check that `index.html` is there.
4. **If you see an upgrade message instead**, the repo is private. Go to **Settings → General → Danger Zone → Change visibility** and make it **Public**.

If the branch already shows **main**, it may be saved already. Wait a few minutes, refresh the Pages screen and look for your live link at the top.

If it's still missing, send me a screenshot of that page.

## User:

> 12/27/2026 22:19:08

GitHub Pages
[GitHub Pages](https://pages.github.com/) is designed to host your personal, organization, or project pages from a GitHub repository.
Build and deployment
Source
Branch
Your GitHub Pages site is currently being built from the `main` branch. [Learn more about configuring the publishing source for your site](https://docs.github.com/articles/configuring-a-publishing-source-for-github-pages/).
Learn how to [add a Jekyll theme](https://docs.github.com/pages/setting-up-a-github-pages-site-with-jekyll/adding-a-theme-to-your-github-pages-site-using-jekyll) to your site.

## Assistant:

> 12/27/2026 22:19:10

**It's already saved.** GitHub is building your site from `main`, so there's nothing more to click.

1. Wait 2 to 5 minutes, then **refresh the page**.
2. A message will appear at the top saying your site is live, with a **Visit site** button. The link should look like `https://YOUR-USERNAME.github.io/REPO-NAME/`.
3. Open it in a **private window** and search `blue peak`.
4. Open it on your **phone** too.

If you see a **404**, check that `index.html` is in the main list of files in your repo, not inside another folder. If it says it **couldn't load the companies**, check that `companies.csv` was pushed and the filename matches exactly, including capital letters.

Send me your live link or a phone screenshot once it's up.

## User:

> 12/27/2026 23:31:00

Thank you for helping me !!!!

## Assistant:

> 12/27/2026 23:31:01

You're welcome, Yaswanth! Before you press send, check that your live link and video open in a private window, and that your exported chats are pushed to `ai-chats/`. The deadline is **Tuesday 29 December, 11:59 pm IST**.

In the video, just talk through what you built as you would to a friend. Good luck!

## User:

> 12/27/2026 23:31:53

and i have succusfully uploadesd the yt video and git files

## Assistant:

> 12/27/2026 23:31:55

Great work! Now just check these and submit:

- **YouTube video:** set to **Unlisted** or **Public**, not Private. Test the link in a private window.
- **Chats:** on GitHub, open `ai-chats/` and check that this chat and your Antigravity chats are there in full.
- **Live link:** it opens and search works.

Then go to the [Send your work tab](https://careers.filesure.in/project/send), paste your live link, repo link, chat share links and video link, and submit.

## User:

> 12/27/2026 23:35:43

ease check one answer

* [We couldn’t find your AI chats as Markdown files. Add a folder named ai-chats to your repository, save each chat in it as a Markdown file (.md) with a chat-export extension, then send again. PDFs and screenshots don’t count](https://careers.filesure.in/project#chats)

## Assistant:

> 12/27/2026 23:35:46

That message means their checker **couldn't find any `.md` files in an `ai-chats` folder** in your repo. Open your repo on GitHub and check:

- There's a folder named exactly **`ai-chats`** (lowercase, with a hyphen) on the main page, not inside another folder.
- The files inside end in **`.md`**, not `.txt`, `.pdf` or `.md.txt`.
- The repo is **public**, and you submitted that repo's link.

**Easiest fix, directly on GitHub**

1. On the repo's main page, click **Add file → Upload files**.
2. On your computer, drag the **whole `ai-chats` folder** (with the `.md` files inside) onto the page.
3. Check the names show as `ai-chats/filename.md`.
4. Click **Commit changes**.

Git ignores empty folders, so if you created `ai-chats` but saved the chats elsewhere, it won't appear on GitHub. Look in your **Downloads** folder for them.

Then **submit again**. If the error stays, send me a screenshot of your repo's main page and of the inside of `ai-chats`.

Powered by Claude Exporter (https://www.ai-chat-exporter.net)
