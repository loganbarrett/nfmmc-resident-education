# AI, privacy and bias

AI tools can save you time, but two risks follow every use: patient data going where it shouldn't, and a tool that works less well for some patients than others. This page covers both.

## HIPAA and AI tools

- **Protected health information (PHI)** is any health information that can identify a patient. Typing PHI into a tool is a disclosure to whoever runs that tool.
- **Public or consumer AI tools** (a free chatbot, a personal account on any AI service, a browser extension) usually have no agreement with your employer. Putting PHI into them can be a HIPAA violation, even if you meant well.
- **A business associate agreement (BAA)** is a contract in which a vendor agrees to protect PHI under HIPAA. Tools your institution has approved and signed a BAA for are the ones you may use with patient data, within the rules set for them.
- **Check before you paste.** Ask: is this tool approved by my institution for PHI? If you don't know, don't paste.

> **Note:** A BAA makes a tool *allowed*, not automatically *safe*. You still use the minimum necessary information and review everything it produces.

## De-identification and its limits

HIPAA gives two ways to de-identify data:

- **Safe Harbor:** remove 18 types of identifiers, including names, geographic units smaller than a state (with a narrow exception for the first three ZIP digits), all date elements except year, ages over 89, phone numbers, email addresses, record numbers and full-face photos.
- **Expert Determination:** a qualified expert judges that the risk of re-identification is very small.

Removing the name isn't enough. Re-identification can happen through:

- **Free text:** "the town's only veterinarian", "her twin sister is also our patient".
- **Rare details:** an unusual diagnosis in a small community.
- **Combinations:** age, sex, visit date and town together can point to one person.
- **Dates and places:** an admission date plus a car crash in the local news.

> **Tip:** Write prompts the way you'd present a case at a regional meeting: generic age range, no dates, no places, no unusual personal details. Then ask whether a colleague in your community could recognize the patient.

## Algorithmic bias

Tools learn from past data and past decisions, so they can carry old unfairness forward. Well-known examples, in general terms:

- **Cost as a stand-in for need:** a care-management algorithm used past spending to predict health needs, and under-identified Black patients, on whom less had been spent at the same level of illness.
- **Race in clinical equations:** kidney function (eGFR) and other calculators once included a race term. Major groups have moved to race-free versions because the race term could delay referral and treatment.
- **Devices:** pulse oximeters have been shown to overestimate oxygen saturation more often in patients with darker skin, so low oxygen can be missed.
- **Training data gaps:** image models trained mostly on light skin, or language tools trained mostly on English, can perform worse for others.

## Equity checks you can do

- **Who was it tested on?** Ask whether performance was reported by race, ethnicity, sex, age, language and insurance.
- **What is it predicting?** Check whether the target (cost, visits, a past diagnosis) is a fair stand-in for what you care about.
- **Who gets the alert, and who doesn't?** Look at who is flagged and who is missed in your own clinic's use.
- **In your own project:** if you use AI for any part of your work, report the tool, how you checked its output, and whether results differed between groups.

## Go deeper

- Session: [AI, privacy and bias](#/series/ai-privacy)
- Lesson: [Judging AI tools and products](#/ai/evaluating)
- Lesson: [AI scribes and clinical documentation](#/ai/scribes)
- [Practice questions on AI](#/ai/quiz)
