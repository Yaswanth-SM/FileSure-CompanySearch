# Project build and Antigravity prompt

> Model: claude-sonnet-5-6 | Created: 12/26/2026, 7:24:10 PM | Updated: 12/27/2026, 10:07:48 PM

---

## Human (12/26/2026, 7:24:11 PM):

> 📎 Attachment: attachment (4.4 KB)

this is the project i need to submit and i need to record what all the things i have done so help me out to build me this project and first explain about project and then give prompt for the antigravity to complete the project

---

## Claude (12/26/2026, 7:24:36 PM):


> [thinking]
I'll check the company list and how Antigravity saves chats first, so the prompt fits your actual data.
> 🔧 Tool: `memory_write`
> Input: (553 chars, truncated)
```json
{
  "path": "/areas/filesure-assignment.md",
  "content": "---\nname: filesure-assignment\ndescription: FileSure take-home project (company search page), due Tue 29 Dec 2026 11:59 pm IST; building with Antigravity\nsources: [chat]\naliases: [FileSure, company search, take-home project]\n---\n\n- [stated] Has to submit a FileSure take-home: a company search page over 600 made-up companies, due Tuesday 29 December 2026, 11:59 pm IST\n- [stated] Plans to build it with Antigravity and wants to keep 
...
```

> 📋 Tool Result:
Accepted (459 of 49152 bytes), pending a content check that completes before this reply ends — you will hear back only if it is refused. [version: 0227a34a6b35] (pass as if_version on your next write or edit of this path) Continue the reply from where you left off, without repeating what you already wrote in this reply before this call.
> 🔧 Tool: `web_fetch`
```json
{
  "url": "https://careers.filesure.in/public/data/companies.csv"
}
```

> 📋 Tool Result:

> [knowledge]

> 🔧 Tool: `web_search`
```json
{
  "mode": "standard",
  "query": "Google Antigravity export chat history to markdown"
}
```

> 📋 Tool Result:

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [knowledge]

> [thinking]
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

## Human (12/26/2026, 7:31:29 PM):

> 📎 Attachment: attachment (5.9 KB)



---

## Claude (12/26/2026, 7:31:41 PM):


> [thinking]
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

---

## Human (12/27/2026, 9:38:16 PM):

yes it had build the things and let me say you the results

---

## Claude (12/27/2026, 9:38:19 PM):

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

---

## Human (12/27/2026, 9:39:12 PM):

> 📎 Attachment: attachment (5.4 KB)



---

## Claude (12/27/2026, 9:39:21 PM):


> [thinking]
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

---

## Human (12/27/2026, 9:40:03 PM):

> 📎 File: 1798387803008_image.png



---

## Claude (12/27/2026, 9:40:11 PM):


> [thinking]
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

---

## Human (12/27/2026, 9:40:54 PM):

just say me is this okay?

---

## Claude (12/27/2026, 9:40:57 PM):

**Yes, the search is working.** It's not ready to submit yet: the repeated "Close spelling" tag and tall cards need fixing, and I haven't seen the phone view or the "no matches" screen.

If you meant a newer screen, attach the screenshot, as only the `udyaan` one has come through.

---

## Human (12/27/2026, 9:41:18 PM):

say me what we have done in this project?

---

## Claude (12/27/2026, 9:41:22 PM):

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

---

## Human (12/27/2026, 9:42:05 PM):

whats the actual work we need to do in this project?

---

## Claude (12/27/2026, 9:42:08 PM):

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

---

## Human (12/27/2026, 9:42:57 PM):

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

---

## Claude (12/27/2026, 9:43:03 PM):


> [thinking]
**Yes, these results are correct**, assuming you typed `kaveria tradi`. All six Kaveriya Trading companies are there: five "Private Limited" and one "India Private Limited". The count of 5 is right, and the Active ones come first.

So the misspelling and half-typed word both work. The only problem is that **"Close spelling / spacing match" is still on every card**. Send this to Antigravity:

```
The "Close spelling / spacing match" tag still appears on every card.
When all results are fuzzy matches, show one message above the list:
"No exact match. Showing close matches." and remove the tag from
the cards. Don't change the search logic.
```

After that, search `qwxzzz` and send me a screenshot of what appears.

---

## Human (12/27/2026, 9:43:31 PM):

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

---

## Claude (12/27/2026, 9:43:35 PM):


> [thinking]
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

---

## Human (12/27/2026, 9:44:28 PM):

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

---

## Claude (12/27/2026, 9:44:30 PM):

**Correct.** It found the right company from part of the number, labelled it as a partial match, and rightly warns that five companies share this name. The "Partial CIN match" tag is worth keeping, since it explains why the result appeared.

Next is the **filter test**: search `blue peak`, set State to **Delhi** and Status to **Strike Off**, and send me what shows.

The "Treats Pvt/Private..." line is still there. If you've already sent that change, refresh with **Ctrl + Shift + R**; if it's still showing, tell Antigravity it didn't apply.

---

## Human (12/27/2026, 9:44:52 PM):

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

---

## Claude (12/27/2026, 9:44:55 PM):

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

