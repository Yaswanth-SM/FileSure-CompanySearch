# Indian Company Search Project Plan

> Model: gemini-helium-high | Created: 12/26/2026, 7:27:00 PM | Updated: 12/26/2026, 8:26:52 PM | Conversation ID: `3bac4e9d-1817-47e4-a328-d2c04ce146b6`

---

## User (12/26/2026, 7:27:00 PM):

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

---

## Antigravity (12/26/2026, 7:27:00 PM):

> **[thinking]**
> Target directory inspection reveals a company dataset requiring structural analysis for anomalies like duplicate naming conventions and status variations. Proceeding with formulating an evaluation strategy, but withholding code generation until plan approval is secured.

> **Tool:** `read_file`

```json
{
  "EndLine": 60,
  "Path": "d:\\FileSure\\companies.csv",
  "StartLine": 1
}
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "Get-ChildItem -Force d:\\FileSure",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "List workspace files"
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:27:03+05:30
Completed At: 2026-12-26T19:27:04+05:30
Showing lines 1-60 of 601
1: company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
2: U63241UP2023PTC100000,Chandika Textiles Private Limited,,Uttar Pradesh,2023-07-22,Strike Off,14200000
3: U26441RJ1988PLC100137,Bluepeak Infra India Limited,,Rajasthan,1988-03-18,Active,1500000
4: U63583TN2003PTC100274,Kaveriya Trading India Private Limited,,Tamil Nadu,2003-11-25,Strike Off,10200000
5: U91543WB1991PTC100411,Quillon Agro India Private Limited,Everline Foods Pvt Ltd,West Bengal,1991-10-04,Active,47400000
6: U77625KA1992PTC100548,Parvatiya Trading Private Limited,,Karnataka,1992-08-08,Active,46700000
7: U16488TG1997PTC100685,Manthan Logistics Private Limited,Harbourly Electricals Private Limited,Telangana,1997-10-23,Active,42900000
8: U17981RJ2009PTC100822,Sahyadriya Healthcare Private Limited,,Rajasthan,2009-04-28,Amalgamated,34000000
9: U20696TG2013PTC100959,Sahyadriya Logistics India Private Limited,,Telangana,2013-04-03,Strike Off,41500000
10: U15116WB1993PTC101096,Bluepeak Trading Private Limited,,West Bengal,1993-10-15,Amalgamated,8300000
11: U61825MH1991PTC101233,Bluepeak Chemicals Private Limited,,Maharashtra,1991-09-28,Active,38800000
12: U34950MH2019PTC101370,Kaveriya Trading Private Limited,,Maharashtra,2019-05-11,Strike Off,8500000
13: U33447KL1989PTC101507,Bluepeak Software India Private Limited,,Kerala,1989-04-20,Active,44600000
14: U43191KA2020PTC101644,Zephyrus Logistics Private Limited,,Karnataka,2020-02-09,Strike Off,14600000
15: U39395MH1999PTC101781,Chandika Textiles India Private Limited,,Maharashtra,1999-12-16,Active,10700000
16: U87474KA2021PLC101918,Manthan Steels India Limited,,Karnataka,2021-12-24,Under Liquidation,33700000
17: U80156RJ2000PTC102055,Yashodeep Agro Private Limited,,Rajasthan,2000-10-02,Active,4900000
18: U55876TG1990PTC102192,Kaveriya Chemicals Private Limited,,Telangana,1990-05-19,Amalgamated,12500000
19: U95885KL2008PTC102329,Yashodeep Chemicals Private Limited,,Kerala,2008-12-21,Amalgamated,42300000
20: U85618WB2013PLC102466,Nilgirica Foods Limited,,West Bengal,2013-08-01,Amalgamated,35700000
21: U53217MH1991PTC102603,Harbourly Agro India Private Limited,,Maharashtra,1991-02-26,Active,11400000
22: U86586MH2014PLC102740,Vasundhra Packaging Limited,Udayan Healthcare Limited,Maharashtra,2014-05-09,Under Liquidation,19400000
23: U98362GJ2011PTC102877,Zephyrus Electricals Private Limited,,Gujarat,2011-11-11,Active,47000000
24: U53131KA2023PTC103014,Falconry Healthcare India Private Limited,,Karnataka,2023-02-20,Active,29300000
25: U34882MH2008PTC103151,Harbourly Software India Private Limited,,Maharashtra,2008-01-09,Active,33500000
26: U29657RJ2015PTC103288,Everline Electricals India Private Limited,,Rajasthan,2015-10-24,Under Liquidation,44200000
27: U21546KA2008PLC103425,Westbrooke Steels Limited,,Karnataka,2008-10-10,Amalgamated,1700000
28: U75355DL2019PLC103562,Girnar Infra (India) Limited,,Delhi,2019-04-01,Active,34200000
29: U99973WB1988PLC103699,Rangoliya Trading Limited,Udayan Electricals Limited,West Bengal,1988-10-25,Under Liquidation,19600000
30: U45965TN1987PTC103836,Rangoliya Healthcare Private Limited,,Tamil Nadu,1987-02-27,Active,45600000
31: U64631GJ2023PTC103973,Rangoliya Steels India Private Limited,,Gujarat,2023-03-07,Amalgamated,22800000
32: U41667KA1994PTC104110,Manthan Logistics Private Limited,,Karnataka,1994-04-25,Active,600000
33: U78103KL2005PLC104247,Tarangini Chemicals Limited,,Kerala,2005-07-06,Active,41800000
34: U42279DL2015PLC104384,Udayan Healthcare Limited,,Delhi,2015-01-12,Active,27200000
35: U64183RJ1994PLC104521,Udayan Infra Limited,,Rajasthan,1994-04-05,Active,7800000
36: U62755UP2012PTC104658,Kaveriya Foods Private Limited,,Uttar Pradesh,2012-09-16,Active,15000000
37: U77214RJ2016PTC104795,Sahyadriya Foods Private Limited,,Rajasthan,2016-11-23,Active,11200000
38: U43490MH1995PTC104932,Falconry Software Private Limited,,Maharashtra,1995-07-21,Active,14600000
39: U37014TN1989PTC105069,Vasundhra Steels India Private Limited,,Tamil Nadu,1989-04-06,Active,37800000
40: U33655GJ1999PTC105206,Lotusfield Textiles India Private Limited,,Gujarat,1999-06-18,Active,39700000
41: U16099UP1985PTC105343,Sahyadriya Trading Private Limited,,Uttar Pradesh,1985-11-24,Active,17800000
42: U19841WB2015PTC105480,Devgiri Packaging India Private Limited,,West Bengal,2015-07-27,Active,38200000
43: U53599GJ2003PTC105617,Devgiri Chemicals Private Limited,,Gujarat,2003-04-02,Amalgamated,3500000
44: U24696KA2011PTC105754,Zephyrus Healthcare India Private Limited,,Karnataka,2011-06-24,Amalgamated,19600000
45: U41292RJ1989PTC105891,Lotusfield Chemicals Private Limited,,Rajasthan,1989-12-27,Active,48100000
46: U13715WB2013PLC106028,Nilgirica Textiles Limited,,West Bengal,2013-08-21,Under Liquidation,12000000
47: U93910KA2020PTC106165,Kaveriya Foods Private Limited,,Karnataka,2020-09-28,Active,7600000
48: U89691DL2001PTC106302,Indrayani Packaging (India) Private Limited,,Delhi,2001-11-06,Active,45500000
49: U35223KL2024PLC106439,Orchidale Electricals India Limited,,Kerala,2024-02-21,Amalgamated,18400000
50: U86288KA2010PTC106576,Rangoliya Textiles India Private Limited,,Karnataka,2010-02-13,Strike Off,4100000
51: U94768MH1999PTC106713,Orchidale Trading (India) Private Limited,,Maharashtra,1999-10-08,Strike Off,21800000
52: U74772KA2005PTC106850,Vasundhra Agro Private Limited,,Karnataka,2005-12-16,Active,18100000
53: U32382KA2017PLC106987,Vasundhra Agro India Limited,,Karnataka,2017-01-26,Active,33000000
54: U80811WB2021PLC107124,Indrayani Steels Limited,,West Bengal,2021-06-25,Active,15800000
55: U84444MH1986PTC107261,Udayan Textiles Private Limited,,Maharashtra,1986-07-27,Strike Off,41400000
56: U76948MH1992PTC107398,Indrayani Healthcare Private Limited,,Maharashtra,1992-03-08,Active,34200000
57: U45844DL2005PTC107535,Quillon Textiles India Private Limited,,Delhi,2005-04-21,Under Liquidation,18200000
58: U49858GJ1988PTC107672,Rangoliya Trading India Private Limited,,Gujarat,1988-05-02,Strike Off,31500000
59: U72573WB2013PTC107809,Bluepeak Textiles India Private Limited,,West Bengal,2013-03-19,Active,40000000
60: U42326GJ1987PTC107946,Parvatiya Trading Private Limited,,Gujarat,1987-11-17,Active,42600000
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:27:04+05:30
Completed At: 2026-12-26T19:27:06+05:30
Command exited with code 0.

Command output:


    Directory: D:\FileSure


Mode                 LastWriteTime         Length Name                                                                 
----                 -------------         ------ ----                                                                 
-a----        12/26/2026   7:25 PM          61117 companies.csv
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "python -c \"\nimport csv, collections, re\nwith open('d:/FileSure/companies.csv', newline='', encoding='utf-8') as f:\n    rows = list(csv.DictReader(f))\nprint('Total rows:', len(rows))\nprint('Columns:', list(rows[0].keys()))\nprint('States:', collections.Counter(r['state'] for r in rows))\nprint('Statuses:', collections.Counter(r['status'] for r in rows))\nold_names = [r for r in rows if r['old_name']]\nprint('With old_name:', len(old_names))\ncaps = [int(r['paid_up_capital_inr']) for r in rows]\nprint('Capital min/max:', min(caps), max(caps))\nprint('Capital < 1e5:', sum(1 for c in caps if c < 100000))\nprint('Capital < 1e7:', sum(1 for c in caps if c < 10000000))\nprint('Capital >= 1e7:', sum(1 for c in caps if c >= 10000000))\ndates = [r['incorporated'] for r in rows]\nprint('Date min/max:', min(dates), max(dates))\nprint('Any missing fields:', {k: sum(1 for r in rows if not r[k]) for k in rows[0].keys()})\nprint('Unique company_number:', len(set(r['company_number'] for r in rows)))\nprint('CIN lengths:', collections.Counter(len(r['company_number']) for r in rows))\nprint('CIN prefixes:', collections.Counter(r['company_number'][0] for r in rows))\nprint('CIN company types:', collections.Counter(r['company_number'][12:15] for r in rows))\nprint('Unique names:', len(set(r['name'] for r in rows)))\nname_counts = collections.Counter(r['name'] for r in rows)\ndups = [(k, v) for k, v in name_counts.items() if v > 1]\nprint('Exact duplicate names count:', len(dups), 'max freq:', max(v for _, v in dups) if dups else 0)\nprint('Top 10 duplicate names:', name_counts.most_common(10))\n\ndef norm(s):\n    s = s.lower()\n    s = re.sub(r'[().,\\-&]', ' ', s)\n    s = re.sub(r'\\bpvt\\b', 'private', s)\n    s = re.sub(r'\\bltd\\b', 'limited', s)\n    s = re.sub(r'\\s+', ' ', s).strip()\n    return s\n\nnorm_counts = collections.Counter(norm(r['name']) for r in rows)\nprint('Unique normalized names:', len(norm_counts))\nndups = [(k, v) for k, v in norm_counts.items() if v > 1]\nprint('Normalized duplicate groups:', len(ndups), 'total rows in dup groups:', sum(v for _, v in ndups))\nprint('Top 10 norm dupes:', norm_counts.most_common(10))\n# Check special punctuation in names and old_names\nall_names = [r['name'] for r in rows] + [r['old_name'] for r in rows if r['old_name']]\npuncts = set(ch for n in all_names for ch in n if not ch.isalnum() and ch != ' ')\nprint('Punctuation chars in names:', puncts)\n# Check Pvt/Private/Ltd/Limited/India patterns\nfor pat in [r'\\bPvt\\b', r'\\bPrivate\\b', r'\\bLtd\\b', r'\\bLimited\\b', r'\\(India\\)', r'\\bIndia\\b', r'&', r'\\.', r'-']:\n    c_n = sum(1 for r in rows if re.search(pat, r['name']))\n    c_o = sum(1 for r in rows if re.search(pat, r['old_name']))\n    print(f'Pattern {pat}: name={c_n}, old_name={c_o}')\n# Check if same name appears with different punctuation/abbreviation\nby_norm = collections.defaultdict(set)\nfor r in rows:\n    by_norm[norm(r['name'])].add(r['name'])\nvariants = [(k, v) for k, v in by_norm.items() if len(v) > 1]\nprint('Same norm, different raw name:', len(variants), variants[:5])\n# Check old_name overlaps with current names\ncur_norms = set(norm(r['name']) for r in rows)\nold_overlaps = [r for r in old_names if norm(r['old_name']) in cur_norms]\nprint('Old names that match another company current name:', len(old_overlaps))\nif old_overlaps:\n    print('Sample overlap:', old_overlaps[:5])\n\"",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Analyze companies CSV structure"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:27:16+05:30
Completed At: 2026-12-26T19:27:17+05:30
Command exited with code 0.

Command output:
Total rows: 600
Columns: ['company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr']
States: Counter({'Uttar Pradesh': 70, 'Delhi': 70, 'Gujarat': 67, 'Rajasthan': 65, 'Karnataka': 62, 'Maharashtra': 60, 'West Bengal': 57, 'Tamil Nadu': 52, 'Kerala': 52, 'Telangana': 45})
Statuses: Counter({'Active': 339, 'Amalgamated': 91, 'Strike Off': 85, 'Under Liquidation': 85})
With old_name: 90
Capital min/max: 200000 49900000
Capital < 1e5: 0
Capital < 1e7: 126
Capital >= 1e7: 474
Date min/max: 1985-01-05 2024-12-17
Any missing fields: {'company_number': 0, 'name': 0, 'old_name': 510, 'state': 0, 'incorporated': 0, 'status': 0, 'paid_up_capital_inr': 0}
Unique company_number: 600
CIN lengths: Counter({21: 600})
CIN prefixes: Counter({'U': 600})
CIN company types: Counter({'PTC': 506, 'PLC': 94})
Unique names: 424
Exact duplicate names count: 132 max freq: 5
Top 10 duplicate names: [('Manthan Logistics Private Limited', 5), ('Kaveriya Trading Private Limited', 5), ('Devgiri Chemicals Private Limited', 5), ('Vasundhra Chemicals Private Limited', 5), ('Parvatiya Trading Private Limited', 4), ('Yashodeep Agro Private Limited', 4), ('Sahyadriya Foods Private Limited', 4), ('Rangoliya Textiles Private Limited', 4), ('Chandika Textiles Private Limited', 3), ('Sahyadriya Healthcare Private Limited', 3)]
Unique normalized names: 417
Normalized duplicate groups: 138 total rows in dup groups: 321
Top 10 norm dupes: [('manthan logistics private limited', 5), ('kaveriya trading private limited', 5), ('devgiri chemicals private limited', 5), ('vasundhra chemicals private limited', 5), ('parvatiya trading private limited', 4), ('yashodeep agro private limited', 4), ('sahyadriya foods private limited', 4), ('rangoliya textiles private limited', 4), ('chandika textiles private limited', 3), ('sahyadriya healthcare private limited', 3)]
Punctuation chars in names: {'(', ')'}
Pattern \bPvt\b: name=0, old_name=35
Pattern \bPrivate\b: name=506, old_name=42
Pattern \bLtd\b: name=0, old_name=35
Pattern \bLimited\b: name=600, old_name=55
Pattern \(India\): name=20, old_name=0
Pattern \bIndia\b: name=211, old_name=0
Pattern &: name=0, old_name=0
Pattern \.: name=0, old_name=0
Pattern -: name=0, old_name=0
Same norm, different raw name: 7 [('indrayani packaging india private limited', {'Indrayani Packaging (India) Private Limited', 'Indrayani Packaging India Private Limited'}), ('jaldhara infra india private limited', {'Jaldhara Infra India Private Limited', 'Jaldhara Infra (India) Private Limited'}), ('aarohan infra india private limited', {'Aarohan Infra India Private Limited', 'Aarohan Infra (India) Private Limited'}), ('orchidale steels india private limited', {'Orchidale Steels (India) Private Limited', 'Orchidale Steels India Private Limited'}), ('everline textiles india private limited', {'Everline Textiles India Private Limited', 'Everline Textiles (India) Private Limited'})]
Old names that match another company current name: 53
Sample overlap: [{'company_number': 'U16488TG1997PTC100685', 'name': 'Manthan Logistics Private Limited', 'old_name': 'Harbourly Electricals Private Limited', 'state': 'Telangana', 'incorporated': '1997-10-23', 'status': 'Active', 'paid_up_capital_inr': '42900000'}, {'company_number': 'U86586MH2014PLC102740', 'name': 'Vasundhra Packaging Limited', 'old_name': 'Udayan Healthcare Limited', 'state': 'Maharashtra', 'incorporated': '2014-05-09', 'status': 'Under Liquidation', 'paid_up_capital_inr': '19400000'}, {'company_number': 'U79530TN2001PTC112330', 'name': 'Chandika Agro Private Limited', 'old_name': 'Parvatiya Agro Pvt Ltd', 'state': 'Tamil Nadu', 'incorporated': '2001-01-01', 'status': 'Active', 'paid_up_capital_inr': '17700000'}, {'company_number': 'U42723KL2017PTC114385', 'name': 'Westbrooke Foods Private Limited', 'old_name': 'Vasundhra Healthcare Private Limited', 'state': 'Kerala', 'incorporated': '2017-03-23', 'status': 'Active', 'paid_up_capital_inr': '16500000'}, {'company_number': 'U95186RJ1992PTC115207', 'name': 'Tarangini Foods Private Limited', 'old_name': 'Lotusfield Healthcare Pvt Ltd', 'state': 'Rajasthan', 'incorporated': '1992-11-03', 'status': 'Active', 'paid_up_capital_inr': '7300000'}]
```

