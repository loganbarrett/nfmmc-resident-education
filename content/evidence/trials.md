# Appraising a randomized trial

A randomized trial is the strongest single study for "does this treatment work?", but only if it was run and reported well. Three questions cover most of it: are the results valid, what are they, and do they apply to my patient?

## Are the results valid?

| Check | What you want to see | Why it matters |
|---|---|---|
| **Randomization** | A computer-generated or similar random sequence | Balances known and unknown prognostic factors between groups |
| **Allocation concealment** | Central or web randomization, or sealed opaque envelopes; whoever enrolls can't know the next assignment | Without it, people can steer patients into a group. It's different from blinding and possible in every trial. |
| **Similar groups at baseline** | Table 1 looks balanced | Chance imbalance can still happen in small trials |
| **Blinding** | Patients, clinicians, outcome assessors and analysts unaware of group, where possible | Protects subjective outcomes (pain, symptoms) most. Hard outcomes like death are less affected. |
| **Follow-up** | Few lost, and similar loss in each group | If many drop out, ask whether the result would change if they'd all done badly |
| **Intention to treat (ITT)** | Patients analyzed in the group they were randomized to | Keeps the benefit of randomization. "Per protocol" analysis can make a treatment look better than it is. |
| **Stopped early?** | Planned stopping rules | Trials stopped early for benefit tend to overestimate the effect |

> **Tip:** A rough rule: loss to follow-up under 5% rarely matters, over 20% is a serious threat. In between, check whether the dropouts could change the answer.

## What are the results?

For a yes/no outcome, work out the absolute numbers yourself.

| Measure | How to get it |
|---|---|
| Control event rate (CER) | Events in control ÷ patients in control |
| Experimental event rate (EER) | Events in treatment ÷ patients in treatment |
| Absolute risk reduction (ARR) | CER − EER |
| Relative risk reduction (RRR) | ARR ÷ CER |
| Number needed to treat (NNT) | 1 ÷ ARR, rounded up |

Worked example: stroke in 20% of controls and 15% of treated patients over 3 years. ARR = 5% (0.05). RRR = 0.05 ÷ 0.20 = 25%. NNT = 1 ÷ 0.05 = 20 for 3 years. The same 25% RRR in a low-risk group (2% vs 1.5%) gives an NNT of 200.

- RRR sounds bigger and is what abstracts and ads tend to quote. ARR and NNT tell you what it means for patients.
- Look at the **confidence interval**: does its plausible range include no benefit, or harm?
- For harms, the same math gives the **number needed to harm (NNH)**.
- Beware **composite outcomes** (for example, death, MI or "urgent revascularization"): check which part drove the result.

## Does it apply to my patient?

- Were patients like yours? Check inclusion and exclusion criteria, age, comorbidities and setting (many trials exclude older adults, pregnancy and multimorbidity).
- Was the outcome one patients care about, or a surrogate (a lab value)?
- Is the treatment available, affordable and practical in your clinic?
- Do benefits outweigh harms, cost and burden for this patient?

## CONSORT

**CONSORT** is the reporting guideline for randomized trials (updated in 2025). It includes a checklist and a **flow diagram** showing how many were screened, randomized, allocated, followed up and analyzed. Use the flow diagram to spot dropouts quickly. A trial should also be registered before enrollment (for example, on ClinicalTrials.gov); compare its registered primary outcome with the one reported.

## Go deeper

- Session: [Appraising a randomized trial](#/series/appraise-rct)
- Lesson: [Statistics you will actually use](#/research/stats)
- Lesson: [Appraising observational studies](#/evidence/observational)
- [Practice questions on evidence](#/evidence/quiz)
