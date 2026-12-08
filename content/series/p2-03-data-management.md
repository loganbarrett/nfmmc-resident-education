# Managing your data: REDCap and spreadsheets

**Track:** Research  ·  **PGY-2**

You're a few weeks into data collection, which is the cheapest time to fix the layout of your dataset. In this session you'll clean up a messy spreadsheet, then check your own file and codebook against the rules.

## What you'll be able to do

- Lay out a dataset with one row per unit, one column per variable and one value per cell.
- Write a codebook entry that someone else could follow.
- Store, name and de-identify your files correctly.

## 1. Learn (about 20 minutes)

{{lesson}}

## 2. Apply (about 30 minutes)

### Fix this spreadsheet

A resident's diabetes chart review sheet looks like this:

> **Show the spreadsheet:** Columns: *Name / MRN*, *DOB*, *A1c*, *BP*, *Eye exam?*, *Notes*. Sample row: "(patient's name) / (MRN)", "3/4/61", "about 8", "142/88", "yes (highlighted yellow = referred only)", "pt refused statin, check again". Visits for the same patient sit in extra rows under the first, with the name cell merged.

What would you change? Try before revealing.

> **Sample answer:** Remove *Name / MRN* and use `study_id`; keep the linking key in a separate restricted file. Replace *DOB* with `age` at the index date (or birth year, if the IRB allows). Make `a1c` a number only; record the real value, or leave it blank and code why. Split *BP* into `sbp` and `dbp`. Turn the yellow highlight into a variable: `eye_exam` coded 0 = none, 1 = referred only, 2 = completed, 9 = not documented. Make `statin_declined` a 0/1 column instead of a note. Unmerge cells and decide the unit: one row per patient (with the last visit's values) or one row per visit with `study_id` repeated on every row. Add each variable to the codebook.

### Now yours

1. Open your dataset (or collection form). Check it against the tidy-data list in the lesson and fix what you can.
2. Write or update your codebook. Every variable needs a name, label, type, allowed values and source.
3. Confirm you have a read-only raw copy, a naming scheme with dates and versions, and an approved storage location.
4. Check for any of the 18 Safe Harbor identifiers in your analysis file.

## 3. Check in (about 10 minutes)

**Your task:** upload your codebook (spreadsheet or PDF, with no patient data in it) and write one line on where your raw and working files are stored.

{{submit}}