> **[thinking]**
> Dataset schema confirms 600 records across seven distinct fields, containing sparse historical names affecting only a fraction of entries. Geographic distribution spans ten key regions, led evenly by northern and western economic hubs.

> **Tool:** `run_command`

```json
{
  "CommandLine": "python -c \"\nimport csv, collections, re\nwith open('d:/FileSure/companies.csv', newline='', encoding='utf-8') as f:\n    rows = list(csv.DictReader(f))\ncaps = [int(r['paid_up_capital_inr']) for r in rows]\nprint('All multiples of 100k:', all(c % 100000 == 0 for c in caps))\n# Sample a 5-way duplicate name group\nsample = [r for r in rows if r['name'] == 'Manthan Logistics Private Limited']\nprint('\\nManthan Logistics Private Limited (5 rows):')\nfor r in sample:\n    print(f\\\"  {r['company_number']} | {r['state']} | {r['incorporated']} | {r['status']} | {r['paid_up_capital_inr']} | old={r['old_name']}\\\")\n# Check same name AND same state\nns = collections.Counter((r['name'], r['state']) for r in rows)\nprint('\\nSame name + same state dupes:', sum(1 for v in ns.values() if v > 1), 'max:', max(ns.values()))\nfor k, v in ns.most_common(5):\n    if v > 1: print(' ', k, v)\n# Check any CSV commas/quotes\nwith open('d:/FileSure/companies.csv', encoding='utf-8') as f:\n    raw = f.read()\nprint('\\nHas double quotes in raw CSV:', '\\\"' in raw)\n\"",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Check duplicate groups and CSV formatting"
}
```

> **Tool Result (exit 1):**

```text
Created At: 2026-12-26T19:27:23+05:30
Completed At: 2026-12-26T19:27:24+05:30
Command exited with code 1.

Command output:
At line:11 char:40
+     print(f\"  {r['company_number']} | {r['state']} | {r['incorporate ...
+                                        ~~~~~~~~~~~~
Expressions are only allowed as the first element of a pipeline.
At line:11 char:55
+ ... "  {r['company_number']} | {r['state']} | {r['incorporated']} | {r['s ...
+                                               ~~~~~~~~~~~~~~~~~~~
Expressions are only allowed as the first element of a pipeline.
At line:11 char:77
+ ... umber']} | {r['state']} | {r['incorporated']} | {r['status']} | {r['p ...
+                                                     ~~~~~~~~~~~~~
Expressions are only allowed as the first element of a pipeline.
At line:11 char:93
+ ... 'incorporated']} | {r['status']} | {r['paid_up_capital_inr']} | old={ ...
+                                        ~~~~~~~~~~~~~~~~~~~~~~~~~~
Expressions are only allowed as the first element of a pipeline.
At line:20 char:45
+ print('\nHas double quotes in raw CSV:', '\"' in raw)
+                                             ~~~~~~~~~
The string is missing the terminator: '.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : ExpressionsMustBeFirstInPipeline
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nimport csv, collections\nwith open('d:/FileSure/companies.csv', newline='', encoding='utf-8') as f:\n    rows = list(csv.DictReader(f))\ncaps = [int(r['paid_up_capital_inr']) for r in rows]\nprint('All multiples of 100k:', all(c % 100000 == 0 for c in caps))\nsample = [r for r in rows if r['name'] == 'Manthan Logistics Private Limited']\nprint('\\nManthan Logistics Private Limited (5 rows):')\nfor r in sample:\n    print(' ', r['company_number'], '|', r['state'], '|', r['incorporated'], '|', r['status'], '|', r['paid_up_capital_inr'], '| old=', r['old_name'])\nns = collections.Counter((r['name'], r['state']) for r in rows)\nprint('\\nSame name + same state dupes:', sum(1 for v in ns.values() if v > 1), 'max:', max(ns.values()))\nfor k, v in ns.most_common(5):\n    if v > 1:\n        print(' ', k, v)\nwith open('d:/FileSure/companies.csv', encoding='utf-8') as f:\n    raw = f.read()\nprint('\\nHas double quotes in raw CSV:', '\"' in raw)\n# Check how CIN embeds state/year\nmismatches = 0\nfor r in rows:\n    if r['company_number'][8:12] != r['incorporated'][:4]:\n        mismatches += 1\nprint('CIN year vs incorporated year mismatches:', mismatches)\n# Check if same base name + Private vs Public exists\ndef strip_suffix(n):\n    return n.replace(' (India)', '').replace(' India', '').replace(' Private Limited', '').replace(' Limited', '')\nbases = collections.defaultdict(set)\nfor r in rows:\n    bases[strip_suffix(r['name'])].add(r['name'])\nprint('\\nBase names with multiple name variants (e.g. India / (India) / Pvt vs Public):', len(bases))\nfor k, v in list(bases.items())[:3]:\n    print(' ', k, '->', sorted(v))\n'@ | python -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Inspect duplicate groups and CIN consistency"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:27:34+05:30
Completed At: 2026-12-26T19:27:35+05:30
Command exited with code 0.

Command output:
All multiples of 100k: True

Manthan Logistics Private Limited (5 rows):
  U16488TG1997PTC100685 | Telangana | 1997-10-23 | Active | 42900000 | old= Harbourly Electricals Private Limited
  U41667KA1994PTC104110 | Karnataka | 1994-04-25 | Active | 600000 | old= 
  U36240MH2012PTC125756 | Maharashtra | 2012-01-07 | Amalgamated | 12900000 | old= 
  U10578RJ2006PTC147813 | Rajasthan | 2006-11-19 | Active | 14600000 | old= 
  U98736TG2000PTC157129 | Telangana | 2000-12-05 | Active | 32800000 | old= Harbourly Trading Pvt Ltd

Same name + same state dupes: 28 max: 3
  ('Indrayani Chemicals Private Limited', 'Rajasthan') 3
  ('Parvatiya Trading Private Limited', 'Karnataka') 2
  ('Manthan Logistics Private Limited', 'Telangana') 2
  ('Sahyadriya Healthcare Private Limited', 'Rajasthan') 2
  ('Bluepeak Trading Private Limited', 'West Bengal') 2

Has double quotes in raw CSV: False
CIN year vs incorporated year mismatches: 0

Base names with multiple name variants (e.g. India / (India) / Pvt vs Public): 260
  Chandika Textiles -> ['Chandika Textiles India Private Limited', 'Chandika Textiles Private Limited']
  Bluepeak Infra -> ['Bluepeak Infra India Limited', 'Bluepeak Infra India Private Limited', 'Bluepeak Infra Private Limited']
  Kaveriya Trading -> ['Kaveriya Trading India Private Limited', 'Kaveriya Trading Private Limited']
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nimport csv\nwith open('d:/FileSure/companies.csv', newline='', encoding='utf-8') as f:\n    rows = list(csv.DictReader(f))\nfor r in rows:\n    if r['name'] == 'Indrayani Chemicals Private Limited' and r['state'] == 'Rajasthan':\n        print(r['company_number'], '|', r['state'], '|', r['incorporated'], '|', r['status'], '|', r['paid_up_capital_inr'], '| old=', r['old_name'])\nprint('--- Sample (India) rows ---')\nfor r in rows:\n    if '(India)' in r['name']:\n        print(r['company_number'], '|', r['name'], '|', r['state'])\n        break\nprint('--- Sample India rows ---')\nfor r in rows:\n    if 'Indrayani Packaging' in r['name']:\n        print(r['company_number'], '|', r['name'], '|', r['state'])\n'@ | python -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Inspect duplicate and India variants"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:27:39+05:30
Completed At: 2026-12-26T19:27:40+05:30
Command exited with code 0.

Command output:
U56674RJ1991PTC160417 | Rajasthan | 1991-04-06 | Active | 11100000 | old= 
U28295RJ2014PTC169596 | Rajasthan | 2014-12-16 | Active | 31100000 | old= 
U92391RJ2004PTC176994 | Rajasthan | 2004-08-10 | Amalgamated | 22200000 | old= Lotusfield Steels Pvt Ltd
--- Sample (India) rows ---
U75355DL2019PLC103562 | Girnar Infra (India) Limited | Delhi
--- Sample India rows ---
U89691DL2001PTC106302 | Indrayani Packaging (India) Private Limited | Delhi
U80723TN2002PTC165623 | Indrayani Packaging India Private Limited | Tamil Nadu
```

> **[thinking]**
> Initial design assumed direct code generation, but instructions mandate halting for plan approval before writing any code. The response requires a concise blueprint detailing architecture choices and parsing strategy for the target dataset, tailored for live interview defense.
>
> Search architecture prioritizes robust string normalization to handle legal suffixes and punctuation variations uniformly. Tiered ranking evaluates exact identifier and name matches before falling back to bounded edit-distance fuzzy matching, with active status serving as a primary tie-breaker. Safe DOM manipulation handles token highlighting without injection risks, maintaining zero-build static deployment simplicity.
>
> Massive duplicates and historical name overlaps demand clear disambiguation features directly inside each result card. Surfacing state, incorporation date, paid-up capital in local currency formatting, and full CIN ensures users can differentiate identically named entities. Injecting explicit "matched old name" badges and shared-name counters prevents confusion without disrupting the core ranking hierarchy.
>
> Handling short queries of one or two characters requires caution to prevent noisy fuzzy matches. Bypassing fuzzy algorithms for short inputs while prompting for three or more characters maintains performance, whereas capping string lengths at 120 characters prevents heavy regex processing and ensures smooth UI responsiveness.

### What I found in [companies.csv](file:///d:/FileSure/companies.csv)

- **600 companies**, 7 columns: `company_number`, `name`, `old_name`, `state`, `incorporated`, `status`, `paid_up_capital_inr`. No quoted fields or missing values except `old_name`.
- **10 states**: Delhi (70), Uttar Pradesh (70), Gujarat (67), Rajasthan (65), Karnataka (62), Maharashtra (60), West Bengal (57), Tamil Nadu (52), Kerala (52), Telangana (45).
- **4 statuses**: `Active` (339), `Amalgamated` (91), `Strike Off` (85), `Under Liquidation` (85).
- **Company numbers (CIN)**: 600 unique, all 21 chars, starting with `U` (`506 PTC`, `94 PLC`). The 4-digit year inside each CIN matches `incorporated`.
- **Paid-up capital**: ₹2 lakh to ₹4.99 crore, all exact multiples of ₹1 lakh (126 under ₹1 Cr, 474 at or above ₹1 Cr).
- **Dates**: `1985-01-05` to `2024-12-17`.
- **Name quirks relevant to search**:
  - `old_name` is present on **90 rows** — and `Pvt` / `Ltd` appear *only* there (35 each).
  - `(India)` appears on **20** current names; `India` appears on **211**.
  - **53 old names match another company's current name** (so ranking current name above old name matters immediately).
  - **132 exact duplicate names** (up to 5 identical rows, e.g. *Manthan Logistics Private Limited*), including **28 same-name + same-state collisions** (e.g. 3 *Indrayani Chemicals Private Limited* in Rajasthan) and **7 pairs** that differ only by `(India)` vs `India`.

---

### Proposed file structure

Plain HTML, CSS, and JS — zero build step, GitHub Pages–ready:

- `index.html` — semantic layout, search form, filters, live status region, results list, and empty/error states.
- `styles.css` — mobile-first layout, CSS custom properties (tokens), calm ledger aesthetic, accessible focus and status styles.
- `search.js` — self-contained, commented matching & ranking module (`normalizeText`, `levenshtein`, `rankCompanies`, `highlightMatches`) with no libraries.
- `app.js` — CSV loading & parsing, Indian currency/date formatting, filters, pagination, keyboard shortcuts, and safe DOM rendering (`textContent` / `<mark>`, no unsafe `innerHTML`).

---

### Search & ranking (`search.js`)

1. **Normalization**
   - Lowercase, strip punctuation (`(`, `)`, `.`, `,`, `-`, `&`) to spaces, collapse whitespace.
   - Replace whole words `pvt` → `private`, `ltd` → `limited`. Because punctuation is stripped, `(India)` and `India` normalize identically.
   - Company numbers: uppercase and strip spaces/hyphens.
2. **Ranking tiers** (each row gets its *best* match across `company_number`, `name`, then `old_name`):
   1. Exact company number
   2. Exact normalized name (current before old)
   3. Prefix match (current before old)
   4. All query words match (exact word match before prefix; current before old)
   5. Fuzzy match via simple bounded Levenshtein distance — e.g. max 1 edit for 4–6 char words, max 2 for 7+ char words — capped to avoid slow/noisy matches (current before old)
   - Tie-breaker within the same tier: `Active` first, then newer incorporation date, then alphabetical CIN (easy to tweak live in the interview).
3. **Highlighting**
   - Highlight matched characters/words with `<mark>` in the **current name**, **CIN**, or **`old_name`**.
   - If the match came from `old_name`, display a clear `Matched old name` label and show `Formerly: …` prominently under the current name.
   - Also show `Formerly: …` subtly on current-name matches when an `old_name` exists (helpful for due diligence).

---

### Results & disambiguation

- Each card shows:
  - **Company name** + **status pill** (distinct SVG icon + label + soft tint — never colour alone).
  - **CIN** in monospace (`tabular-nums`), clearly separated.
  - **Distinguishing line**: `State · Inc. DD Mon YYYY · Paid-up ₹X.XX Cr` (or `₹X L` / `₹X.XX L` below ₹1 Cr).
  - **`Formerly:` line** when applicable, plus the `Matched old name` badge when that's why it matched.
- **Telling near-identical companies apart**:
  - When multiple results in the current result set share the same normalized name, show a subtle note on those cards (e.g. `1 of 3 with this name` or `3 companies share this name`) so users immediately look at the state, year, CIN, and capital row to pick the right entity.
- **Filters**: `State` and `Status` `<select>` controls (clean on mobile, native keyboard access) plus a **Clear all** button whenever a query or filter is active.

---

### States designed

| State | Behaviour |
| --- | --- |
| **Empty search box** | Calm intro with dataset summary (600 companies) and a few clickable example searches (a CIN, an old name, a `(India)` name, a typo, and a duplicate name). Active filters still work to browse. |
| **1–2 characters** | Calm prompt: *"Enter at least 3 characters to search names (or paste a full CIN)."* Avoids noisy fuzzy hits; filters still apply if chosen. |
| **No matches** | Clear message showing what was searched, suggestions to try (spelling, shorter name, old name, CIN), and quick buttons to **Remove filters** / **Clear search**. |
| **Very long input** | Cap matching at 120 characters with a gentle inline notice so layout and performance stay steady. |
| **Many results** | Result count summary (e.g. *"Showing 25 of 142 matches"*) with a **Show 25 more** button to keep scrolling fast. |
| **CSV fails to load** | Friendly error state explaining the likely cause (network error or opening via `file://` instead of a local server / GitHub Pages) with a **Retry** button. |

---

### Visual & accessibility choices

