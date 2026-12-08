# Analyzing your data

**Track:** Research  ·  **PGY-2**

Your data are nearly in, and the decisions you make before you run a single test decide whether your results can be trusted. In this session you'll spot common analysis mistakes, then write your own analysis plan and Table 1 shell.

> **Milestone:** data collection must be complete by February 1. If you won't make it, tell your mentor and the Director of Research now, not on January 31. Your poster is due April 15.

## What you'll be able to do

- Write an analysis plan before looking at your results.
- Clean a dataset and build a Table 1.
- Handle missing data honestly and avoid p-hacking.

## 1. Learn (about 20 minutes)

{{lesson}}

## 2. Apply (about 30 minutes)

### What went wrong here?

An invented project compared adults with diabetes followed mainly by video visits with those followed in person.

> **Show the analysis:** 240 patients. The planned primary outcome was the share with A1c under 8%: 52% video vs 58% in person, p = 0.21. The resident then tested six subgroups and found that women aged 40 to 50 did better with video (p = 0.03), and plans to make this the poster's main finding. Blood pressure was missing for 30% of patients, mostly in the video group, so the missing values were filled in as 120/80. The dataset includes an A1c of 72 and two patients listed twice. The resident edited the original spreadsheet directly.

List the problems and how to fix each. Try before revealing.

> **Sample answer:** *Outcome switching and p-hacking:* the primary result is null (report it with its confidence interval, not just p = 0.21). With six subgroups, one p of 0.03 is easily chance; label it exploratory and don't make it the headline. *Missing data:* filling in 120/80 invents data and makes the video group look better controlled. Report how much is missing by group, use complete cases or multiple imputation with help, and discuss why video patients lack BP readings (no home cuff?). *Cleaning:* check the A1c of 72 against the chart (probably 7.2) and remove the duplicates. *Raw data:* the original has been changed; recover a raw copy if possible, then clean only on a copy and log every change.

### Now yours

1. Write your analysis plan: primary outcome, main comparison or estimate, the test, secondary outcomes, and how you'll handle missing data. One page at most.
2. Draft your Table 1 shell: the rows (variables) and columns (groups), with how each will be reported, but no numbers yet.
3. Send both to your mentor and book time with the Director of Research.

## 3. Check in (about 10 minutes)

**Your task:** upload your one-page analysis plan and your Table 1 shell (no patient data).

{{submit}}
