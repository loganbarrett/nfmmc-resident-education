# Regression basics

Regression lets you look at the link between one exposure and an outcome while holding other factors steady. You won't need to build complex models alone, but you do need to read a regression table and know when a model is asking too much of your data.

## Two models you'll meet most

| | Linear regression | Logistic regression |
|---|---|---|
| **Outcome** | A number (A1c, systolic BP, days in hospital) | Yes/no (readmitted, vaccinated, controlled) |
| **What the result means** | Coefficient (β): change in the outcome for each 1-unit change in the predictor | Odds ratio (OR): how the odds of the outcome change with the predictor |
| **No effect looks like** | β = 0 | OR = 1 |
| **Example** | β = -0.4 for "enrolled in diabetes education": A1c is 0.4 points lower on average | OR = 2.0 for "has a patient portal account": the odds of being vaccinated are twice as high |

For a predictor like age, the result is *per unit*: an OR of 1.03 per year of age means 3% higher odds for each extra year, which adds up over decades.

## Odds ratios, carefully

- **Odds aren't risk.** Odds = events ÷ non-events. Risk = events ÷ everyone.
- When the outcome is **rare** (under about 10%), the OR is close to the relative risk.
- When the outcome is **common**, the OR exaggerates: an OR of 3 may be a relative risk of under 2. Don't write "three times as likely" from an OR of 3 when half the sample had the outcome.

## Adjusting for confounders

A **confounder** is linked to both the exposure and the outcome, and isn't on the path between them. Older patients may be more likely to use telehealth *and* to have uncontrolled blood pressure; age could create or hide a link.

- **Unadjusted** (crude) results show the raw association.
- **Adjusted** results hold the other variables in the model constant.
- Choose confounders **before** you look at the results, from what you know clinically and from the literature. Write them in your analysis plan.
- **Don't adjust for mediators** (steps on the causal path) or for things caused by the outcome.
- Adjustment can only handle confounders you measured. Unmeasured confounding remains.

## How many variables can you put in?

A model that has too many variables for its data will fit noise. A common rule of thumb for logistic regression is **about 10 events per variable**, where "events" is the number in the *smaller* outcome group.

> **Note:** With 400 patients and 40 readmissions, you have room for about 4 predictors, not 15. For linear regression, a similar rough rule is 10-20 participants per predictor. These are rules of thumb; the Director of Research can advise on your data.

## Reading a regression table

| Variable | Adjusted OR | 95% CI | p |
|---|---|---|---|
| Portal account (yes vs no) | 1.80 | 1.20 to 2.70 | 0.004 |
| Age (per 10 years) | 1.15 | 0.98 to 1.35 | 0.09 |
| Female (vs male) | 0.95 | 0.66 to 1.37 | 0.78 |

1. **Find the reference group** ("vs no", "vs male").
2. **Read the direction and size:** 1.80 means higher odds with a portal account.
3. **Check the CI:** if it includes 1 (or 0 for a β), the result isn't statistically significant at 0.05.
4. **Look for what was adjusted for,** usually in the table footnote.
5. **Don't read causation** from an observational model, however many variables it holds.

## Go deeper

- Session: [Statistics III: regression basics](#/series/regression)
- Lesson: [Statistics you will actually use](#/research/stats)
- [Practice questions on research](#/research/quiz)