- **Tone**: calm, trustworthy, legal/accounting ledger feel — warm off-white background, crisp white cards, deep slate ink, muted navy/indigo accent, hairline borders, no flashy gradients or clutter.
- **Typography**: clean system sans-serif stack (zero external requests, instant load) + `ui-monospace` for CINs, `tabular-nums` for dates and capital.
- **Layout**: mobile-first single column, comfortable reading width (`~800px` centered) on laptop.
- **Accessibility**: semantic landmarks, proper `<label>`s, `aria-live="polite"` result count announcements, visible focus rings, WCAG AA contrast, `Escape` to clear the search box (optional `/` to focus). Status uses icon + text + subtle tint so colour is never the only cue.

---

### Quick check before I build

Does this plan look good, or would you like to adjust anything first — for example:
- Capital format: `₹4.29 Cr` / `₹6 L` (trim trailing `.00`) vs always 2 decimals (`₹6.00 L`)?
- Tie-breaker: `Active` first (as proposed) vs strict alphabetical?
- Should 1–2 characters show a gentle prompt (as proposed) or still run strict prefix matching?

---

## User (12/26/2026, 7:35:25 PM):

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

---

## Antigravity (12/26/2026, 7:35:25 PM):

> **[thinking]**
> User approval secures specific normalization rules for the matching pipeline, resolving previous ambiguities. Spacing typos require case-insensitive substring mapping to handle variations like single versus compound words. Adjacent letter transpositions fit within a single edit distance metric, necessitating a constrained Damerau-Levenshtein implementation to correctly score character swaps.
>
> Compound typo handling and partial word completion require broader substring matching to bridge unfinished inputs with target records. Stripping trailing corporate suffixes from both queries and targets during prefix comparison ensures core identities align, though shared-name frequency counts must evaluate fully normalized strings without suffix removal to preserve distinct entity warnings.
>
> Legal forms like Private versus Public entities demand distinct identity boundaries, unlike regional tags such as parenthetical country codes. Company number matching must prioritize exact identifiers, followed by partial string fragments and single-character typographical variations before falling back to name-based heuristics.

> **Tool:** `update_steps`

```json
{
  "steps": [
    {
      "status": "in_progress",
      "title": "Check CSV test cases"
    },
    {
      "status": "pending",
      "title": "Write search and ranking module"
    },
    {
      "status": "pending",
      "title": "Build HTML, CSS, and app logic"
    },
    {
      "status": "pending",
      "title": "Test examples and inspect UI"
    }
  ]
}
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nimport csv, re, collections\nwith open('d:/FileSure/companies.csv', newline='', encoding='utf-8') as f:\n    rows = list(csv.DictReader(f))\n\nfor term in ['bluepeak', 'lotusfield', 'udayan', 'kaveriya']:\n    cur = [r['name'] for r in rows if term in r['name'].lower()]\n    old = [r['old_name'] for r in rows if term in r['old_name'].lower()]\n    print(f'{term}: cur={len(cur)}, old={len(old)} | sample cur={cur[:3]} | sample old={old[:2]}')\n\nprint('\\nKaveriya Trading / Kaveriya Tradi matches:')\nfor r in rows:\n    if 'kaveriya' in r['name'].lower() and 'tradi' in r['name'].lower():\n        print(' ', r['company_number'], '|', r['name'], '|', r['state'], '|', r['status'])\n    if 'kaveriya' in r['old_name'].lower() and 'tradi' in r['old_name'].lower():\n        print('  OLD:', r['company_number'], '|', r['name'], '| old=', r['old_name'])\n\nprint('\\nSample duplicate with (India) / India:')\ndef norm(s):\n    s = s.lower()\n    s = re.sub(r'[().,\\-&]', ' ', s)\n    s = re.sub(r'\\bpvt\\b', 'private', s)\n    s = re.sub(r'\\bltd\\b', 'limited', s)\n    s = re.sub(r'\\s+', ' ', s).strip()\n    return s\nby_n = collections.defaultdict(list)\nfor r in rows:\n    by_n[norm(r['name'])].append(r)\nfor k, v in by_n.items():\n    raws = set(x['name'] for x in v)\n    if len(raws) > 1:\n        print(' ', k, '->', [(x['company_number'], x['name'], x['state']) for x in v])\n        break\n\nprint('\\nSample CIN last 6 digits min diff:')\ntails = sorted(int(r['company_number'][-6:]) for r in rows)\ndiffs = collections.Counter(tails[i+1]-tails[i] for i in range(len(tails)-1))\nprint('  tail diffs:', diffs)\nprint('  sample CINs:', [r['company_number'] for r in rows[:3]])\n'@ | python -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Inspect test examples in CSV"
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:35:35+05:30
Completed At: 2026-12-26T19:35:38+05:30
OK
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:35:38+05:30
Completed At: 2026-12-26T19:35:39+05:30
Command exited with code 0.

Command output:
bluepeak: cur=24, old=1 | sample cur=['Bluepeak Infra India Limited', 'Bluepeak Trading Private Limited', 'Bluepeak Chemicals Private Limited'] | sample old=['Bluepeak Chemicals Pvt Ltd']
lotusfield: cur=22, old=5 | sample cur=['Lotusfield Textiles India Private Limited', 'Lotusfield Chemicals Private Limited', 'Lotusfield Trading Private Limited'] | sample old=['Lotusfield Healthcare Pvt Ltd', 'Lotusfield Packaging Limited']
udayan: cur=27, old=7 | sample cur=['Udayan Healthcare Limited', 'Udayan Infra Limited', 'Udayan Textiles Private Limited'] | sample old=['Udayan Healthcare Limited', 'Udayan Electricals Limited']
kaveriya: cur=27, old=1 | sample cur=['Kaveriya Trading India Private Limited', 'Kaveriya Trading Private Limited', 'Kaveriya Chemicals Private Limited'] | sample old=['Kaveriya Chemicals Private Limited']

Kaveriya Trading / Kaveriya Tradi matches:
  U63583TN2003PTC100274 | Kaveriya Trading India Private Limited | Tamil Nadu | Strike Off
  U34950MH2019PTC101370 | Kaveriya Trading Private Limited | Maharashtra | Strike Off
  U50182KA1985PTC129592 | Kaveriya Trading Private Limited | Karnataka | Strike Off
  U36548UP1993PTC155348 | Kaveriya Trading Private Limited | Uttar Pradesh | Active
  U66002MH2011PTC161650 | Kaveriya Trading Private Limited | Maharashtra | Under Liquidation
  U80190KA2024PTC165760 | Kaveriya Trading Private Limited | Karnataka | Active

Sample duplicate with (India) / India:
  indrayani packaging india private limited -> [('U89691DL2001PTC106302', 'Indrayani Packaging (India) Private Limited', 'Delhi'), ('U80723TN2002PTC165623', 'Indrayani Packaging India Private Limited', 'Tamil Nadu')]

Sample CIN last 6 digits min diff:
  tail diffs: Counter({137: 599})
  sample CINs: ['U63241UP2023PTC100000', 'U26441RJ1988PLC100137', 'U63583TN2003PTC100274']
```

> **[thinking]**
> Test cases align directly with records in the company dataset, revealing specific anomalies like spacing variations and a single transposition edit in the identifiers. Verification confirms exact matches across current and historical entries for each targeted entity.
>
> Text normalization rules must handle common corporate suffixes by expanding abbreviations like `pvt` and `ltd` to ensure cross-regional matches. Stripping trailing legal entities from the normalized string allows fuzzy searches to focus strictly on core brand names without interference from standard registration forms.
>
> String transformation utilities require strict separation between display presentation and ranking comparisons. Implementing Damerau-Levenshtein distance with length-based thresholds successfully catches transposition edits like adjacent swaps while preventing false positives on short abbreviations. Spacing discrepancies between query and target tokens need a consolidation rule to merge adjacent words before distance evaluation.
>
> Collapsing adjacent query tokens handles split-word typos cleanly, but reverse spacing errors where users omit spaces require space-removed string matching. Checking space-collapsed versions as prefix matches ensures queries like `"bluepeak"` align correctly with multi-word targets without dropping into lower fuzzy ranking tiers.
>
> Initial sorting places exact current-name matches above historical entries. Refining the multi-tier word-matching logic to evaluate sequential token alignment, prefix matching, and adjacency joins successfully categorizes queries from exact matches down to fuzzy thresholds.
>
> Evaluating truncated input queries like `"kaveria tradi"` against multi-word targets confirms that combining fuzzy matching on internal tokens with prefix matching on the final token successfully resolves cross-regional abbreviations. Storing matched target word indices during evaluation enables precise character highlighting for both full fuzzy matches and partial prefix segments. Prioritizing exact corporate identity numbers over text similarity metrics establishes a definitive top-tier sorting rule for structured identifiers.
>
> Sliding-window checks for partial corporate identification numbers risk false positives across large datasets when query lengths shrink. Restricting near-miss evaluations to full string edits prevents accidental cross-entity collisions while still accommodating single-character typos.
>
> Applying length constraints on structured identifiers prevents noisy false positives across short inputs like 4-digit years. Limiting single-character edit evaluations to full-length queries or fixed-length corporate registration suffixes ensures precise near-miss matching without generating unintended cross-entity collisions.
>
> Global occurrence counts require computing normalized name frequencies across the entire dataset upon initialization, before any state filters apply. Structuring the ranking hierarchy into explicit tiers from exact corporate identifiers down to fuzzy string distance metrics ensures deterministic sorting, with tie-breakers prioritizing exact legal suffixes and current status over historical records.

> **Tool:** `update_steps`

```json
{
  "steps": [
    {
      "status": "done",
      "title": "Check CSV test cases"
    },
    {
      "status": "in_progress",
      "title": "Write search and ranking module"
    },
    {
      "status": "pending",
      "title": "Build HTML, CSS, and app logic"
    },
    {
      "status": "pending",
      "title": "Test examples and inspect UI"
    }
  ]
}
```

> **Tool:** `write_file`

```json
{
  "Overwrite": true,
  "Path": "d:\\FileSure\\search.js"
}
```

```javascript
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

```

> **Tool Result:**

```text
Created At: 2026-12-26T19:36:03+05:30
Completed At: 2026-12-26T19:36:25+05:30
OK
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:36:25+05:30
Completed At: 2026-12-26T19:36:25+05:30
Created file.
```

> **[thinking]**
> Evaluating a subtle edge case in scoring partial identification numbers involving single-character edits. The current length-difference threshold may fail to catch short queries with a single mismatch. Testing the exact behavior of the existing matching window against partial inputs before finalizing the interface logic.
>
> Prefix matching correctly resolves structural variations like parentheses, but compound token joining requires verification. Single-word splits such as searching two tokens that merge into a single target token successfully apply an edit penalty. However, handling partial suffixes on joined tokens needs further checks to ensure boundary conditions evaluate correctly.
>
> Token stripping handles parentheses correctly by aligning multi-word arrays, yet direct searches on isolated legal suffixes require checking whether normalization retains or strips core terms. Full exact penalty ranking ensures precise matches outweigh broad prefix overlaps when query components are omitted.
>
> Muted ink contrast ratios meet accessibility benchmarks against the canvas surface. Accent choices leverage deep navy tones for structural emphasis alongside contextual status indicators built with explicit borders and icons. System-level typography stacks eliminate external network overhead while maintaining immediate readability.
>
> Tabular numeral styling secures vertical alignment across financial counts and incorporation dates. Search panel affordances demand a keyboard shortcut listener for rapid focusing alongside dynamic truncation alerts for excessively long queries. Result rows require explicit duplication flags derived from normalized name collision counts to differentiate identically named entities.
>
> Duplicate entities sharing names require clear disambiguation lines detailing state, registration numbers, and dates. Contextual chips surfacing exact match triggers—such as former names or slight identifier variances—clarify non-obvious results without cluttering the interface. State management must handle minimal character thresholds by requesting longer queries or full identifiers while respecting active filters, alongside empty and zero-result views offering actionable search tips and direct example queries.

> **Tool:** `update_steps`

```json
{
  "steps": [
    {
      "status": "done",
      "title": "Check CSV test cases"
    },
    {
      "status": "done",
      "title": "Write search and ranking module"
    },
    {
      "status": "in_progress",
      "title": "Build HTML, CSS, and app logic"
    },
    {
      "status": "pending",
      "title": "Test examples and inspect UI"
    }
  ]
}
```

> **Tool:** `write_file`

```json
{
  "Overwrite": true,
  "Path": "d:\\FileSure\\index.html"
}
```

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Company Register — Search 600 Indian Companies</title>
    <meta
      name="description"
      content="Fast, typo-tolerant search across 600 sample Indian companies by current name, old name, or company number (CIN)."
    />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <a class="skip-link" href="#results-region">Skip to results</a>

    <header class="site-header">
      <div class="container">
        <div class="brand">
          <svg
            class="brand-mark"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
              stroke="currentColor"
              stroke-width="1.75"
            />
            <path
              d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5.5"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
          <div>
            <h1 class="brand-title">Company Register</h1>
            <p class="brand-subtitle" id="dataset-subtitle">
              Sample directory of Indian companies
            </p>
          </div>
        </div>
      </div>
    </header>

    <main class="container main-content">
      <section class="search-panel" aria-label="Search and filters">
        <form id="search-form" role="search" novalidate>
          <label class="field-label" for="search-input">
            Company name, former name, or company number (CIN)
          </label>
          <div class="search-box">
            <svg
              class="search-icon"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                stroke-width="2"
              />
              <path
                d="M20 20l-3.5-3.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
            <input
              id="search-input"
              type="search"
              name="q"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              placeholder="e.g. Bluepeak Infra, U16488TG1997PTC100685"
              aria-describedby="search-hint"
            />
            <button
              type="button"
              id="clear-query-btn"
              class="icon-btn clear-input-btn"
              aria-label="Clear search text"
              hidden
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </div>
          <p class="field-hint" id="search-hint">
            Treats Pvt/Private, Ltd/Limited, and (India)/India as the same.
            <span class="shortcut-hint">Press <kbd>/</kbd> to search, <kbd>Esc</kbd> to clear.</span>
          </p>

          <div class="filters-row">
            <div class="filter-group">
              <label class="field-label" for="state-filter">State</label>
              <select id="state-filter" name="state" disabled>
                <option value="">All states</option>
              </select>
            </div>

            <div class="filter-group">
              <label class="field-label" for="status-filter">Status</label>
              <select id="status-filter" name="status" disabled>
                <option value="">All statuses</option>
              </select>
            </div>

            <button
              type="button"
              id="clear-all-btn"
              class="btn btn-secondary clear-all-btn"
              hidden
            >
              Clear all
            </button>
          </div>
        </form>
      </section>

      <div id="length-warning" class="notice notice-warning" role="status" hidden></div>

      <section id="results-region" aria-label="Search results">
        <div
          id="results-summary"
          class="results-summary"
          aria-live="polite"
          aria-atomic="true"
        ></div>

        <div id="state-panel" class="state-panel" hidden></div>

        <ul id="results-list" class="results-list" aria-label="Matching companies"></ul>

        <div id="pagination-wrap" class="pagination-wrap" hidden>
          <button type="button" id="load-more-btn" class="btn btn-secondary"></button>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>
          Fictional dataset for demonstration only (<code>companies.csv</code>).
          Built with plain HTML, CSS, and JavaScript.
        </p>
      </div>
    </footer>

    <script src="search.js"></script>
    <script src="app.js"></script>
  </body>
</html>

```

> **Tool:** `write_file`

```json
{
  "Overwrite": true,
  "Path": "d:\\FileSure\\styles.css"
}
```

```css
/*
 * styles.css — Calm, trustworthy, ledger-inspired mobile-first styling.
 * No frameworks, no external fonts, WCAG AA contrast throughout.
 */

