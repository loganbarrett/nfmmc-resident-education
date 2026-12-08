# Finishing data collection and locking your dataset

The last records are the easiest to rush and the hardest to fix later. Before you analyze anything, check the data, freeze a clean copy and write down what changed from the plan.

## Before you call it done

- **Count against your target.** Compare records collected with the sample size in your research plan. If you're short, say by how much and why.
- **Close the open records.** Every chart or survey is either complete, or marked with a reason it can't be completed.
- **Stop adding.** Pick a stop date, write it in your log and keep to it. Records added after you've looked at results invite bias.

## Data quality checks

Run these on the whole file, not a sample of it.

| Check | What you're looking for | Example |
|---|---|---|
| **Range** | Values outside what's possible | A1c of 75, age of 210 |
| **Logic** | Values that contradict each other | Pregnancy coded in a male patient; visit date before birth date |
| **Missing** | Blanks, and whether they cluster | All missing BMIs from one month or one abstractor |
| **Duplicates** | The same unit entered twice | Same study ID or same visit date and age twice |
| **Coding** | Inconsistent categories | "Y", "yes", "1" and "Yes" in one column |
| **Source check** | Entry errors | Re-abstract a random 5-10% of records and compare |

> **Tip:** In REDCap, the **Data Quality** module runs missing-value and range checks for you. In a spreadsheet, sort each column and look at the top and bottom few values.

Fix errors from the source record, never by guessing. Log each fix: record ID, field, old value, new value, reason.

## Locking the dataset

1. Finish the checks and fixes above.
2. Save a final, date-stamped copy, for example `project_data_LOCKED_2027-02-01.csv`, in the approved secure storage.
3. Make it read-only. All cleaning and analysis happen on a working copy, never on the locked file.
4. Freeze the codebook with it, so each variable's meaning is fixed.
5. Tell your mentor and the Director of Research the date you locked it.

> **Note:** Keep the original raw export too, untouched. If a step in your cleaning goes wrong, you can always start again from the raw file.

## Documenting deviations

Plans change. What matters is that you record how, and say so in your poster or paper.

- **Protocol deviations:** a changed date range, a dropped variable, a new exclusion. Write what, when and why.
- **IRB changes:** some changes need an amendment *before* you make them (new data elements, new population, new sites). Ask the IRB if unsure.
- **Flow of records:** keep the numbers for a flow diagram: screened, excluded (with reasons), included, analyzed.

## If you're behind

The program milestone is **data collection complete by February 1**. If you won't make it:

- **Tell the Director of Research and your mentor now,** not on February 1. Early warning gives you options.
- **Bring a plan:** records done, records left, hours needed, and what's in the way.
- **Consider narrowing:** a shorter date range, one outcome instead of three, or stopping at the records you have with a clear note on what's missing.
- **Know the policy:** a first missed milestone means written notice and a meeting with the Director of Research; a second means a formal remediation plan. A meeting early is better than either.

## Go deeper

- Session: [Finishing data collection](#/series/data-done)
- Lesson: [Statistics you will actually use](#/research/stats)
- [Practice questions on research](#/research/quiz)
