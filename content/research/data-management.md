# Managing your data: REDCap and spreadsheets

How you lay out your data decides how hard the analysis will be. A tidy, documented, safely stored dataset can be analyzed in an afternoon; a messy one can take weeks to rescue.

## Tidy data

- **One row per unit of analysis.** Usually one patient. If you have several visits per patient, decide first: one row per visit (with a patient ID column) or one row per patient.
- **One column per variable**, with a short name and no spaces: `age`, `a1c_last`, `smoker`.
- **One value per cell.** Not "120/80" in one cell (use `sbp` and `dbp`); not "yes, but declined" (use two variables).
- **No formatting as data.** Colors, bold, comments and merged cells are lost on export. If it matters, make it a column.
- **Codes, not free text**, for categories: `0` = no, `1` = yes, `9` = not documented. Keep text to a few comment fields.
- **Dates as YYYY-MM-DD**, numbers as numbers (no "about 7" or "<5" in a number column).

## The codebook

A codebook (data dictionary) lists every variable with:

| Field | Example |
|---|---|
| Name | `a1c_last` |
| Label | Most recent hemoglobin A1c in the study window |
| Type and units | Number, % |
| Allowed values | 4.0 to 20.0; blank if not done |
| Source | Lab results tab, most recent before the end date |

Write it before you collect, update it when a rule changes, and keep it with the data.

## De-identification

- Use a **study ID**, not the medical record number, in the analysis file.
- The HIPAA **Safe Harbor** method removes 18 identifiers, including names, addresses smaller than a state (with a narrow exception for part of the ZIP code), all elements of dates except the year, phone and fax numbers, email, Social Security, medical record and account numbers, device IDs, full-face photos and any other unique code.
- A **limited data set** may keep dates, city and ZIP code, but needs a data use agreement. Your IRB tells you which you may use.
- Small groups can identify people even without names (the only patient over 95 in a small clinic). Combine rare categories when you report.

## REDCap basics

REDCap is a secure, web-based data collection tool that many academic institutions license. If your institution offers it, ask the Director of Research about access.

- You build **instruments** (forms) with field types, validation (a number between 4 and 20, a real date) and **branching logic** (show "pack-years" only if smoker = yes).
- It keeps an **audit trail** of every entry and change.
- **User rights** control who sees identifiers; you can export a de-identified file.
- The **data dictionary** is itself a spreadsheet you can download and edit, so your codebook and your form stay in step.
- Exports go to Excel, R, SPSS, SAS or Stata.

## Versions and storage

- Keep an untouched **raw** copy, read-only. Do all cleaning on a copy.
- Name files with dates and versions: `2026-10-02_htn-review_v03.xlsx`. Never "final_FINAL2".
- Keep a short change log: date, what changed, why.
- Store files only in approved institutional locations. Not personal laptops, USB drives, personal email, consumer cloud accounts or public AI tools.

> **Tip:** Sort, filter and copy-paste are where spreadsheet errors happen. After any big edit, check the row count and spot-check five records against the source.

## Go deeper

- Session: [Managing your data: REDCap and spreadsheets](#/series/data-management)
- Lesson: [Collecting your data](#/research/data-collection)
- Lesson: [Analyzing your data](#/research/analysis)
- [Practice questions on research](#/research/quiz)