:root {
  --bg: #f5f6f8;
  --surface: #ffffff;
  --surface-muted: #f9fafb;
  --border: #dde2e8;
  --border-strong: #c2cad5;

  --text: #16202e;
  --text-secondary: #435061;
  --text-muted: #5a6778;

  --accent: #1d4b7a;
  --accent-hover: #15395d;
  --accent-soft: #eef4fa;
  --focus-ring: #2563a6;

  --mark-bg: #fdeea7;
  --mark-text: #16202e;

  --warn-bg: #fef7e6;
  --warn-border: #e8cfa0;
  --warn-text: #6d4008;

  --error-bg: #fdf1f1;
  --error-border: #e4bebe;
  --error-text: #7b2222;

  /* Status pill colors (paired with distinct icons and labels) */
  --st-active-bg: #eaf6ef;
  --st-active-border: #b6dec7;
  --st-active-text: #165938;

  --st-amalg-bg: #eef2fb;
  --st-amalg-border: #c5d2ec;
  --st-amalg-text: #274074;

  --st-strike-bg: #fbeeee;
  --st-strike-border: #e4c1c1;
  --st-strike-text: #7b2222;

  --st-liq-bg: #fef5e7;
  --st-liq-border: #ebcea0;
  --st-liq-text: #734207;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgba(22, 32, 46, 0.05);

  --font-sans: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue",
    Arial, sans-serif;
  --font-mono: ui-monospace, "Cascadia Mono", "SFMono-Regular", Menlo, Consolas,
    monospace;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

[hidden] {
  display: none !important;
}

html {
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: var(--font-sans);
  font-size: 16px;
  line-height: 1.5;
  color: var(--text);
  background: var(--bg);
}

.container {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  padding: 0 16px;
}

/* Skip link for keyboard navigation */
.skip-link {
  position: absolute;
  left: -9999px;
  top: 8px;
  background: var(--accent);
  color: #fff;
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-weight: 600;
  z-index: 10;
}

.skip-link:focus {
  left: 16px;
}

/* Header */
.site-header {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 16px 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  color: var(--accent);
  flex-shrink: 0;
}

.brand-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.25;
}

.brand-subtitle {
  margin: 2px 0 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}

/* Main */
.main-content {
  flex: 1;
  padding-top: 20px;
  padding-bottom: 40px;
}

/* Search & filter panel */
.search-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-sm);
}

.field-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin-bottom: 6px;
}

.search-box {
  position: relative;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 13px;
  color: var(--text-muted);
  pointer-events: none;
}

#search-input {
  width: 100%;
  min-height: 46px;
  padding: 10px 42px 10px 40px;
  font-family: inherit;
  font-size: 1rem;
  color: var(--text);
  background: var(--surface);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-md);
  appearance: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

/* Hide browser's native clear icon so our custom button is consistent */
#search-input::-webkit-search-cancel-button {
  display: none;
}

#search-input::placeholder {
  color: var(--text-muted);
}

#search-input:focus-visible,
select:focus-visible,
.btn:focus-visible,
.icon-btn:focus-visible,
.chip-btn:focus-visible,
.copy-btn:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

#search-input:focus-visible {
  outline-offset: 0;
  border-color: var(--focus-ring);
  box-shadow: 0 0 0 3px rgba(37, 99, 166, 0.16);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.icon-btn:hover {
  color: var(--text);
  background: var(--bg);
}

.clear-input-btn {
  position: absolute;
  right: 7px;
  width: 32px;
  height: 32px;
}

.field-hint {
  margin: 8px 0 0;
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.shortcut-hint {
  display: none;
}

kbd {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  padding: 1px 5px;
  border: 1px solid var(--border-strong);
  border-bottom-width: 2px;
  border-radius: 4px;
  background: var(--surface-muted);
  color: var(--text-secondary);
}

.filters-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 14px;
  align-items: end;
}

.filter-group select {
  width: 100%;
  min-height: 40px;
  padding: 8px 10px;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
}

.filter-group select:disabled {
  background: var(--surface-muted);
  color: var(--text-muted);
  cursor: not-allowed;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 8px 14px;
  font-family: inherit;
  font-size: 0.9375rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
}

.btn-primary:hover {
  background: var(--accent-hover);
}

.btn-secondary {
  background: var(--surface);
  color: var(--text);
  border-color: var(--border-strong);
}

.btn-secondary:hover {
  background: var(--surface-muted);
  border-color: var(--text-muted);
}

.clear-all-btn {
  grid-column: 1 / -1;
}

/* Notices & summary */
.notice {
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  border: 1px solid transparent;
}

.notice-warning {
  background: var(--warn-bg);
  border-color: var(--warn-border);
  color: var(--warn-text);
}

.results-summary {
  margin: 18px 0 10px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  min-height: 1.3em;
}

/* Results list & cards */
.results-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.result-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px;
  box-shadow: var(--shadow-sm);
}

.card-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.company-name {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--text);
  word-break: break-word;
}

mark {
  background: var(--mark-bg);
  color: var(--mark-text);
  padding: 0 2px;
  border-radius: 3px;
}

/* Status pill — always icon + text + subtle tint */
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 999px;
  border: 1px solid transparent;
  white-space: nowrap;
  flex-shrink: 0;
}

.status-badge svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.status-active {
  background: var(--st-active-bg);
  border-color: var(--st-active-border);
  color: var(--st-active-text);
}

.status-amalgamated {
  background: var(--st-amalg-bg);
  border-color: var(--st-amalg-border);
  color: var(--st-amalg-text);
}

.status-strike-off {
  background: var(--st-strike-bg);
  border-color: var(--st-strike-border);
  color: var(--st-strike-text);
}

.status-under-liquidation {
  background: var(--st-liq-bg);
  border-color: var(--st-liq-border);
  color: var(--st-liq-text);
}

/* CIN row */
.cin-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 6px;
}

.cin-value {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: var(--text-secondary);
  letter-spacing: 0.02em;
}

.copy-btn {
  padding: 2px 8px;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid #c9dcef;
  border-radius: 4px;
  cursor: pointer;
}

.copy-btn:hover {
  background: #e1ecf8;
}

.match-tag {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  font-size: 0.72rem;
  font-weight: 600;
  border-radius: 4px;
  background: var(--surface-muted);
  border: 1px solid var(--border);
  color: var(--text-secondary);
}

/* Former name callout */
.former-name {
  margin-top: 10px;
  font-size: 0.875rem;
  color: var(--text-secondary);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
}

.former-name-matched {
  padding: 8px 10px;
  background: var(--accent-soft);
  border-left: 3px solid var(--accent);
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  color: var(--text);
}

.former-badge {
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--accent);
}

/* Shared-name warning */
.duplicate-note {
  margin-top: 10px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 9px;
  font-size: 0.8125rem;
  color: var(--warn-text);
  background: var(--warn-bg);
  border: 1px solid var(--warn-border);
  border-radius: var(--radius-sm);
}

.duplicate-note svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* Metadata grid (state, incorporation date, capital) */
.meta-grid {
  margin: 12px 0 0;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 16px;
}

.meta-item dt {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.meta-item dd {
  margin: 2px 0 0;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--text);
  font-variant-numeric: tabular-nums;
}

/* Empty, short-query, no-match, loading, and error states */
.state-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 24px 20px;
  box-shadow: var(--shadow-sm);
}

.state-panel-error {
  background: var(--error-bg);
  border-color: var(--error-border);
  color: var(--error-text);
}

.state-title {
  margin: 0 0 6px;
  font-size: 1.0625rem;
  font-weight: 700;
}

.state-body {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--text-secondary);
}

.state-panel-error .state-body {
  color: var(--error-text);
}

.state-tips {
  margin: 12px 0 0;
  padding-left: 20px;
  font-size: 0.9375rem;
  color: var(--text-secondary);
}

.state-tips li + li {
  margin-top: 4px;
}

.state-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.examples-label {
  margin: 16px 0 8px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-muted);
}

.example-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  font-family: inherit;
  font-size: 0.84rem;
  color: var(--accent);
  background: var(--accent-soft);
  border: 1px solid #c9dcef;
  border-radius: 999px;
  cursor: pointer;
}

.chip-btn:hover {
  background: #e1ecf8;
}

.chip-note {
  color: var(--text-muted);
  font-size: 0.76rem;
}

.pagination-wrap {
  margin-top: 16px;
  text-align: center;
}

