# User Manual — AI Compact Women's Health & Community Support (Prototype)

> **Prototype notice:** Fictional data only. Not medical advice. Every phone number in this prototype uses the `[VERIFY NUMBER]` placeholder until verified local numbers are configured.

## 1. Purpose & Core Promise
Designed for adult women (18+) in Kenya, **AI Compact Women's Health & Community Support** walks with you from the first symptom to diagnosis, treatment, recovery, and finding your circle—using trauma-informed, non-judgemental language in both **English** and **Kiswahili**.

---

## 2. Global Safety Features (Every Screen)
- **Language Toggle (`EN` / `SW`):** Located in the top bar. Switches all interface labels, guides, and support options between English and Kiswahili.
- **Get Help Now:** Opens emergency numbers (`[VERIFY NUMBER]`), 24/7 crisis lines, nearest mock emergency facilities in your county, and a direct button to **Talk to a person**.
- **Quick Exit:** Instantly replaces the screen with a neutral **Kenya Weather Forecast** page. To return to the app during testing, tap **Refresh** or the discreet footer link at the bottom of the weather page.

---

## 3. Screen-by-Screen Guide

### 1. Onboarding (Under 3 Minutes)
1. **Language:** Choose English or Kiswahili first.
2. **Date of Birth (18+ Check):** If the entered age is under 18, no account is created; a gentle message appears with signposting to youth-friendly health services and a child helpline (`[VERIFY NUMBER]`).
3. **Terms & Separate Sensitive Health Data Consent:** Accept Terms first, then opt in or out of storing sensitive health data locally.
4. **Display Name & Avatar:** Enter a nickname or pseudonym and pick a botanical/nature icon (no photo upload required).
5. **Country & County:** Select from Kenya's **47 counties** (no street address is ever requested).
6. **Support Preferences & Privacy Defaults:** Pick any mix of emotional support, health info, peer support, and practical help. Profile hidden and discreet notifications default **ON**.

### 2. Home Dashboard
- Displays seven cards: *My journey*, *Upcoming appointment*, *Recommended reading*, *My circles*, *New messages*, *Available support*, and *Next steps*.
- Tap **Hide card** on any card, or use **Customize cards** / **Show all cards** to restore them.

### 3. Symptom Check & Red Flags
- Pick categories (*Menstrual, Hormonal, Pregnancy-related, After a loss or abortion, Postpartum, Emotional*) or describe symptoms in free text, plus onset, frequency, and severity (`0–10`).
- **Hard-coded Red-Flag Screening:** Checked **before** anything else (and never sent to Gemini). Matching any of the 10 red-flag rules immediately displays an un-dismissible full-screen **"Get care now"** card, followed by a **"Did you get care?"** check-in.
- Non-urgent checks show the type of professional to see, recommended urgency (*Routine*, *Within a few days*, or *Today*), and matched Knowledge Library articles, clearly stating this is **not a diagnosis**.

### 4. AI Companion – Not a Doctor
- Powered by Gemini via `/api/companion` using plain, short sentences and citing the app's library articles.
- Every user message is screened against the hard-coded red-flag rules **before** calling Gemini.
- Includes **Talk to a person**, **New private chat**, and **Delete chat**. Respects your **AI companion memory** consent toggle.

### 5. Knowledge Library
- Contains 12 clinically reviewed guides (miscarriage, ectopic pregnancy, recovery after loss, PCOS, endometriosis, fibroids, perimenopause, postpartum mood, grief, menstrual pain, fertility after loss, and workplace rights in Kenya).
- Filter by topic or life stage, and use **Bookmark** or **Save offline**.

### 6. Pregnancy Loss Pathway
- Opens gently (*"Would you like support after a loss?"*) where every question can be skipped.
- Recording a loss immediately removes all pregnancy-progress content and reminders across the entire app, and lets you choose to keep your due date privately, set a gentle reminder, or delete it.
- Displays recovery warning signs on screen, links to counselling and the loss circle, and includes a **Private remembrance space** for private or single-person shared notes.

### 7. Find Care Directory
- Browse 15 mock providers across Nairobi, Kiambu, Mombasa, Kisumu, and Nakuru.
- Filter by speciality, county, cost (*free / subsidised / paid*), SHA acceptance, telehealth, and language.
- Submit an appointment or referral request and inspect the 4-state tracker (*sent, accepted, declined with alternatives, attended*).

### 8. Circles (Peer Communities)
- Four moderated circles (*Miscarriage & loss support, PCOS, Menopause, Postpartum & mental health*).
- Accept group guidelines before joining. Sensitive posts have content warnings with **Show anyway**.
- Forwarding/exporting is disabled. Members can report, mute, or block users, hide topics in the loss circle, and enable **mutual opt-in** Direct Messages.

### 9. Talk to a Person (Hotline)
- Shows operating hours, current counsellor availability, and wait time.
- Supports **Call**, **WhatsApp**, in-app **Text chat**, and **Callback requests** with a chosen **safe time** and **discreet caller-ID note**, plus an **Out-of-hours** demo toggle.

### 10. My Tracker
- Log mood, pain, bleeding, energy, sleep, hot flushes, and cycle days with a 30-day trend chart.
- Cycle predictions are labelled **"Estimate – not contraception"**.
- Supports exporting a mock summary, turning tracking off, and deleting history.

### 11. Privacy & Safety Centre
- Five separate consent toggles, mock data download, account deletion/reset, 4-digit PIN app lock, **Discreet mode** (changes visible app name to `Notes`), quick-exit tutorial, and mock access log.

### 12. Staff View (Demo Only)
- Accessed from Privacy & Safety Centre (or sidebar/menu).
- Includes the community moderation queue (*Approve / Remove / Escalate*), hotline queue & agent statuses, and the read-only red-flag rule list with version and clinical reviewer approval date.
