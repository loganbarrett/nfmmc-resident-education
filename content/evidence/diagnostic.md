# Diagnostic tests and likelihood ratios

A test result matters only if it changes the probability of disease enough to change what you do. Sensitivity and specificity describe the test; likelihood ratios and pretest probability tell you what a result means for this patient.

## The 2x2 table

| | Disease present | Disease absent |
|---|---|---|
| **Test positive** | True positive (a) | False positive (b) |
| **Test negative** | False negative (c) | True negative (d) |

| Measure | Formula | Meaning |
|---|---|---|
| Sensitivity | a ÷ (a + c) | Of people with the disease, the share who test positive |
| Specificity | d ÷ (b + d) | Of people without the disease, the share who test negative |
| Positive predictive value (PPV) | a ÷ (a + b) | Of people who test positive, the share who have the disease |
| Negative predictive value (NPV) | d ÷ (c + d) | Of people who test negative, the share who don't |

> **Tip:** SnNout: a highly **s**ensitive test, when **n**egative, rules **out**. SpPin: a highly **s**pecific test, when **p**ositive, rules **in**.

## Predictive values depend on prevalence

Take a test with 90% sensitivity and 80% specificity in 1,000 people.

| Prevalence | True positives | False positives | PPV | NPV |
|---|---|---|---|---|
| 10% (100 with disease) | 90 | 180 | 90 ÷ 270 = 33% | 720 ÷ 730 = 99% |
| 1% (10 with disease) | 9 | 198 | 9 ÷ 207 = 4% | 792 ÷ 793 = 99.9% |

The test hasn't changed, but in a low-prevalence setting most positives are false. That's why screening tests in low-risk people produce so many false alarms.

## Likelihood ratios

- **LR+** = sensitivity ÷ (1 − specificity). How much a positive result raises the odds of disease.
- **LR−** = (1 − sensitivity) ÷ specificity. How much a negative result lowers them.
- They don't depend on prevalence, so you can carry them from a study to your patient.

| LR+ | LR− | Effect on probability |
|---|---|---|
| Over 10 | Under 0.1 | Large, often decisive |
| 5 to 10 | 0.1 to 0.2 | Moderate |
| 2 to 5 | 0.2 to 0.5 | Small |
| 1 to 2 | 0.5 to 1 | Rarely changes anything |

For the test above: LR+ = 0.90 ÷ 0.20 = 4.5; LR− = 0.10 ÷ 0.80 = 0.125.

## From pretest to posttest probability

1. Estimate the **pretest probability** from prevalence in your setting, the history and exam, or a clinical decision rule.
2. Convert to odds: odds = p ÷ (1 − p).
3. Multiply by the LR: posttest odds = pretest odds × LR.
4. Convert back: p = odds ÷ (1 + odds).

Worked example: pretest probability 20% → odds 0.25. A positive result with LR+ 6 → odds 1.5 → posttest probability 1.5 ÷ 2.5 = 60%.

The **Fagan nomogram** does this with a ruler: draw a line from the pretest probability through the LR, and read the posttest probability. Many free apps do the same.

> **Note:** Then ask the real question: does the posttest probability cross your threshold to treat, or to stop testing? If it doesn't, the test may not be worth ordering.

## Reading a diagnostic accuracy study

- Were patients like the ones you'd test (a spectrum of mild and severe), not just obvious cases and healthy volunteers?
- Did everyone get the same **reference standard**, regardless of the test result?
- Were the test and the reference standard read independently (blinded)?
- **STARD** is the reporting guideline for diagnostic accuracy studies: check for its flow diagram and 2x2 table.

## Go deeper

- Session: [Diagnostic tests and likelihood ratios](#/series/diagnostic)
- Lesson: [Statistics you will actually use](#/research/stats)
- Lesson: [Judging AI tools and products](#/ai/evaluating) (AI risk scores are diagnostic tests)
- [Practice questions on evidence](#/evidence/quiz)