/* Footer */
.site-footer {
  border-top: 1px solid var(--border);
  background: var(--surface);
  padding: 14px 0;
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.site-footer p {
  margin: 0;
}

.site-footer code {
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

/* Tablet & laptop refinements */
@media (min-width: 640px) {
  .container {
    padding: 0 24px;
  }

  .search-panel,
  .result-card,
  .state-panel {
    padding: 20px 22px;
  }

  .shortcut-hint {
    display: inline;
  }

  .filters-row {
    grid-template-columns: 1fr 1fr auto;
  }

  .clear-all-btn {
    grid-column: auto;
    white-space: nowrap;
  }

  .card-top {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }

  .meta-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
  }
}

```

> **Tool:** `write_file`

```json
{
  "Overwrite": true,
  "Path": "d:\\FileSure\\app.js"
}
```

```javascript
/*
 * app.js — Loads companies.csv, manages search/filter state, formats values
 * for Indian readers, and renders accessible DOM nodes safely (no innerHTML
 * with user or CSV data).
 */
(function () {
  'use strict';

  const CSV_URL = 'companies.csv';
  const PAGE_SIZE = 25;
  const MIN_NAME_QUERY_LEN = 3;

  const MONTHS = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];

  const EXAMPLE_QUERIES = [
    { query: 'blue peak', note: 'spacing' },
    { query: 'udyaan', note: 'swapped letters' },
    { query: 'kaveria tradi', note: 'typo + prefix' },
    { query: 'Harbourly Electricals', note: 'old name' },
    { query: 'Indrayani Packaging (India)', note: '(India) / India' },
    { query: 'U16488TG1997PTC100685', note: 'CIN' },
    { query: 'Manthan Logistics', note: 'duplicate names' },
  ];

  // App state
  let companies = [];
  let nameCounts = new Map();
  let currentMatches = [];
  let visibleCount = PAGE_SIZE;
  let loadError = false;

  // DOM references
  const dom = {
    subtitle: document.getElementById('dataset-subtitle'),
    form: document.getElementById('search-form'),
    input: document.getElementById('search-input'),
    clearQueryBtn: document.getElementById('clear-query-btn'),
    stateFilter: document.getElementById('state-filter'),
    statusFilter: document.getElementById('status-filter'),
    clearAllBtn: document.getElementById('clear-all-btn'),
    lengthWarning: document.getElementById('length-warning'),
    summary: document.getElementById('results-summary'),
    statePanel: document.getElementById('state-panel'),
    list: document.getElementById('results-list'),
    paginationWrap: document.getElementById('pagination-wrap'),
    loadMoreBtn: document.getElementById('load-more-btn'),
  };

  /* -------------------- CSV parsing & loading -------------------- */

  /** Small RFC-4180-compatible CSV parser (handles quoted fields & CRLF). */
  function parseCsv(text) {
    const rows = [];
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
    if (lines.length === 0) return rows;

    const headers = parseCsvLine(lines[0]);
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim()) continue;
      const values = parseCsvLine(line);
      const record = {};
      for (let c = 0; c < headers.length; c++) {
        record[headers[c]] = (values[c] || '').trim();
      }
      rows.push(record);
    }
    return rows;
  }

  function parseCsvLine(line) {
    const out = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          field += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        out.push(field);
        field = '';
      } else {
        field += ch;
      }
    }
    out.push(field);
    return out;
  }

  async function loadCompanies() {
    loadError = false;
    setControlsDisabled(true);
    dom.summary.textContent = '';
    dom.list.replaceChildren();
    dom.paginationWrap.hidden = true;
    showMessagePanel('Loading company records…', 'Reading companies.csv.');

    try {
      const response = await fetch(CSV_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const csvText = await response.text();
      const rawRows = parseCsv(csvText);
      if (rawRows.length === 0) {
        throw new Error('CSV file is empty');
      }

      companies = rawRows.map(CompanySearch.prepareCompany);
      // Compute shared-name counts across ALL rows once, before any filtering.
      nameCounts = CompanySearch.buildNameCounts(companies);

      dom.subtitle.textContent =
        `Search ${companies.length.toLocaleString('en-IN')} sample Indian companies`;

      populateFilters(companies);
      setControlsDisabled(false);
      updateView();
    } catch (err) {
      loadError = true;
      renderErrorState(err);
    }
  }

  function setControlsDisabled(disabled) {
    dom.stateFilter.disabled = disabled;
    dom.statusFilter.disabled = disabled;
  }

  function populateFilters(rows) {
    const states = Array.from(new Set(rows.map((r) => r.state))).sort();
    const statuses = Array.from(new Set(rows.map((r) => r.status))).sort();

    fillSelect(dom.stateFilter, 'All states', states);
    fillSelect(dom.statusFilter, 'All statuses', statuses);
  }

  function fillSelect(selectEl, defaultLabel, values) {
    selectEl.replaceChildren();
    const first = document.createElement('option');
    first.value = '';
    first.textContent = defaultLabel;
    selectEl.appendChild(first);

    for (const val of values) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = val;
      selectEl.appendChild(opt);
    }
  }

  /* -------------------- Formatting helpers -------------------- */

  /** Trim trailing zeros after the decimal point (e.g. "4.00" -> "4", "1.50" -> "1.5"). */
  function formatCompactDecimal(value) {
    return value.toFixed(2).replace(/\.?0+$/, '');
  }

  /** Format INR paid-up capital in Indian lakh / crore units. */
  function formatCapital(rawAmount) {
    const amount = Number(rawAmount);
    if (!Number.isFinite(amount)) return rawAmount || '—';
    if (amount >= 1e7) {
      return `₹${formatCompactDecimal(amount / 1e7)} Cr`;
    }
    if (amount >= 1e5) {
      return `₹${formatCompactDecimal(amount / 1e5)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  /** Format YYYY-MM-DD as "22 Jul 2023" to avoid day/month ambiguity. */
  function formatDate(isoDate) {
    const parts = (isoDate || '').split('-');
    if (parts.length !== 3) return isoDate || '—';
    const year = parts[0];
    const monthIndex = Number(parts[1]) - 1;
    const day = Number(parts[2]);
    if (!MONTHS[monthIndex] || !day) return isoDate;
    return `${day} ${MONTHS[monthIndex]} ${year}`;
  }

  /* -------------------- SVG icon helpers -------------------- */

  function makeSvg(paths, viewBox = '0 0 24 24') {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    for (const def of paths) {
      const el = document.createElementNS(ns, def.tag);
      for (const [k, v] of Object.entries(def.attrs)) {
        el.setAttribute(k, v);
      }
      svg.appendChild(el);
    }
    return svg;
  }

  function statusMeta(status) {
    switch (status) {
      case 'Active':
        return {
          className: 'status-active',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'path', attrs: { d: 'M8.5 12.2l2.3 2.3 4.8-5', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } },
          ],
        };
      case 'Amalgamated':
        return {
          className: 'status-amalgamated',
          icon: [
            { tag: 'circle', attrs: { cx: '9', cy: '12', r: '5', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'circle', attrs: { cx: '15', cy: '12', r: '5', stroke: 'currentColor', 'stroke-width': '2' } },
          ],
        };
      case 'Strike Off':
        return {
          className: 'status-strike-off',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
            { tag: 'path', attrs: { d: 'M5.7 5.7l12.6 12.6', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
          ],
        };
      case 'Under Liquidation':
        return {
          className: 'status-under-liquidation',
          icon: [
            { tag: 'path', attrs: { d: 'M12 4l9 16H3L12 4z', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linejoin': 'round' } },
            { tag: 'path', attrs: { d: 'M12 10v4M12 17h.01', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
          ],
        };
      default:
        return {
          className: 'status-amalgamated',
          icon: [
            { tag: 'circle', attrs: { cx: '12', cy: '12', r: '8', stroke: 'currentColor', 'stroke-width': '2' } },
          ],
        };
    }
  }

  /* -------------------- Safe DOM rendering -------------------- */

  /** Render text with <mark> elements around given [start, end] ranges. */
  function appendHighlightedText(parent, text, ranges) {
    if (!ranges || ranges.length === 0) {
      parent.appendChild(document.createTextNode(text));
      return;
    }

    let cursor = 0;
    for (const r of ranges) {
      if (r.start > cursor) {
        parent.appendChild(document.createTextNode(text.slice(cursor, r.start)));
      }
      const mark = document.createElement('mark');
      mark.textContent = text.slice(r.start, r.end);
      parent.appendChild(mark);
      cursor = r.end;
    }
    if (cursor < text.length) {
      parent.appendChild(document.createTextNode(text.slice(cursor)));
    }
  }

  function matchTagLabel(match) {
    if (!match) return null;
    if (match.tier === CompanySearch.TIER.CIN_FUZZY) {
      return 'CIN match (1 character off)';
    }
    if (match.tier === CompanySearch.TIER.CIN_PARTIAL) {
      return 'Partial CIN match';
    }
    if (match.tier === CompanySearch.TIER.NAME_FUZZY) {
      return 'Close spelling / spacing match';
    }
    return null;
  }

  function renderCard(company, match) {
    const li = document.createElement('li');
    li.className = 'result-card';

    // Top row: name + status badge
    const top = document.createElement('div');
    top.className = 'card-top';

    const title = document.createElement('h2');
    title.className = 'company-name';
    const nameRanges = match && match.field === 'name' ? match.ranges : null;
    appendHighlightedText(title, company.name, nameRanges);

    const statusInfo = statusMeta(company.status);
    const badge = document.createElement('span');
    badge.className = `status-badge ${statusInfo.className}`;
    badge.appendChild(makeSvg(statusInfo.icon));
    badge.appendChild(document.createTextNode(company.status));

    top.appendChild(title);
    top.appendChild(badge);
    li.appendChild(top);

    // CIN row with optional copy button and match-type label
    const cinRow = document.createElement('div');
    cinRow.className = 'cin-row';

    const cinText = document.createElement('span');
    cinText.className = 'cin-value';
    const cinRanges = match && match.field === 'cin' ? match.ranges : null;
    appendHighlightedText(cinText, company.company_number, cinRanges);
    cinRow.appendChild(cinText);

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.setAttribute('aria-label', `Copy company number ${company.company_number}`);
    copyBtn.addEventListener('click', () => copyCin(company.company_number, copyBtn));
    cinRow.appendChild(copyBtn);

    const tagText = matchTagLabel(match);
    if (tagText) {
      const tag = document.createElement('span');
      tag.className = 'match-tag';
      tag.textContent = tagText;
      cinRow.appendChild(tag);
    }

    li.appendChild(cinRow);

    // Former name (highlighted & labelled when it was the matched field)
    if (company.old_name) {
      const former = document.createElement('div');
      const isOldMatch = Boolean(match && match.isOldName);
      former.className = isOldMatch ? 'former-name former-name-matched' : 'former-name';

      if (isOldMatch) {
        const badgeEl = document.createElement('span');
        badgeEl.className = 'former-badge';
        badgeEl.textContent = 'Matched old name';
        former.appendChild(badgeEl);
      }

      const labelSpan = document.createElement('span');
      labelSpan.textContent = 'Formerly: ';
      const oldValue = document.createElement('span');
      appendHighlightedText(oldValue, company.old_name, isOldMatch ? match.ranges : null);
      labelSpan.appendChild(oldValue);
      former.appendChild(labelSpan);

      li.appendChild(former);
    }

    // Shared-name warning computed across ALL 600 companies
    const shareCount = nameCounts.get(company.normName) || 1;
    if (shareCount > 1) {
      const note = document.createElement('div');
      note.className = 'duplicate-note';
      note.appendChild(
        makeSvg([
          { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9', stroke: 'currentColor', 'stroke-width': '2' } },
          { tag: 'path', attrs: { d: 'M12 8v4M12 16h.01', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' } },
        ])
      );
      note.appendChild(
        document.createTextNode(
          `${shareCount} companies share this name — check state, date & CIN`
        )
      );
      li.appendChild(note);
    }

    // Distinguishing details grid
    const meta = document.createElement('dl');
    meta.className = 'meta-grid';
    meta.appendChild(makeMetaItem('State', company.state));
    meta.appendChild(makeMetaItem('Incorporated', formatDate(company.incorporated)));
    meta.appendChild(makeMetaItem('Paid-up capital', formatCapital(company.paid_up_capital_inr)));
    li.appendChild(meta);

    return li;
  }

  function makeMetaItem(label, value) {
    const wrap = document.createElement('div');
    wrap.className = 'meta-item';
    const dt = document.createElement('dt');
    dt.textContent = label;
    const dd = document.createElement('dd');
    dd.textContent = value;
    wrap.appendChild(dt);
    wrap.appendChild(dd);
    return wrap;
  }

  async function copyCin(cin, buttonEl) {
    try {
      await navigator.clipboard.writeText(cin);
      buttonEl.textContent = 'Copied';
    } catch {
      // Fallback for non-HTTPS or older clipboard contexts
      const temp = document.createElement('input');
      temp.value = cin;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      buttonEl.textContent = 'Copied';
    }
    window.setTimeout(() => {
      buttonEl.textContent = 'Copy';
    }, 1500);
  }

  /* -------------------- View & state rendering -------------------- */

  function showMessagePanel(title, body, opts = {}) {
    dom.statePanel.className = opts.error ? 'state-panel state-panel-error' : 'state-panel';
    dom.statePanel.replaceChildren();

    const h = document.createElement('h2');
    h.className = 'state-title';
    h.textContent = title;
    dom.statePanel.appendChild(h);

    if (body) {
      const p = document.createElement('p');
      p.className = 'state-body';
      p.textContent = body;
      dom.statePanel.appendChild(p);
    }

    if (opts.tips && opts.tips.length) {
      const ul = document.createElement('ul');
      ul.className = 'state-tips';
      for (const tip of opts.tips) {
        const li = document.createElement('li');
        li.textContent = tip;
        ul.appendChild(li);
      }
      dom.statePanel.appendChild(ul);
    }

    if (opts.actions && opts.actions.length) {
      const wrap = document.createElement('div');
      wrap.className = 'state-actions';
      for (const action of opts.actions) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = action.primary ? 'btn btn-primary' : 'btn btn-secondary';
        btn.textContent = action.label;
        btn.addEventListener('click', action.onClick);
        wrap.appendChild(btn);
      }
      dom.statePanel.appendChild(wrap);
    }

    if (opts.showExamples) {
      const label = document.createElement('p');
      label.className = 'examples-label';
      label.textContent = 'Try an example:';
      dom.statePanel.appendChild(label);

      const chips = document.createElement('div');
      chips.className = 'example-chips';
      for (const ex of EXAMPLE_QUERIES) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'chip-btn';
        chip.appendChild(document.createTextNode(ex.query));
        const note = document.createElement('span');
        note.className = 'chip-note';
        note.textContent = `· ${ex.note}`;
        chip.appendChild(note);
        chip.addEventListener('click', () => {
          dom.input.value = ex.query;
          visibleCount = PAGE_SIZE;
          updateView();
          dom.input.focus();
        });
        chips.appendChild(chip);
      }
      dom.statePanel.appendChild(chips);
    }

    dom.statePanel.hidden = false;
  }

  function renderErrorState(err) {
    dom.summary.textContent = '';
    dom.list.replaceChildren();
    dom.paginationWrap.hidden = true;
    showMessagePanel(
      'Could not load company data',
      `Failed to read ${CSV_URL} (${err.message}). If you opened index.html directly from your folder (file://), browsers block fetch requests. Open it via a local server (for example, "python -m http.server") or GitHub Pages.`,
      {
        error: true,
        actions: [{ label: 'Try again', primary: true, onClick: loadCompanies }],
      }
    );
  }

  function renderResultsSlice() {
    dom.list.replaceChildren();
    const shown = currentMatches.slice(0, visibleCount);
    const frag = document.createDocumentFragment();
    for (const item of shown) {
      frag.appendChild(renderCard(item.company, item.match));
    }
    dom.list.appendChild(frag);

    const remaining = currentMatches.length - shown.length;
    if (remaining > 0) {
      const nextStep = Math.min(PAGE_SIZE, remaining);
      dom.loadMoreBtn.textContent = `Show ${nextStep} more (${remaining.toLocaleString('en-IN')} remaining)`;
      dom.paginationWrap.hidden = false;
    } else {
      dom.paginationWrap.hidden = true;
    }
  }

  function filterCompanies(items, stateVal, statusVal) {
    if (!stateVal && !statusVal) return items;
    return items.filter(({ company }) => {
      if (stateVal && company.state !== stateVal) return false;
      if (statusVal && company.status !== statusVal) return false;
      return true;
    });
  }

  function describeActiveFilters(stateVal, statusVal) {
    const parts = [];
    if (stateVal) parts.push(`State: ${stateVal}`);
    if (statusVal) parts.push(`Status: ${statusVal}`);
    return parts;
  }

  function updateView() {
    if (loadError || companies.length === 0) return;

    const rawQuery = dom.input.value;
    const trimmed = rawQuery.trim();
    const stateVal = dom.stateFilter.value;
    const statusVal = dom.statusFilter.value;
    const hasFilters = Boolean(stateVal || statusVal);

    dom.clearQueryBtn.hidden = rawQuery.length === 0;
    dom.clearAllBtn.hidden = rawQuery.length === 0 && !hasFilters;

    // Long input notice (capped inside search.js at MAX_QUERY_LENGTH chars).
    const parsed = CompanySearch.parseQuery(rawQuery);
    if (parsed.truncated) {
      dom.lengthWarning.textContent =
        `Input is very long (${trimmed.length} characters). Only the first ${CompanySearch.MAX_QUERY_LENGTH} characters are used for matching.`;
      dom.lengthWarning.hidden = false;
    } else {
      dom.lengthWarning.hidden = true;
    }

    // 1. Empty search box
    if (!trimmed) {
      if (!hasFilters) {
        currentMatches = [];
        dom.list.replaceChildren();
        dom.paginationWrap.hidden = true;
        dom.summary.textContent = '';
        showMessagePanel(
          'Search by name, former name, or company number',
          `Look up any of the ${companies.length.toLocaleString('en-IN')} records above, or pick a state or status filter to browse.`,
          { showExamples: true }
        );
        return;
      }

      // Filters chosen with empty search box -> browse matching companies.
      const browseAll = companies
        .slice()
        .sort(CompanySearch.compareRows)
        .map((company) => ({ company, match: null }));
      currentMatches = filterCompanies(browseAll, stateVal, statusVal);
      renderFilteredSummaryAndList(null, stateVal, statusVal);
      return;
    }

    // 2. Very short query (1-2 characters) — keep prompt as requested.
    if (trimmed.length < MIN_NAME_QUERY_LEN) {
      currentMatches = [];
      dom.list.replaceChildren();
      dom.paginationWrap.hidden = true;
      dom.summary.textContent = '';
      showMessagePanel(
        'Type at least 3 characters to search',
        'Short 1–2 character inputs match too many companies. Enter a few more letters, or paste at least 4 characters of a company number.',
        {
          actions: hasFilters
            ? [{ label: 'Remove filters', onClick: clearFiltersOnly }]
            : [],
        }
      );
      return;
    }

    // 3. Normal search + filters
    const ranked = CompanySearch.rankCompanies(companies, trimmed);
    currentMatches = filterCompanies(ranked, stateVal, statusVal);
    renderFilteredSummaryAndList(parsed.effective, stateVal, statusVal, ranked.length);
  }

  function renderFilteredSummaryAndList(queryText, stateVal, statusVal, unfilteredCount) {
    const total = currentMatches.length;
    const filterParts = describeActiveFilters(stateVal, statusVal);

    if (total === 0) {
      dom.list.replaceChildren();
      dom.paginationWrap.hidden = true;
      dom.summary.textContent = '0 companies found.';

      const tips = [
        'Check for extra or missing words, or try a shorter part of the name.',
        'Search by a former company name or part of the CIN (for example, 100685).',
      ];
      if (filterParts.length && unfilteredCount > 0) {
        tips.unshift(
          `${unfilteredCount.toLocaleString('en-IN')} ${unfilteredCount === 1 ? 'company matches' : 'companies match'} your search outside the selected filters (${filterParts.join(', ')}).`
        );
      } else if (filterParts.length) {
        tips.push(`Try removing the active filters (${filterParts.join(', ')}).`);
      }

      const actions = [];
      if (filterParts.length) {
        actions.push({
          label: 'Remove filters',
          primary: unfilteredCount > 0,
          onClick: clearFiltersOnly,
        });
      }
      if (queryText) {
        actions.push({
          label: 'Clear search',
          primary: !(filterParts.length && unfilteredCount > 0),
          onClick: clearQueryOnly,
        });
      }

      const heading = queryText
        ? `No companies match “${queryText.length > 40 ? queryText.slice(0, 40) + '…' : queryText}”`
        : 'No companies match those filters';

      showMessagePanel(heading, 'Try one of the following:', { tips, actions });
      return;
    }

    dom.statePanel.hidden = true;
    const shown = Math.min(visibleCount, total);
    const noun = total === 1 ? 'company' : 'companies';
    const baseSummary =
      total > shown
        ? `Showing ${shown.toLocaleString('en-IN')} of ${total.toLocaleString('en-IN')} ${noun}`
        : `${total.toLocaleString('en-IN')} ${noun} found`;
    const filterSuffix = filterParts.length ? ` · ${filterParts.join(' · ')}` : '';
    dom.summary.textContent = baseSummary + filterSuffix;

    renderResultsSlice();
  }

  function clearQueryOnly() {
    dom.input.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
    dom.input.focus();
  }

  function clearFiltersOnly() {
    dom.stateFilter.value = '';
    dom.statusFilter.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
  }

  function clearAll() {
    dom.input.value = '';
    dom.stateFilter.value = '';
    dom.statusFilter.value = '';
    visibleCount = PAGE_SIZE;
    updateView();
    dom.input.focus();
  }

  /* -------------------- Events -------------------- */

  function bindEvents() {
    dom.form.addEventListener('submit', (event) => {
      event.preventDefault();
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.input.addEventListener('input', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.stateFilter.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.statusFilter.addEventListener('change', () => {
      visibleCount = PAGE_SIZE;
      updateView();
    });

    dom.clearQueryBtn.addEventListener('click', clearQueryOnly);
    dom.clearAllBtn.addEventListener('click', clearAll);

    dom.loadMoreBtn.addEventListener('click', () => {
      visibleCount += PAGE_SIZE;
      updateView();
    });

    // Keyboard shortcuts: "/" focuses search, "Escape" clears search when focused.
    document.addEventListener('keydown', (event) => {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
        event.preventDefault();
        dom.input.focus();
      } else if (event.key === 'Escape' && document.activeElement === dom.input && dom.input.value) {
        event.preventDefault();
        clearQueryOnly();
      }
    });
  }

  bindEvents();
  loadCompanies();
})();

```

> **Tool Result:**

```text
Created At: 2026-12-26T19:36:48+05:30
Completed At: 2026-12-26T19:37:39+05:30
OK
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:36:53+05:30
Completed At: 2026-12-26T19:37:39+05:30
Created file.
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:37:12+05:30
Completed At: 2026-12-26T19:37:39+05:30
Created file.
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:37:39+05:30
Completed At: 2026-12-26T19:37:39+05:30
Created file.
```

> **Tool:** `update_steps`

```json
{
  "steps": [
    {
      "status": "done",
      "title": "Check CSV test cases"
    },
    {
      "status": "done",
      "title": "Write search and ranking module"
    },
    {
      "status": "done",
      "title": "Build HTML, CSS, and app logic"
    },
    {
      "status": "in_progress",
      "title": "Test examples and inspect UI"
    }
  ]
}
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "node -e '\nconst fs = require(\"fs\");\nconst CS = require(\"d:/FileSure/search.js\");\n\nconst lines = fs.readFileSync(\"d:/FileSure/companies.csv\", \"utf8\").trim().split(/\\r?\\n/);\nconst headers = lines[0].split(\",\");\nconst rows = lines.slice(1).map((line) => {\n  const vals = line.split(\",\");\n  const obj = {};\n  headers.forEach((h, i) => (obj[h] = (vals[i] || \"\").trim()));\n  return CS.prepareCompany(obj);\n});\nconst nameCounts = CS.buildNameCounts(rows);\n\nfunction show(query, limit = 6) {\n  const res = CS.rankCompanies(rows, query);\n  console.log(\"\\n=== QUERY:\", JSON.stringify(query), `(${res.length} matches) ===`);\n  res.slice(0, limit).forEach(({ company, match }, i) => {\n    const src = match.field === \"cin\" ? \"CIN\" : match.isOldName ? \"OLD\" : \"CUR\";\n    const text = match.field === \"cin\" ? company.company_number : match.isOldName ? company.old_name : company.name;\n    const marked = match.ranges.map((r) => text.slice(r.start, r.end)).join(\", \");\n    console.log(`  ${i+1}. [tier=${match.tier} ${src} pen=${match.penalty}] ${company.name} (${company.status}, ${company.state}) share=${nameCounts.get(company.normName)} | match=${marked}`);\n  });\n}\n\n// 1. Spacing typos\nshow(\"blue peak\");\nshow(\"lotus field\");\nshow(\"blue peak infra\");\nshow(\"bluepeakinfra\");\n\n// 2. Transposition = 1 edit\nconsole.log(\"\\n=== DL CHECK ===\");\nconsole.log(\"damerauLevenshtein(udyaan, udayan, 2) =\", CS.damerauLevenshtein(\"udyaan\", \"udayan\", 2));\nconsole.log(\"damerauLevenshtein(udyaan, udayan, 1) =\", CS.damerauLevenshtein(\"udyaan\", \"udayan\", 1));\nshow(\"udyaan\");\n\n// 3. Half-typed last word + earlier typo\nshow(\"kaveria tradi\");\nshow(\"kaveria trad\");\nshow(\"kaveria tra\");\nshow(\"blupea infra\");\n\n// 4. Ignore trailing Private Limited / Limited for exact & prefix\nshow(\"Bluepeak Infra\");\nshow(\"Bluepeak Infra Private Limited\");\nshow(\"Bluepeak Infra Limited\");\nshow(\"Udayan Healthcare\");\nshow(\"Udayan Healthcare Limited\");\nshow(\"Indrayani Packaging (India)\");\nshow(\"Indrayani Packaging India Pvt Ltd\");\n\n// 5. CIN exact, partial, and 1 wrong char\nshow(\"U16488TG1997PTC100685\");      // exact\nshow(\"U16488TG\");                    // partial prefix\nshow(\"100685\");                      // partial suffix\nshow(\"TG1997\");                      // partial middle\nshow(\"U16488TG1997PTC100686\");       // 1 wrong char (last digit)\nshow(\"U16488GT1997PTC100685\");       // 1 transposition (TG -> GT)\nshow(\"U16488TG1997PTC10068\");        // 1 missing char (len 20)\nshow(\"100686\");                      // partial CIN with 1 wrong char!\nshow(\"U16488TG199\");                 // partial CIN\nshow(\"1997PTC\");                     // partial CIN\nshow(\"U16488TG1997PTC100685 \");      // trailing space\n\n// 6. Duplicate name counts across all 600 rows incl (India)/India\nconsole.log(\"\\n=== SHARE COUNTS FOR (INDIA)/INDIA ===\");\nrows.filter((r) => r.name.includes(\"Indrayani Packaging\")).forEach((r) => {\n  console.log(`  ${r.company_number} | ${r.name} | ${r.state} | norm=\"${r.normName}\" | share=${nameCounts.get(r.normName)}`);\n});\n'",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Run search module tests against CSV"
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:37:43+05:30
Completed At: 2026-12-26T19:37:47+05:30
OK
```

> **Tool Result (exit 1):**

```text
Created At: 2026-12-26T19:37:47+05:30
Completed At: 2026-12-26T19:37:49+05:30
Command exited with code 1.

Command output:
[eval]:3
const CS = require(d:/FileSure/search.js);
                   ^

SyntaxError: missing ) after argument list
    at makeContextifyScript (node:internal/vm:185:14)
    at compileScript (node:internal/process/execution:386:10)
    at node:internal/process/execution:450:25
    at [eval]-wrapper:6:24
    at runScriptInContext (node:internal/process/execution:447:60)
    at evalFunction (node:internal/process/execution:87:30)
    at evalScript (node:internal/process/execution:99:3)
    at node:internal/main/eval_string:74:3

