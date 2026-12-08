# Statistics III: regression basics

**Track:** Research  ·  **PGY-2**

Your data collection should now be complete, and analysis is next. In this session you'll learn to read a regression table and decide whether your own data can support a model.

## What you'll be able to do

- Choose linear or logistic regression from the type of outcome.
- Interpret coefficients, odds ratios and confidence intervals.
- Pick confounders in advance and check events per variable.

## 1. Learn (about 20 minutes)

{{lesson}}

## 2. Apply (about 30 minutes)

### Read this table

> **Show the table:** An invented study of 600 adults with type 2 diabetes asks whether attending group diabetes classes is linked to A1c under 8% at one year. 240 reached the goal. Logistic regression, adjusted for age, sex, insurance type and baseline A1c. *Attended classes (vs not):* OR 1.6, 95% CI 1.1 to 2.3. *Age (per 10 years):* OR 1.1, 95% CI 0.9 to 1.3. *Insurance (Medicaid vs commercial):* OR 0.7, 95% CI 0.5 to 1.02. *Baseline A1c (per 1%):* OR 0.6, 95% CI 0.5 to 0.7.

Answer: What does the class result mean? Which results are statistically significant? Can you say classes cause better control? Is the number of predictors reasonable? Try before revealing.

> **Sample answer:** Among patients alike in age, sex, insurance and baseline A1c, those who attended classes had 1.6 times the odds of reaching A1c under 8%. Significant: classes (CI excludes 1) and baseline A1c (each 1% higher, lower odds). Age and insurance aren't, though insurance is close. With 40% reaching the goal, the outcome is common, so the OR overstates the relative risk; don't say "60% more likely". It's observational: motivated patients may both attend classes and manage their diabetes better, so causation isn't shown. Events per variable: the smaller group is 240, so four predictors is well within the rule of thumb.

### Plan your own model

Write your primary outcome and say whether it's a number or yes/no. List the confounders you'd adjust for and why, and calculate your events per variable. Bring it to the Director of Research to check before you run anything.

## 3. Check in (about 10 minutes)

**Your task:** paste your model plan: outcome and type, main exposure, confounders (with a one-line reason each), and your events-per-variable calculation.

{{submit}}