---

## Human (12/27/2026, 9:45:54 PM):

no im not going to edit anything after this so just tell me is the project works good? and is this thing is okay to submit?

---

## Claude (12/27/2026, 9:45:58 PM):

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

---

## Human (12/27/2026, 9:46:44 PM):

okay help me to do all the submision works?

---

## Claude (12/27/2026, 9:46:50 PM):


> [thinking]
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

---

## Human (12/27/2026, 9:53:18 PM):

i will explain you about my project its just a tool where we can see about companies just by searching them in a box and if we typo also it will show the nearby spleling companies details and it will say us suggestions about the spellings am i correct? is there anything am i missing out?

---

## Claude (12/27/2026, 9:53:22 PM):

**Mostly right, with one correction:** it doesn't suggest spellings. It has no "Did you mean...?" feature. It **shows the closest matching companies** even when you misspell, so don't claim spelling suggestions in your video.

You're missing these:

- **Search by old name or company number**, not only the current name
- **Telling similar companies apart** using state, date, status, capital and number, plus a warning when names are shared
- **Filters** for state and status
- **A "no matches" message** that says what to try next
- **Made-up data:** 600 sample companies, not real ones

In short: **it helps people find the right company even when they don't know its exact registered name.**

If they ask how typos work, the simple answer is that it counts how many letter changes separate what you typed from a company's name, and accepts small differences. Practise explaining that aloud in your own words, and check `search.js` to make sure it matches.

---

## Human (12/27/2026, 9:54:46 PM):

explain me what are the things we have used to build our project? and how they are usefull?

---

## Claude (12/27/2026, 9:54:51 PM):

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

---

## Human (12/27/2026, 10:01:54 PM):

im going to make my project live through streamlit is there any good options?

---

## Claude (12/27/2026, 10:01:59 PM):


> [thinking]
**I wouldn't use Streamlit for this.** It's made for Python apps, and yours is plain HTML, CSS and JavaScript. You'd have to rewrite it or wrap it inside a Streamlit page, which risks breaking the design and phone layout. Free Streamlit apps can also go to sleep when unused, so a reviewer might see a wake-up screen first.

Better free options:

| Host | How you publish | Good for |
|---|---|---|
| **GitHub Pages** (my pick) | Settings → Pages, choose `main` | Your code is already going to GitHub |
| **Vercel** | Sign in with GitHub and import the repo | Updates automatically when you push |
| **Netlify** | Import the repo, or drag in your folder | Quickest without Git commands |

All three suit your project without code changes, and the brief names all of them. Go with **GitHub Pages** using step 3 above, then open the link in a private window and on your phone.

---

## Claude (12/27/2026, 10:02:15 PM):

**Don't use Streamlit for this.** It's made for apps written in Python, and yours is HTML, CSS and JavaScript. You'd have to rebuild the page or squeeze it inside a Streamlit frame, which can hurt the design and phone view. Free Streamlit apps can also go to sleep when unused, so a reviewer might see a wake-up screen.

Better free options:

- **GitHub Pages (my pick):** your code is going to GitHub anyway, so you just switch it on in **Settings → Pages**.
- **Netlify:** drag your project folder onto Netlify Drop. Sign in and claim the site so the link stays up.
- **Vercel:** import your GitHub repo and deploy with no build settings.

All three are fine for your project, and the brief names them as examples. Since you're not editing anything more, GitHub Pages is the simplest: follow step 3 from the submission steps, then open the link in a private window.

---

## Human (12/27/2026, 10:02:56 PM):

Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent what is chat export browser how it works?

---

## Claude (12/27/2026, 10:02:59 PM):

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

---

## Human (12/27/2026, 10:04:54 PM):

Say me description for repo in git

---

## Claude (12/27/2026, 10:04:56 PM):

A typo-tolerant search for 600 made-up Indian companies by name, old name or company number, with state and status filters. Built with plain HTML, CSS and JavaScript.

---

## Human (12/27/2026, 10:07:12 PM):

should i need to add readme?

---

## Claude (12/27/2026, 10:07:14 PM):

The brief doesn't ask for one, but **yes, add it**. It's the first thing reviewers see on your GitHub page and takes five minutes.

Create `README.md` in your project folder, replacing the username:

```
# Company Search

Search 600 made-up companies by name, former name or company
number, even with spelling mistakes.

Live page: https://YOUR-USERNAME.github.io/company-search/

## Features
- Handles typos and partial names
- Filters by state and status
- Helps tell similar companies apart
- Suggests what to try when nothing matches

## Built with
HTML, CSS and JavaScript, with no framework or build step.
Built with Antigravity, with Claude used for planning and review.

## Run locally
    python -m http.server
Then open http://localhost:8000

## AI chats
See the ai-chats folder.
```

Then push it:

```
git add README.md
git commit -m "Add README"
git push
```

---

## Human (12/27/2026, 10:07:45 PM):

next?

---

## Claude (12/27/2026, 10:07:48 PM):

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

---


*Exported with [AI Chat Archive](https://aichatarchive.app) · Save your Claude & ChatGPT chats*