Node.js v22.17.0
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nconst fs = require(\"fs\");\nconst CS = require(\"d:/FileSure/search.js\");\n\nconst lines = fs.readFileSync(\"d:/FileSure/companies.csv\", \"utf8\").trim().split(/\\r?\\n/);\nconst headers = lines[0].split(\",\");\nconst rows = lines.slice(1).map((line) => {\n  const vals = line.split(\",\");\n  const obj = {};\n  headers.forEach((h, i) => (obj[h] = (vals[i] || \"\").trim()));\n  return CS.prepareCompany(obj);\n});\nconst nameCounts = CS.buildNameCounts(rows);\n\nfunction show(query, limit = 6) {\n  const res = CS.rankCompanies(rows, query);\n  console.log(\"\\n=== QUERY:\", JSON.stringify(query), `(${res.length} matches) ===`);\n  res.slice(0, limit).forEach(({ company, match }, i) => {\n    const src = match.field === \"cin\" ? \"CIN\" : match.isOldName ? \"OLD\" : \"CUR\";\n    const text = match.field === \"cin\" ? company.company_number : match.isOldName ? company.old_name : company.name;\n    const marked = match.ranges.map((r) => text.slice(r.start, r.end)).join(\", \");\n    console.log(`  ${i+1}. [tier=${match.tier} ${src} pen=${match.penalty}] ${company.name} (${company.status}, ${company.state}) share=${nameCounts.get(company.normName)} | match=${marked}`);\n  });\n}\n\n// 1. Spacing typos\nshow(\"blue peak\");\nshow(\"lotus field\");\nshow(\"blue peak infra\");\nshow(\"bluepeakinfra\");\n\n// 2. Transposition = 1 edit\nconsole.log(\"\\n=== DL CHECK ===\");\nconsole.log(\"damerauLevenshtein(udyaan, udayan, 2) =\", CS.damerauLevenshtein(\"udyaan\", \"udayan\", 2));\nconsole.log(\"damerauLevenshtein(udyaan, udayan, 1) =\", CS.damerauLevenshtein(\"udyaan\", \"udayan\", 1));\nshow(\"udyaan\");\n\n// 3. Half-typed last word + earlier typo\nshow(\"kaveria tradi\");\nshow(\"kaveria trad\");\nshow(\"kaveria tra\");\nshow(\"blupea infra\");\n\n// 4. Ignore trailing Private Limited / Limited for exact & prefix\nshow(\"Bluepeak Infra\");\nshow(\"Bluepeak Infra Private Limited\");\nshow(\"Bluepeak Infra Limited\");\nshow(\"Udayan Healthcare\");\nshow(\"Udayan Healthcare Limited\");\nshow(\"Indrayani Packaging (India)\");\nshow(\"Indrayani Packaging India Pvt Ltd\");\n\n// 5. CIN exact, partial, and 1 wrong char\nshow(\"U16488TG1997PTC100685\");      // exact\nshow(\"U16488TG\");                    // partial prefix\nshow(\"100685\");                      // partial suffix\nshow(\"TG1997\");                      // partial middle\nshow(\"U16488TG1997PTC100686\");       // 1 wrong char (last digit)\nshow(\"U16488GT1997PTC100685\");       // 1 transposition (TG -> GT)\nshow(\"U16488TG1997PTC10068\");        // 1 missing char (len 20)\nshow(\"100686\");                      // partial CIN with 1 wrong char!\nshow(\"1997PTC\");                     // partial CIN\n\n// 6. Duplicate name counts across all 600 rows incl (India)/India\nconsole.log(\"\\n=== SHARE COUNTS FOR (INDIA)/INDIA ===\");\nrows.filter((r) => r.name.includes(\"Indrayani Packaging\")).forEach((r) => {\n  console.log(`  ${r.company_number} | ${r.name} | ${r.state} | norm=\"${r.normName}\" | share=${nameCounts.get(r.normName)}`);\n});\n'@ | node -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Run search tests against companies CSV"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:37:59+05:30
Completed At: 2026-12-26T19:38:00+05:30
The tool's output was truncated due to being too long. You can find the full output in a file at file:///C:/Users/yaswanth/.gemini/antigravity/brain/3bac4e9d-1817-47e4-a328-d2c04ce146b6/.system_generated/steps/29/output.txt.

Here is a preview with the middle of the output truncated:
Command exited with code 0.

Command output:

=== QUERY: "blue peak" (25 matches) ===
  1. [tier=6 CUR pen=0.25] Bluepeak Healthcare Private Limited (Active, Telangana) share=1 | match=Bluepeak
  2. [tier=6 CUR pen=0.25] Bluepeak Electricals Private Limited (Active, Delhi) share=2 | match=Bluepeak
  3. [tier=6 CUR pen=0.25] Bluepeak Textiles Private Limited (Active, Rajasthan) share=1 | match=Bluepeak
  4. [tier=6 CUR pen=0.25] Bluepeak Steels Private Limited (Active, Kerala) share=1 | match=Bluepeak
  5. [tier=6 CUR pen=0.25] Bluepeak Textiles India Private Limited (Active, West Bengal) share=1 | match=Bluepeak
  6. [tier=6 CUR pen=0.25] Bluepeak Software Private Limited (Active, Delhi) share=2 | match=Bluepeak

=== QUERY: "lotus field" (27 matches) ===
  1. [tier=6 CUR pen=0.25] Lotusfield Packaging India Private Limited (Active, Gujarat) share=1 | match=Lotusfield
  2. [tier=6 CUR pen=0.25] Lotusfield Trading Private Limited (Active, West Bengal) share=2 | match=Lotusfield
  3. [tier=6 CUR pen=0.25] Lotusfield Agro Private Limited (Active, Rajasthan) share=2 | match=Lotusfield
  4. [tier=6 CUR pen=0.25] Lotusfield Packaging Private Limited (Active, Karnataka) share=2 | match=Lotusfield
  5. [tier=6 CUR pen=0.25] Lotusfield Chemicals Private Limited (Active, Karnataka) share=2 | match=Lotusfield
  6. [tier=6 CUR pen=0.25] Lotusfield Trading India Limited (Active, Delhi) share=1 | match=Lotusfield

=== QUERY: "blue peak infra" (3 matches) ===
  1. [tier=6 CUR pen=0.25] Bluepeak Infra India Private Limited (Active, Tamil Nadu) share=1 | match=Bluepeak, Infra
  2. [tier=6 CUR pen=0.25] Bluepeak Infra India Limited (Active, Rajasthan) share=1 | match=Bluepeak, Infra
  3. [tier=6 CUR pen=0.25] Bluepeak Infra Private Limited (Amalgamated, West Bengal) share=1 | match=Bluepeak, Infra

=== QUERY: "bluepeakinfra" (0 matches) ===

=== DL CHECK ===
damerauLevenshtein(udyaan, udayan, 2) = 1
damerauLevenshtein(udyaan, udayan, 1) = 1

=== QUERY: "udyaan" (34 matches) ===
  1. [tier=6 CUR pen=1] Udayan Electricals India Private Limited (Active, Kerala) share=1 | match=Udayan
  2. [tier=6 CUR pen=1] Udayan Healthcare Private Limited (Active, Kerala) share=2 | match=Udayan
  3. [tier=6 CUR pen=1] Udayan Packaging Private Limited (Active, Rajasthan) share=3 | match=Udayan
  4. [tier=6 CUR pen=1] Udayan Electricals Private Limited (Active, West Bengal) share=2 | match=Udayan
  5. [tier=6 CUR pen=1] Udayan Software Private Limited (Active, Telangana) share=1 | match=Udayan
  6. [tier=6 CUR pen=1] Udayan Steels Limited (Active, Tamil Nadu) share=1 | match=Udayan

=== QUERY: "kaveria tradi" (6 matches) ===
  1. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Karnataka) share=5 | match=Kaveriya, Tradi
  2. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Uttar Pradesh) share=5 | match=Kaveriya, Tradi
  3. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Maharashtra) share=5 | match=Kaveriya, Tradi
  4. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Under Liquidation, Maharashtra) share=5 | match=Kaveriya, Tradi
  5. [tier=6 CUR pen=1.1] Kaveriya Trading India Private Limited (Strike Off, Tamil Nadu) share=1 | match=Kaveriya, Tradi
  6. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Karnataka) share=5 | match=Kaveriya, Tradi

=== QUERY: "kaveria trad" (6 matches) ===
  1. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Karnataka) share=5 | match=Kaveriya, Trad
  2. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Uttar Pradesh) share=5 | match=Kaveriya, Trad
  3. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Maharashtra) share=5 | match=Kaveriya, Trad
  4. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Under Liquidation, Maharashtra) share=5 | match=Kaveriya, Trad
  5. [tier=6 CUR pen=1.1] Kaveriya Trading India Private Limited (Strike Off, Tamil Nadu) share=1 | match=Kaveriya, Trad
  6. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Karnataka) share=5 | match=Kaveriya, Trad

=== QUERY: "kaveria tra" (6 matches) ===
  1. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Karnataka) share=5 | match=Kaveriya, Tra
  2. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Active, Uttar Pradesh) share=5 | match=Kaveriya, Tra
  3. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Maharashtra) share=5 | match=Kaveriya, Tra
  4. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Under Liquidation, Maharashtra) share=5 | match=Kaveriya, Tra
  5. [tier=6 CUR pen=1.1] Kaveriya Trading India Private Limited (Strike Off, Tamil Nadu) share=1 | match=Kaveriya, Tra
  6. [tier=6 CUR pen=1.1] Kaveriya Trading Private Limited (Strike Off, Karnataka) share=5 | match=Kaveriya, Tra

=== QUERY: "blupea infra" (0 matches) ===

=== QUERY: "Bluepeak Infra" (3 matches) ===
  1. [tier=3 CUR pen=0.1] Bluepeak Infra Pri
<truncated 435 of 10325 bytes from the middle of the output>
hare=1 | match=Bluepeak, Infra
  2. [tier=4 CUR pen=0] Bluepeak Infra India Private Limited (Active, Tamil Nadu) share=1 | match=Bluepeak, Infra
  3. [tier=4 CUR pen=0] Bluepeak Infra India Limited (Active, Rajasthan) share=1 | match=Bluepeak, Infra

=== QUERY: "Bluepeak Infra Limited" (3 matches) ===
  1. [tier=3 CUR pen=0.1] Bluepeak Infra Private Limited (Amalgamated, West Bengal) share=1 | match=Bluepeak, Infra
  2. [tier=4 CUR pen=0] Bluepeak Infra India Private Limited (Active, Tamil Nadu) share=1 | match=Bluepeak, Infra
  3. [tier=4 CUR pen=0] Bluepeak Infra India Limited (Active, Rajasthan) share=1 | match=Bluepeak, Infra

=== QUERY: "Udayan Healthcare" (5 matches) ===
  1. [tier=3 CUR pen=0.1] Udayan Healthcare Private Limited (Active, Kerala) share=2 | match=Udayan, Healthcare
  2. [tier=3 CUR pen=0.1] Udayan Healthcare Limited (Active, Delhi) share=2 | match=Udayan, Healthcare
  3. [tier=3 CUR pen=0.1] Udayan Healthcare Limited (Active, Uttar Pradesh) share=2 | match=Udayan, Healthcare
  4. [tier=3 CUR pen=0.1] Udayan Healthcare Private Limited (Amalgamated, Telangana) share=2 | match=Udayan, Healthcare
  5. [tier=3 OLD pen=0.1] Vasundhra Packaging Limited (Under Liquidation, Maharashtra) share=1 | match=Udayan, Healthcare

=== QUERY: "Udayan Healthcare Limited" (5 matches) ===
  1. [tier=3 CUR pen=0] Udayan Healthcare Limited (Active, Delhi) share=2 | match=Udayan, Healthcare
  2. [tier=3 CUR pen=0] Udayan Healthcare Limited (Active, Uttar Pradesh) share=2 | match=Udayan, Healthcare
  3. [tier=3 CUR pen=0.1] Udayan Healthcare Private Limited (Active, Kerala) share=2 | match=Udayan, Healthcare
  4. [tier=3 CUR pen=0.1] Udayan Healthcare Private Limited (Amalgamated, Telangana) share=2 | match=Udayan, Healthcare
  5. [tier=3 OLD pen=0] Vasundhra Packaging Limited (Under Liquidation, Maharashtra) share=1 | match=Udayan, Healthcare

=== QUERY: "Indrayani Packaging (India)" (2 matches) ===
  1. [tier=3 CUR pen=0.1] Indrayani Packaging India Private Limited (Active, Tamil Nadu) share=2 | match=Indrayani, Packaging, India
  2. [tier=3 CUR pen=0.1] Indrayani Packaging (India) Private Limited (Active, Delhi) share=2 | match=Indrayani, Packaging, India

=== QUERY: "Indrayani Packaging India Pvt Ltd" (2 matches) ===
  1. [tier=3 CUR pen=0] Indrayani Packaging India Private Limited (Active, Tamil Nadu) share=2 | match=Indrayani, Packaging, India
  2. [tier=3 CUR pen=0] Indrayani Packaging (India) Private Limited (Active, Delhi) share=2 | match=Indrayani, Packaging, India

=== QUERY: "U16488TG1997PTC100685" (1 matches) ===
  1. [tier=0 CIN pen=0] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=U16488TG1997PTC100685

=== QUERY: "U16488TG" (1 matches) ===
  1. [tier=1 CIN pen=0] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=U16488TG

=== QUERY: "100685" (1 matches) ===
  1. [tier=1 CIN pen=0.5] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=100685

=== QUERY: "TG1997" (4 matches) ===
  1. [tier=1 CIN pen=0.5] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=TG1997
  2. [tier=1 CIN pen=0.5] Girnar Trading India Limited (Active, Telangana) share=1 | match=TG1997
  3. [tier=1 CIN pen=0.5] Udayan Textiles India Private Limited (Active, Telangana) share=2 | match=TG1997
  4. [tier=1 CIN pen=0.5] Parvatiya Packaging Private Limited (Under Liquidation, Telangana) share=2 | match=TG1997

