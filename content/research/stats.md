# Statistics you will actually use

You don't need to run the analysis alone; the research director can help. You do need to read results and choose the right test.

## Describing your data

- Roughly symmetric numbers (age, blood pressure): **mean and standard deviation**.
- Skewed numbers (length of stay, cost): **median and interquartile range**.
- Categories (sex, smoker yes/no): **counts and percentages**.

## Choosing a test

| Comparing | Two groups | Three or more groups |
|---|---|---|
| A normally distributed number | t-test | ANOVA |
| A skewed number or a score | Mann-Whitney U | Kruskal-Wallis |
| Proportions | Chi-square (Fisher's exact if any expected count is under 5) | Chi-square |
| The same people before and after | Paired t-test or Wilcoxon signed-rank; McNemar for yes/no | Repeated-measures ANOVA |
| Several predictors at once | Linear regression (number outcome) or logistic regression (yes/no outcome) | |

## p-values and confidence intervals

- A **p-value** is the probability of results at least this extreme *if there were truly no difference*. p < 0.05 is a convention, not a law. It does not tell you how big or important the effect is.
- A **95% confidence interval** shows the range of effect sizes compatible with your data. If the interval for a difference includes 0 (or for a ratio includes 1), the result is not statistically significant at 0.05.
- Report the effect size and its confidence interval, not just the p-value.

## Numbers for clinical decisions

| Measure | How to get it |
|---|---|
| Sensitivity | True positives ÷ everyone with the disease |
| Specificity | True negatives ÷ everyone without the disease |
| Positive predictive value | True positives ÷ everyone who tested positive (rises with prevalence) |
| Absolute risk reduction (ARR) | Control event rate − treatment event rate |
| Relative risk reduction (RRR) | ARR ÷ control event rate |
| Number needed to treat (NNT) | 1 ÷ ARR, rounded up |

Worked example: an outcome occurs in 10% of controls and 6% of treated patients. ARR = 4% (0.04). RRR = 0.04 ÷ 0.10 = 40%. NNT = 1 ÷ 0.04 = 25.

> **Tip:** Highly **S**ensitive tests, when **N**egative, rule **out** (SnNout). Highly **S**pecific tests, when **P**ositive, rule **in** (SpPin).

## Sample size

Decide it before you start. You need the expected effect size, the variability, alpha (usually 0.05) and power (usually 80%). Free calculators exist; ask the research director to check yours.
