# Analyzing your data

Analysis is mostly preparation: a written plan, a clean dataset and a clear Table 1. The tests themselves take less time than you'd think, and you don't run them alone; the Director of Research can help.

## Write the analysis plan first

Before you look at the results, write down:

- Your **primary outcome** and the one main comparison or estimate.
- The test or model for it (see the test table in [Statistics you will actually use](#/research/stats)).
- Any **secondary outcomes** and planned subgroups, kept to a few.
- How you'll handle missing data and outliers.
- What counts as significant (usually p < 0.05 with a 95% confidence interval).

Date it and send it to your mentor. A plan written first protects you from fooling yourself later.

## Cleaning

- Work on a **copy**. Keep the raw file read-only and untouched.
- Check **ranges**: an A1c of 72 or an age of 210 is a typing error. Go back to the source.
- Check **duplicates** (the same study ID twice) and **impossible combinations** (a visit date before the birth date).
- Check that **codes** match the codebook (no stray "Y" in a 0/1 column).
- Log every change: what, why, when. Better still, clean with a script (R, Stata, SPSS syntax) so every step can be rerun.

## Table 1: describe your sample

Table 1 shows who was in the study, overall and by group if you compare groups.

| Variable type | Report |
|---|---|
| Symmetric numbers (age, BP) | Mean (SD) |
| Skewed numbers (visits, length of stay) | Median (IQR) |
| Categories (sex, insurance, smoker) | n (%) |

Give the denominator for each variable when data are missing. In a descriptive project, Table 1 and one main figure may be most of your results.

## Running the tests

- Run the planned primary analysis first, exactly as written.
- Report the **effect size** with its **confidence interval**, not just the p-value.
- Check the test's assumptions (is the outcome skewed? are any expected counts under 5?). Ask the Director of Research when unsure.
- Then run secondary and exploratory analyses, and label them as such.

## Missing data

- Report how much is missing for each key variable, and in which groups.
- Ask *why* it's missing. If it's missing more often in sicker patients, a complete-case analysis can mislead.
- **Complete-case analysis** (only records with no missing values) is simple and often fine when little is missing.
- **Multiple imputation** fills in missing values from the other data, several times over, and accounts for the uncertainty. Get statistical help if you need it.
- Never fill gaps with guesses or with "normal" values.

## Avoiding p-hacking

P-hacking means trying analyses until something is significant. Run 20 comparisons where there's no real difference and about 1 will reach p < 0.05 by chance alone.

- Don't switch the primary outcome after seeing the data.
- Don't keep adding subgroups, covariates or cut points until something works.
- Don't drop "outliers" because they spoil the result.
- Report all the analyses you ran, including the null ones. A well-done null result is still a result.

> **Tip:** Book time with the Director of Research once your data are clean and your plan is written, not after you've tried every test yourself.

## Go deeper

- Session: [Analyzing your data](#/series/analysis)
- Lesson: [Statistics you will actually use](#/research/stats)
- Lesson: [Managing your data: REDCap and spreadsheets](#/research/data-management)
- [Practice questions on research](#/research/quiz)