=== QUERY: "U16488TG1997PTC100686" (1 matches) ===
  1. [tier=2 CIN pen=1] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=U16488TG1997PTC100685

=== QUERY: "U16488GT1997PTC100685" (1 matches) ===
  1. [tier=2 CIN pen=1] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=U16488TG1997PTC100685

=== QUERY: "U16488TG1997PTC10068" (1 matches) ===
  1. [tier=1 CIN pen=0] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=U16488TG1997PTC10068

=== QUERY: "100686" (0 matches) ===

=== QUERY: "1997PTC" (21 matches) ===
  1. [tier=1 CIN pen=0.5] Girnar Chemicals India Private Limited (Active, Karnataka) share=1 | match=1997PTC
  2. [tier=1 CIN pen=0.5] Manthan Infra Private Limited (Active, Tamil Nadu) share=2 | match=1997PTC
  3. [tier=1 CIN pen=0.5] Manthan Logistics Private Limited (Active, Telangana) share=5 | match=1997PTC
  4. [tier=1 CIN pen=0.5] Yashodeep Packaging Private Limited (Active, Gujarat) share=2 | match=1997PTC
  5. [tier=1 CIN pen=0.5] Manthan Chemicals Private Limited (Active, Delhi) share=2 | match=1997PTC
  6. [tier=1 CIN pen=0.5] Yashodeep Agro Private Limited (Active, Rajasthan) share=4 | match=1997PTC

=== SHARE COUNTS FOR (INDIA)/INDIA ===
  U89691DL2001PTC106302 | Indrayani Packaging (India) Private Limited | Delhi | norm="indrayani packaging india private limited" | share=2
  U80723TN2002PTC165623 | Indrayani Packaging India Private Limited | Tamil Nadu | norm="indrayani packaging india private limited" | share=2
```

> **[thinking]**
> Initial execution reveals successful fuzzy text matching across compound phrases and partial terms. Expanding validation to target edge cases and verify rendered layout consistency against those match counts.
>
> Edge cases involving missing spaces in compound terms fail because the parsing logic merges separated words rather than splitting continuous strings. Attempting to reverse-split unspaced queries could recover those misses, though balancing that against performance overhead requires careful validation.

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nconst fs = require(\"fs\");\nconst CS = require(\"d:/FileSure/search.js\");\n\nconst lines = fs.readFileSync(\"d:/FileSure/companies.csv\", \"utf8\").trim().split(/\\r?\\n/);\nconst headers = lines[0].split(\",\");\nconst rows = lines.slice(1).map((line) => {\n  const vals = line.split(\",\");\n  const obj = {};\n  headers.forEach((h, i) => (obj[h] = (vals[i] || \"\").trim()));\n  return CS.prepareCompany(obj);\n});\n\nfunction check(q, max = 3) {\n  const res = CS.rankCompanies(rows, q);\n  console.log(`\\nQ=${JSON.stringify(q)} -> ${res.length} matches`);\n  res.slice(0, max).forEach(({ company, match }, i) => {\n    const src = match.field === \"cin\" ? \"CIN\" : match.isOldName ? \"OLD\" : \"CUR\";\n    console.log(`  ${i+1}. [tier=${match.tier} ${src} pen=${match.penalty}] ${company.name} | old=\"${company.old_name}\"`);\n  });\n  if (res.length > max) {\n    const last = res[res.length - 1];\n    const src = last.match.field === \"cin\" ? \"CIN\" : last.match.isOldName ? \"OLD\" : \"CUR\";\n    console.log(`  ... last: [tier=${last.match.tier} ${src} pen=${last.match.penalty}] ${last.company.name} | old=\"${last.company.old_name}\"`);\n  }\n}\n\ncheck(\"bluepeak\");\ncheck(\"blue p\");\ncheck(\"blue pek\");\ncheck(\"udyaan healt\");\ncheck(\"U16488TG1997PTC1006851\");\ncheck(\"U16488T\");\ncheck(\"100685\");\ncheck(\"Bluepeak Chemicals\");\ncheck(\"Harbourly Electricals\");\ncheck(\"bluepeak privte ltd\");\ncheck(\"manthan log\");\ncheck(\"<script>alert(1)</script>\");\ncheck(\"a\".repeat(200));\ncheck(\"   \");\ncheck(\"indrayani packag\");\nconsole.log(\"\\nDL(blupea, bluepeak, 3) =\", CS.damerauLevenshtein(\"blupea\", \"bluepeak\", 3));\nconsole.log(\"DL(kaveria, kaveriya, 2) =\", CS.damerauLevenshtein(\"kaveria\", \"kaveriya\", 2));\nconsole.log(\"DL(udyaan, udayan, 1) =\", CS.damerauLevenshtein(\"udyaan\", \"udayan\", 1));\nconsole.log(\"parseQuery 200 chars:\", (() => { const p = CS.parseQuery(\"a\".repeat(200)); return { truncated: p.truncated, len: p.effective.length }; })());\n// Check if \"udyaan\" triggers any false positives (non-Udayan companies)\nconst udyaanRes = CS.rankCompanies(rows, \"udyaan\");\nconst nonUdayan = udyaanRes.filter(({ company }) => !company.name.toLowerCase().includes(\"udayan\") && !company.old_name.toLowerCase().includes(\"udayan\"));\nconsole.log(\"False positives for 'udyaan':\", nonUdayan.length, nonUdayan.map((x) => x.company.name));\n// Check if \"blue peak\" triggers any false positives\nconst bpRes = CS.rankCompanies(rows, \"blue peak\");\nconst nonBp = bpRes.filter(({ company }) => !company.name.toLowerCase().includes(\"bluepeak\") && !company.old_name.toLowerCase().includes(\"bluepeak\"));\nconsole.log(\"False positives for 'blue peak':\", nonBp.length);\n// Check if \"lotus field\" triggers any false positives\nconst lfRes = CS.rankCompanies(rows, \"lotus field\");\nconst nonLf = lfRes.filter(({ company }) => !company.name.toLowerCase().includes(\"lotusfield\") && !company.old_name.toLowerCase().includes(\"lotusfield\"));\nconsole.log(\"False positives for 'lotus field':\", nonLf.length);\n// Check \"bluepeak\" ranking: are all 24 CUR ranked before the 1 OLD?\nconst bpFull = CS.rankCompanies(rows, \"bluepeak\");\nconst firstOldIdx = bpFull.findIndex((x) => x.match.isOldName);\nconsole.log(\"bluepeak total:\", bpFull.length, \"first old-name index:\", firstOldIdx);\n// Check \"Harbourly Electricals\" old name vs current name ranking\nconst heRes = CS.rankCompanies(rows, \"Harbourly Electricals\");\nconsole.log(\"Harbourly Electricals sources:\", heRes.map((x) => (x.match.isOldName ? \"OLD\" : \"CUR\") + \":\" + x.match.tier + \":\" + x.company.name));\n// Check \"Indrayani Packaging (India)\" duplicate warning vs \"Bluepeak\"\nconst allIndrayani = rows.filter((r) => r.normName === CS.normalizeText(\"Indrayani Packaging (India) Private Limited\"));\nconsole.log(\"Indrayani Packaging (India) group count:\", allIndrayani.length);\n// Check ALL 7 (India)/India variant groups\nconst nameCounts = CS.buildNameCounts(rows);\nconst byNorm = new Map();\nfor (const r of rows) {\n  if (!byNorm.has(r.normName)) byNorm.set(r.normName, new Set());\n  byNorm.get(r.normName).add(r.name);\n}\nconst variants = [...byNorm.entries()].filter(([, s]) => s.size > 1);\nconsole.log(\"Total (India)/India variant groups:\", variants.length);\nvariants.forEach(([norm, set]) => console.log(`  count=${nameCounts.get(norm)} | ${[...set].join(\"  ==  \")}`));\n'@ | node -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Run edge-case search tests"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:38:24+05:30
Completed At: 2026-12-26T19:38:25+05:30
Command exited with code 0.

Command output:

Q="bluepeak" -> 25 matches
  1. [tier=4 CUR pen=0] Bluepeak Healthcare Private Limited | old="Everline Steels Private Limited"
  2. [tier=4 CUR pen=0] Bluepeak Electricals Private Limited | old=""
  3. [tier=4 CUR pen=0] Bluepeak Textiles Private Limited | old="Udayan Textiles Private Limited"
  ... last: [tier=4 OLD pen=0] Nilgirica Steels India Private Limited | old="Bluepeak Chemicals Pvt Ltd"

Q="blue p" -> 25 matches
  1. [tier=6 CUR pen=0.25] Bluepeak Healthcare Private Limited | old="Everline Steels Private Limited"
  2. [tier=6 CUR pen=0.25] Bluepeak Electricals Private Limited | old=""
  3. [tier=6 CUR pen=0.25] Bluepeak Textiles Private Limited | old="Udayan Textiles Private Limited"
  ... last: [tier=6 OLD pen=0.25] Nilgirica Steels India Private Limited | old="Bluepeak Chemicals Pvt Ltd"

Q="blue pek" -> 25 matches
  1. [tier=6 CUR pen=1.25] Bluepeak Healthcare Private Limited | old="Everline Steels Private Limited"
  2. [tier=6 CUR pen=1.25] Bluepeak Electricals Private Limited | old=""
  3. [tier=6 CUR pen=1.25] Bluepeak Textiles Private Limited | old="Udayan Textiles Private Limited"
  ... last: [tier=6 OLD pen=1.25] Nilgirica Steels India Private Limited | old="Bluepeak Chemicals Pvt Ltd"

Q="udyaan healt" -> 5 matches
  1. [tier=6 CUR pen=1.1] Udayan Healthcare Private Limited | old=""
  2. [tier=6 CUR pen=1.1] Udayan Healthcare Limited | old=""
  3. [tier=6 CUR pen=1.1] Udayan Healthcare Limited | old=""
  ... last: [tier=6 OLD pen=1.1] Vasundhra Packaging Limited | old="Udayan Healthcare Limited"

Q="U16488TG1997PTC1006851" -> 1 matches
  1. [tier=2 CIN pen=1] Manthan Logistics Private Limited | old="Harbourly Electricals Private Limited"

Q="U16488T" -> 1 matches
  1. [tier=1 CIN pen=0] Manthan Logistics Private Limited | old="Harbourly Electricals Private Limited"

Q="100685" -> 1 matches
  1. [tier=1 CIN pen=0.5] Manthan Logistics Private Limited | old="Harbourly Electricals Private Limited"

Q="Bluepeak Chemicals" -> 2 matches
  1. [tier=3 CUR pen=0.1] Bluepeak Chemicals Private Limited | old=""
  2. [tier=3 OLD pen=0.1] Nilgirica Steels India Private Limited | old="Bluepeak Chemicals Pvt Ltd"

Q="Harbourly Electricals" -> 7 matches
  1. [tier=3 CUR pen=0.1] Harbourly Electricals Private Limited | old=""
  2. [tier=3 CUR pen=0.1] Harbourly Electricals Limited | old=""
  3. [tier=3 OLD pen=0.1] Vasundhra Healthcare Private Limited | old="Harbourly Electricals Pvt Ltd"
  ... last: [tier=4 CUR pen=0] Harbourly Electricals India Limited | old=""

Q="bluepeak privte ltd" -> 23 matches
  1. [tier=6 CUR pen=1] Bluepeak Healthcare Private Limited | old="Everline Steels Private Limited"
  2. [tier=6 CUR pen=1] Bluepeak Electricals Private Limited | old=""
  3. [tier=6 CUR pen=1] Bluepeak Textiles Private Limited | old="Udayan Textiles Private Limited"
  ... last: [tier=6 OLD pen=1] Nilgirica Steels India Private Limited | old="Bluepeak Chemicals Pvt Ltd"

Q="manthan log" -> 7 matches
  1. [tier=4 CUR pen=0.1] Manthan Logistics Private Limited | old=""
  2. [tier=4 CUR pen=0.1] Manthan Logistics Private Limited | old="Harbourly Trading Pvt Ltd"
  3. [tier=4 CUR pen=0.1] Manthan Logistics Private Limited | old="Harbourly Electricals Private Limited"
  ... last: [tier=4 CUR pen=0.1] Manthan Logistics India Private Limited | old=""

Q="<script>alert(1)</script>" -> 0 matches

Q="aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" -> 0 matches

Q="   " -> 0 matches

Q="indrayani packag" -> 2 matches
  1. [tier=4 CUR pen=0.1] Indrayani Packaging India Private Limited | old=""
  2. [tier=4 CUR pen=0.1] Indrayani Packaging (India) Private Limited | old=""

DL(blupea, bluepeak, 3) = 2
DL(kaveria, kaveriya, 2) = 1
DL(udyaan, udayan, 1) = 1
parseQuery 200 chars: { truncated: true, len: 120 }
False positives for 'udyaan': 0 []
False positives for 'blue peak': 0
False positives for 'lotus field': 0
bluepeak total: 25 first old-name index: 24
Harbourly Electricals sources: [
  'CUR:3:Harbourly Electricals Private Limited',
  'CUR:3:Harbourly Electricals Limited',
  'OLD:3:Vasundhra Healthcare Private Limited',
  'OLD:3:Manthan Logistics Private Limited',
  'OLD:3:Yashodeep Foods Limited',
  'CUR:4:Harbourly Electricals India Private Limited',
  'CUR:4:Harbourly Electricals India Limited'
]
Indrayani Packaging (India) group count: 2
Total (India)/India variant groups: 7
  count=2 | Indrayani Packaging (India) Private Limited  ==  Indrayani Packaging India Private Limited
  count=2 | Jaldhara Infra (India) Private Limited  ==  Jaldhara Infra India Private Limited
  count=2 | Aarohan Infra India Private Limited  ==  Aarohan Infra (India) Private Limited
  count=2 | Orchidale Steels India Private Limited  ==  Orchidale Steels (India) Private Limited
  count=2 | Everline Textiles India Private Limited  ==  Everline Textiles (India) Private Limited
  count=3 | Yashodeep Healthcare India Private Limited  ==  Yashodeep Healthcare (India) Private Limited
  count=2 | Udayan Agro (India) Limited  ==  Udayan Agro India Limited
