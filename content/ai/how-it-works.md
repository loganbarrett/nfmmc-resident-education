# AI in the clinic: what it can and can't do

The AI tools you'll meet most are built on **large language models** (LLMs): ChatGPT, Claude, Gemini, Copilot, and the tools built into EHRs and scribing products. This lesson explains how they work in plain terms, where they help, where they fail, and the rules that protect patients.

## How a language model works

A language model is trained on a huge amount of text. Given what's been written so far, it predicts which words are likely to come next, then the next, and so on. That's all it does, but at a large enough scale it can explain, summarize, translate and draft remarkably well.

Three things follow from this:

1. **It produces likely text, not checked facts.** If a wrong answer sounds plausible, the model can give it just as fluently as a right one. This is called a *hallucination* or *confabulation*.
2. **It knows only what it was trained on and what you give it.** Training stops at a cutoff date, so recent guidelines may be missing unless the tool searches the web or a reference library (often called *retrieval*) and shows you its sources.
3. **It doesn't know your patient.** It has no exam, no history beyond what's typed in, and no sense of what's missing.

> **Tip:** Treat an AI tool like a fast, well-read but unsupervised medical student. Useful drafts, confident mistakes, and you sign off on everything.

## Where it helps now

| Use | Why it works | What you still check |
|---|---|---|
| **Ambient scribes** that listen to the visit and draft the note | Saves documentation time; drafts are structured | Every line, especially exam findings, doses and plans it may have heard wrongly or added |
| Drafting letters, prior authorizations, referral notes | Repetitive writing with a known shape | Facts, dates and medication details |
| Patient education in plain language, or at a set reading level | Good at rewording | Accuracy, and that it matches your advice |
| Summarizing long records or outside notes | Finds and condenses | That nothing important was dropped |
| Inbox message drafts | Saves typing | Tone, and anything clinical |
| Explaining a concept or guideline you're reviewing | Quick orientation | Against the actual guideline |

## Where it fails

- **Invented facts and references.** It can cite a guideline, dose or paper that doesn't exist.
- **Out-of-date advice**, from before the training cutoff.
- **Omission.** A smooth summary can leave out the one abnormal result that mattered.
- **Agreeing with you.** Phrase a question with a wrong assumption and the model often goes along with it.
- **Bias.** Models learn from human text and records, including their biases about race, sex, age, weight and language.
- **Inconsistent answers.** Ask the same question twice and you may get different answers.

### Automation bias

People tend to trust a machine's output and stop looking for errors, especially when tired or rushed. Studies across medicine show clinicians accept wrong suggestions from decision-support tools more often than they'd make the same error alone. The fix is a habit: **read AI output as if a stranger wrote it.**

## Privacy and the rules

- **HIPAA** protects identifiable health information. A vendor that handles it for the hospital must have a **business associate agreement** (BAA) and meet security requirements.
- **Consumer chatbots** (a personal ChatGPT or Claude account, for example) are not covered by the hospital's agreements. Putting patient information into one can be a privacy breach, even if you leave out the name.
- **"De-identified" is harder than it looks.** Under HIPAA's Safe Harbor method, 18 kinds of identifiers must be removed, including all dates (except year) related to the patient, ages over 89, and small geographic areas. A rare diagnosis plus a town can identify someone.
- **Ambient scribes** record the visit. Follow the hospital's policy on telling patients and getting their agreement, and stop recording when a patient asks.

> **Caution:** Use only tools the hospital has approved for patient information, in the way it has approved them. When in doubt, ask before you paste.

## Who is responsible

You are. A note, order or message you sign is yours, whoever or whatever drafted it. Regulators and courts so far treat AI as a tool used by the clinician. Some AI products that diagnose or recommend treatment are regulated by the FDA as medical devices, but most writing tools are not, and that tells you nothing about whether a particular answer is right.

## A checklist before you rely on an AI answer

1. Is this tool approved for what I'm putting into it?
2. Can I check the answer against a real source (guideline, label, UpToDate, the chart)?
3. Did I read every line, not just the first few?
4. Would I be comfortable explaining to the patient, or in a deposition, how this was made?

## Go deeper

- Session: [AI in the clinic](#/series/ai-clinic)
- [Practice questions on AI](#/ai/quiz)
