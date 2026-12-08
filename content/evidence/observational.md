# Appraising observational studies

Most family medicine questions are answered first, and sometimes only, by observational studies. Your own project is probably one. The key question is always: could something other than the exposure explain the result?

## The three main designs

| Design | Starts from | Gives you | Good for | Watch for |
|---|---|---|---|---|
| **Cohort** | Exposure (followed forward, or back in records) | Incidence, relative risk, hazard ratio | Common outcomes; several outcomes from one exposure | Loss to follow-up; confounding |
| **Case-control** | Outcome (cases vs controls) | Odds ratio | Rare outcomes; long latency | Choice of controls; recall bias |
| **Cross-sectional** | One point in time | Prevalence, prevalence ratio | Burden of disease; quick surveys | Can't tell which came first |

## Bias: systematic error

**Selection bias** means the people studied differ from the people you care about, or the groups differ in how they were chosen.

- Controls drawn from a different population than the cases.
- **Healthy user effect:** people who take a preventive medicine also tend to exercise, attend screening and take other medicines as prescribed.
- Volunteer and non-response bias in surveys.
- Loss to follow-up that differs between groups.

**Information (measurement) bias** means exposure or outcome is measured wrongly, or differently between groups.

- **Recall bias:** cases remember past exposures harder than controls.
- **Detection bias:** exposed people are watched more closely, so more outcomes are found.
- Missing or inconsistent chart documentation.

Bias can't be fixed by a bigger sample or by statistics afterward. It has to be prevented in the design.

## Confounding

A confounder is linked to both the exposure and the outcome and isn't on the causal path between them. Example: coffee drinkers seemed to have more lung cancer, until studies accounted for smoking.

| Handled in the design | Handled in the analysis |
|---|---|
| **Restriction** (study only non-smokers) | **Stratification** (look at smokers and non-smokers separately) |
| **Matching** (pair each case with a control of the same age and sex) | **Multivariable regression** (adjust for several confounders at once) |
| | **Propensity scores** (balance groups on many measured factors) |

> **Note:** You can only adjust for confounders you measured, and measured well. *Residual confounding* from unmeasured factors is always possible. That's why randomized trials sometimes overturn observational findings (for example, hormone therapy and heart disease).

## From association to causation

Bradford Hill's viewpoints (1965) help you judge whether an association is likely causal:

- **Strength** (large effects are harder to explain away), **consistency** (seen in different studies and places), **specificity**
- **Temporality** (the cause comes before the effect: the only essential one)
- **Biological gradient** (dose-response), **plausibility**, **coherence** with what's known, **experiment** (removing the exposure lowers risk), **analogy**

They're a way of thinking, not a scoring checklist.

## STROBE

**STROBE** is the reporting guideline for cohort, case-control and cross-sectional studies. Use it when you read one and when you write up your own: it asks how participants were chosen, how variables were defined, how bias and confounding were addressed, and how missing data were handled.

## Go deeper

- Session: [Appraising observational studies](#/series/appraise-obs)
- Lesson: [Study designs](#/research/designs)
- Lesson: [Appraising a randomized trial](#/evidence/trials)
- [Practice questions on evidence](#/evidence/quiz)