```

> **[thinking]**
> Edge-case analysis reveals unexpected name matches between old and current entities, specifically pairing "Harbourly Electricals" variants against completely different historical company names. Direct string matching fails here due to shifting suffixes and partial overlaps. Cross-referencing structural identifiers rather than text strings will prevent these false positive matches.
>
> Evaluating tier sorting rules shows current-name prefix matches align with expected priority structures. Testing edge cases like run-together words and partial identifiers reveals strict length and distance boundaries that drop mismatched queries to zero results.

> **Tool:** `run_command`

```json
{
  "CommandLine": "node --check d:\\FileSure\\search.js; node --check d:\\FileSure\\app.js; @'\nimport re\nhtml = open('d:/FileSure/index.html', encoding='utf-8').read()\njs = open('d:/FileSure/app.js', encoding='utf-8').read()\nhtml_ids = set(re.findall(r'id=\"([^\"]+)\"', html))\njs_ids = set(re.findall(r\"getElementById\\('([^']+)'\\)\", js))\nmissing = js_ids - html_ids\nprint('Missing HTML IDs referenced by app.js:', missing)\nprint('JS syntax checks exited cleanly.')\n'@ | python -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Check JS syntax and HTML IDs"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:38:32+05:30
Completed At: 2026-12-26T19:38:34+05:30
Command exited with code 0.

Command output:
Missing HTML IDs referenced by app.js: set()
JS syntax checks exited cleanly.
```

> **Tool:** `run_command`

```json
{
  "CommandLine": "@'\nconst fs = require(\"fs\");\n// Quick standalone check of our formatting & CSV parsing expectations against companies.csv\nfunction formatCompactDecimal(v) { return v.toFixed(2).replace(/\\.?0+$/, \"\"); }\nfunction formatCapital(raw) {\n  const n = Number(raw);\n  if (n >= 1e7) return `₹${formatCompactDecimal(n / 1e7)} Cr`;\n  if (n >= 1e5) return `₹${formatCompactDecimal(n / 1e5)} L`;\n  return `₹${n.toLocaleString(\"en-IN\")}`;\n}\nconst samples = [200000, 600000, 1500000, 1550000, 10000000, 15000000, 40000000, 42900000, 49900000];\nfor (const s of samples) console.log(s, \"->\", formatCapital(s));\n\n// Verify index.html references existing local files\nconst html = fs.readFileSync(\"d:/FileSure/index.html\", \"utf8\");\nfor (const file of [\"styles.css\", \"search.js\", \"app.js\"]) {\n  console.log(file, \"referenced:\", html.includes(file), \"exists:\", fs.existsSync(\"d:/FileSure/\" + file));\n}\nconsole.log(\"companies.csv exists:\", fs.existsSync(\"d:/FileSure/companies.csv\"));\n'@ | node -",
  "WaitMsBeforeAsync": 5000,
  "toolSummary": "Verify formatting and file references"
}
```

> **Tool Result (exit 0):**

```text
Created At: 2026-12-26T19:38:38+05:30
Completed At: 2026-12-26T19:38:39+05:30
Command exited with code 0.

Command output:
200000 -> ₹2 L
600000 -> ₹6 L
1500000 -> ₹15 L
1550000 -> ₹15.5 L
10000000 -> ₹1 Cr
15000000 -> ₹1.5 Cr
40000000 -> ₹4 Cr
42900000 -> ₹4.29 Cr
49900000 -> ₹4.99 Cr
styles.css referenced: true exists: true
search.js referenced: true exists: true
app.js referenced: true exists: true
companies.csv exists: true
```

> **Tool:** `update_steps`

```json
{
  "steps": [
    {
      "status": "done",
      "title": "Check CSV test cases"
    },
    {
      "status": "done",
      "title": "Write search and ranking module"
    },
    {
      "status": "done",
      "title": "Build HTML, CSS, and app logic"
    },
    {
      "status": "done",
      "title": "Test examples and inspect UI"
    }
  ]
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:38:43+05:30
Completed At: 2026-12-26T19:38:43+05:30
OK
```

I've built the app with all 6 requested changes and no frameworks, libraries, or build steps:

- [index.html](file:///d:/FileSure/index.html) — semantic layout, search form, State/Status filters, clear-all button, and empty/short/no-match/long-input/error states.
- [styles.css](file:///d:/FileSure/styles.css) — calm mobile-first ledger styling, system font stack, `tabular-nums`, visible focus rings, and icon + text + tint status pills (never colour alone).
- [search.js](file:///d:/FileSure/search.js) — standalone, commented matching & ranking module (`normalizeText`, `stripLegalSuffix`, `damerauLevenshtein`, `matchWords`, `scoreCin`, `buildNameCounts`, `rankCompanies`).
- [app.js](file:///d:/FileSure/app.js) — CSV loading/parsing, full-dataset duplicate counting, Indian lakh/crore formatting (trailing `.00` and decimal `0` trimmed, e.g. `₹6 L`, `₹1.5 Cr`, `₹4.29 Cr`), `DD Mon YYYY` dates, pagination (25 per page), copy-CIN button, keyboard shortcuts (`/` to focus, `Esc` to clear), and safe DOM rendering (`<mark>` via `createTextNode`, no `innerHTML` on data).

---

### Test results (honest breakdown)

Ran Node.js tests directly against [search.js](file:///d:/FileSure/search.js) and [companies.csv](file:///d:/FileSure/companies.csv), plus `node --check` syntax checks and HTML ID matching:

#### Passed
| # | Test | Result |
| --- | --- | --- |
| 1 | `"blue peak"` | 25 matches (24 current + 1 old), 0 false positives, `Bluepeak` highlighted. |
| 1 | `"lotus field"` | 27 matches (22 current + 5 old), 0 false positives, `Lotusfield` highlighted. |
| 1 | `"blue peak infra"` | 3 matches (`Bluepeak`, `Infra` highlighted). |
| 2 | `"udyaan"` | `damerauLevenshtein("udyaan", "udayan", 1)` = **1**; 34 matches (27 current + 7 old), 0 false positives. |
| 3 | `"kaveria tradi"` (also `"kaveria trad"`, `"kaveria tra"`) | All 6 `Kaveriya Trading` companies, `Active` first, highlighting `Kaveriya, Tradi`. |
| 3 | `"udyaan healt"` | 5 matches (4 current `Udayan Healthcare` above 1 old-name match). |
| 4 | `"Bluepeak Infra"`, `"Bluepeak Infra Private Limited"`, `"Bluepeak Infra Limited"` | All rank exact core match at tier 3; exact full suffix gets slightly better tie-break (`0` vs `0.1`). |
| 4 | `"Indrayani Packaging (India)"` & `"Indrayani Packaging India Pvt Ltd"` | Both match both `(India)` and `India` variants at tier 3. |
| 5 | `"U16488TG1997PTC100685"` | Tier 0 (exact CIN). |
| 5 | `"U16488TG"`, `"100685"`, `"TG1997"`, `"1997PTC"`, `"U16488TG1997PTC10068"` | Tier 1 (partial CIN, prefix ahead of substring). |
| 5 | `"U16488TG1997PTC100686"` (1 wrong digit), `"U16488GT1997PTC100685"` (swapped pair), `"U16488TG1997PTC1006851"` (1 extra digit) | Tier 2 (1-edit CIN, ranked below exact and partial CIN). |
| 6 | Duplicate counts across all 600 rows incl. `(India)` / `India` | Computed once via `buildNameCounts` before any filtering. All 7 `(India)`/`India` groups share the same normalized count (e.g. both *Indrayani Packaging* rows show `share=2`; *Yashodeep Healthcare* group shows `share=3`). |
| — | Current vs old-name ordering | For `"bluepeak"`, all 24 current matches rank ahead of the 1 old-name match (index 24). For `"Bluepeak Chemicals"`, current ranks above old. |
| — | Long input (200 chars), whitespace, `<script>alert(1)</script>` | Truncated cleanly at 120 chars; 0 matches; no HTML injection. |

#### Failed / known limits
1. **`"bluepeakinfra"` → 0 matches** — spacing tolerance joins two adjacent query words into one (`"blue peak"` → `"bluepeak"`), but does **not** split one run-together word into two (`"bluepeakinfra"` → `"bluepeak infra"`).
2. **`"100686"` → 0 matches** — 1-character typo tolerance for CINs only runs on near-full-length CINs (20–22 characters). Short partial CINs require an exact substring match.
3. **`"blupea infra"` → 0 matches** — `"blupea"` is 6 characters, so the edit budget is `1`, while its distance to `"bluepeak"` is `2` (two missing letters).
4. **Cross-tier current vs old-name ranking (`"Harbourly Electricals"`)** — because `exact` (tier 3) is ranked above `prefix` (tier 4) before checking current vs old, the 3 old-name *exact* matches rank **above** the 2 current-name *prefix* matches (`Harbourly Electricals India Private Limited` / `Limited`). That matches "same tier: current above old", but if you want *all* current-name matches above *all* old-name matches regardless of tier, `isOldName` just needs to move above `tier` in `compareMatches` (for name tiers).
5. **Visual browser check not run** — I verified JS syntax, HTML IDs, CSV references, and search/ranking logic via Node and Python, but I haven't opened the page in a browser yet.

To preview it locally (since `fetch('companies.csv')` is blocked on `file://`):
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser. If you'd like me to tighten any of those 4 edge cases (especially #2 partial CIN typo or #4 cross-tier old-name order), let me know!

---

## User (12/26/2026, 7:55:25 PM):

PS D:\FileSure> python -m http.server 8000
Serving HTTP on :: port 8000 (http://[::]:8000/) ...

---

## Antigravity (12/26/2026, 7:55:25 PM):

> **[thinking]**
> HTTP server active on port 8000 via IPv6 dual-stack. Browser access viable through localhost, loopback, or IPv6 address. Verifying visual state requires inspection.

> **Tool:** `invoke_subagent`

```json
{
  "Prompt": "Open http://localhost:8000 in the browser and visually verify the Company Register web app thoroughly.\n\nCheck:\n1. Initial empty state: page loads cleanly with no console errors, shows dataset subtitle (600 sample Indian companies), calm trustworthy layout, readable typography, example chips.\n2. Click or type \"blue peak\": verify 25 matches, \"Bluepeak\" is highlighted in <mark>, status pills show icon + text (not color alone), duplicate-name warning appears where applicable, capital is formatted in lakh/crore with trimmed trailing .00.\n3. Type \"kaveria tradi\": verify 6 matches of Kaveriya Trading, highlighted \"Kaveriya\" and \"Tradi\", shared-name warning \"5 companies share this name\" on the 5 Private Limited rows even if you filter State to \"Karnataka\" (should still say 5 companies share this name!). Clear filters.\n4. Type \"Harbourly Electricals\": verify old-name matches show the \"Matched old name\" badge and highlighted \"Formerly:\" line.\n5. Type \"Indrayani Packaging (India)\": verify both Delhi and Tamil Nadu rows appear and both show \"2 companies share this name\". Filter State to Delhi and verify it STILL says \"2 companies share this name\".\n6. Type \"a\" (1 char): verify the polite prompt for at least 3 characters.\n7. Type a 140-character string: verify the long-input warning notice and no-match panel with clear suggestions and buttons.\n8. Type a non-matching query with an active filter: verify suggestions mention removing filters / clearing search.\n9. Click \"Clear all\" and check mobile-width responsiveness (~390px wide) as well as laptop width (~1280px wide).\n10. Report any console errors, visual bugs, layout issues, overflow, contrast problems, or broken interactions honestly. Do NOT modify any files.",
  "Role": "Browser QA Tester",
  "TypeName": "browser"
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:55:34+05:30
Completed At: 2026-12-26T19:55:34+05:30
Created the following subagent:
{
  "conversationId":  "64ffeaad-864b-41e2-8148-8f993171516d",
  "logAbsoluteUri":  "file:///C:/Users/yaswanth/.gemini/antigravity/brain/64ffeaad-864b-41e2-8148-8f993171516d/.system_generated/logs/transcript.jsonl",
  "workspaceUris":  [
    "file:///d%3A/FileSure"
  ]
}
The subagent will send you a message when it has completed its task or requires guidance. There is no need to poll for its response.
```

Your server is up at `http://localhost:8000` (Python serves IPv6 `::` with dual-stack, so `localhost:8000` works in the browser). I'm opening it in the browser now to run a quick visual and interactive check across desktop and mobile widths and all states, and I'll report back with anything I find.

---

## System message (12/26/2026, 7:55:49 PM):

```text
[Message] timestamp=2026-12-26T14:25:49Z sender=64ffeaad-864b-41e2-8148-8f993171516d priority=MESSAGE_PRIORITY_HIGH content=I could not connect to Chrome to visually verify http://localhost:8000.

Error details:
- `Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.`
- `Cause: Could not find DevToolsActivePort for chrome at C:\Users\yaswanth\AppData\Local\Google\Chrome\User Data\DevToolsActivePort (ENOENT)`

Please ask the user to:
1. Ensure Google Chrome is running.
2. Navigate to `chrome://inspect/#remote-debugging` and enable remote debugging (and click "Allow" on the "Allow remote debugging?" dialog when prompted).
3. If it still fails, check the `DevToolsActivePort` file in `C:\Users\yaswanth\AppData\Local\Google\Chrome\User Data\`, confirm the debugging port is open, and verify no duplicate processes are listening on it.

Once remote debugging is enabled, let me know (or re-invoke me) and I will run all 10 verification checks on http://localhost:8000.
```

---

## Antigravity (12/26/2026, 7:55:49 PM):

I couldn't attach to Chrome for the automated visual check because remote debugging isn't enabled (`DevToolsActivePort` wasn't found).

You can go ahead and open **`http://localhost:8000`** directly in your browser to test the app!

If you'd like me to inspect it in the browser as well:
1. Make sure Google Chrome is open.
2. Visit `chrome://inspect/#remote-debugging` and turn on remote debugging (click **Allow** if prompted).
3. Reply here and I'll run through the full desktop and mobile checklist.

(To stop the local server later, press `Ctrl+C` in that PowerShell terminal.)

---

## User (12/26/2026, 8:26:52 PM):

This site can’t be reached
The webpage at http://[::]:8000/ might be temporarily down or it may have moved permanently to a new web address.
ERR_ADDRESS_INVALID

---

## Antigravity (12/26/2026, 8:26:52 PM):

`[::]` means "listen on all network interfaces" — it's not a valid address a browser can connect to, which is why you got `ERR_ADDRESS_INVALID`.

Open this instead:
- **http://localhost:8000** (or **http://127.0.0.1:8000**)

If you want Python to print a clickable URL directly next time, run:
```powershell
python -m http.server 8000 --bind 127.0.0.1
```

---

## Appendix: Browser Subagent Transcript

> Parent Conversation ID: `3bac4e9d-1817-47e4-a328-d2c04ce146b6` | Subagent Conversation ID: `64ffeaad-864b-41e2-8148-8f993171516d`

---

### System message (12/26/2026, 7:55:41 PM):

```text
[Message] timestamp=2026-12-26T14:25:34Z sender=3bac4e9d-1817-47e4-a328-d2c04ce146b6 priority=MESSAGE_PRIORITY_HIGH content=Open http://localhost:8000 in the browser and visually verify the Company Register web app thoroughly.

Check:
1. Initial empty state: page loads cleanly with no console errors, shows dataset subtitle (600 sample Indian companies), calm trustworthy layout, readable typography, example chips.
2. Click or type "blue peak": verify 25 matches, "Bluepeak" is highlighted in <mark>, status pills show icon + text (not color alone), duplicate-name warning appears where applicable, capital is formatted in lakh/crore with trimmed trailing .00.
3. Type "kaveria tradi": verify 6 matches of Kaveriya Trading, highlighted "Kaveriya" and "Tradi", shared-name warning "5 companies share this name" on the 5 Private Limited rows even if you filter State to "Karnataka" (should still say 5 companies share this name!). Clear filters.
4. Type "Harbourly Electricals": verify old-name matches show the "Matched old name" badge and highlighted "Formerly:" line.
5. Type "Indrayani Packaging (India)": verify both Delhi and Tamil Nadu rows appear and both show "2 companies share this name". Filter State to Delhi and verify it STILL says "2 companies share this name".
6. Type "a" (1 char): verify the polite prompt for at least 3 characters.
7. Type a 140-character string: verify the long-input warning notice and no-match panel with clear suggestions and buttons.
8. Type a non-matching query with an active filter: verify suggestions mention removing filters / clearing search.
9. Click "Clear all" and check mobile-width responsiveness (~390px wide) as well as laptop width (~1280px wide).
10. Report any console errors, visual bugs, layout issues, overflow, contrast problems, or broken interactions honestly. Do NOT modify any files.
```

---

### Antigravity (12/26/2026, 7:55:41 PM):

> **Tool:** `mcp_chrome_devtools_list_pages`

```json
{
  "toolSummary": "List open browser pages"
}
```

> **Tool Result (ERROR):**

```text
Created At: 2026-12-26T19:55:44+05:30
Completed At: 2026-12-26T19:55:44+05:30
Encountered error in step execution: Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.
Cause: Could not find DevToolsActivePort for chrome at C:\Users\yaswanth\AppData\Local\Google\Chrome\User Data\DevToolsActivePort
Cause: ENOENT: no such file or directory, open 'C:\Users\yaswanth\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'
```

> **[thinking]**
> Browser automation failure stems from a missing debugging port file in the default profile directory. Target application cannot locate the active DevTools port, implying Chrome launched without remote debugging enabled or collided with a running instance. Testing a profile isolation fix or forced debugging flag configuration.

> **Tool:** `send_message`

```json
{
  "Message": "I could not connect to Chrome to visually verify http://localhost:8000.\n\nError details:\n- `Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.`\n- `Cause: Could not find DevToolsActivePort for chrome at C:\\Users\\yaswanth\\AppData\\Local\\Google\\Chrome\\User Data\\DevToolsActivePort (ENOENT)`\n\nPlease ask the user to:\n1. Ensure Google Chrome is running.\n2. Navigate to `chrome://inspect/#remote-debugging` and enable remote debugging (and click \"Allow\" on the \"Allow remote debugging?\" dialog when prompted).\n3. If it still fails, check the `DevToolsActivePort` file in `C:\\Users\\yaswanth\\AppData\\Local\\Google\\Chrome\\User Data\\`, confirm the debugging port is open, and verify no duplicate processes are listening on it.\n\nOnce remote debugging is enabled, let me know (or re-invoke me) and I will run all 10 verification checks on http://localhost:8000.",
  "Recipient": "3bac4e9d-1817-47e4-a328-d2c04ce146b6"
}
```

> **Tool Result:**

```text
Created At: 2026-12-26T19:55:48+05:30
Completed At: 2026-12-26T19:55:49+05:30
Message sent to "3bac4e9d-1817-47e4-a328-d2c04ce146b6".
```

Could not connect to Chrome (missing `DevToolsActivePort` / remote debugging not enabled). Reported the issue and troubleshooting steps to the parent agent via `send_message`.

---

*Exported from Antigravity local conversation transcripts.*
