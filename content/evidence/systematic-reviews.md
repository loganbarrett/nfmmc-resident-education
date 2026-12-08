# Systematic reviews and meta-analysis

A good systematic review is the strongest summary of evidence on a clinical question. A poor one can look just as convincing. This page shows you how to tell them apart and how to read a forest plot.

## Review, systematic review, meta-analysis

- **Narrative review:** an expert summarizes the topic. Useful background, but the choice of studies can be selective.
- **Systematic review:** a pre-planned, reproducible search for *all* studies on a focused question, with set inclusion criteria and a risk-of-bias assessment of each study.
- **Meta-analysis:** the statistical pooling of results from the studies in a systematic review. Not every systematic review should pool; if studies are too different, a narrative synthesis is more honest.

## What a good one does

| Step | Look for |
|---|---|
| **Question** | A focused PICO question |
| **Protocol** | Registered in advance (for example in PROSPERO), so methods weren't changed after seeing results |
| **Search** | At least two databases (such as PubMed/MEDLINE, Embase, CENTRAL), a full search strategy shown, plus trial registries and reference lists |
| **Selection** | Two reviewers screening independently, with a PRISMA flow diagram |
| **Risk of bias** | A named tool: **RoB 2** for randomized trials, **ROBINS-I** for non-randomized studies |
| **Synthesis** | Pooling only studies similar enough to combine; heterogeneity explored |
| **Certainty** | GRADE rating for each main outcome |

**PRISMA 2020** is the reporting checklist and flow diagram for systematic reviews. Use it as a reading checklist too.

## Reading a forest plot

- Each **row** is one study: a square at its effect estimate (bigger square = more weight) and a line for its 95% CI.
- The **vertical line** is no effect: 1 for ratios (RR, OR), 0 for differences.
- The **diamond** at the bottom is the pooled result. Its width is the pooled CI. If the diamond crosses the line of no effect, the pooled result isn't statistically significant.
- Look at whether the studies **agree in direction** and whether one large study drives the result.

## Heterogeneity

Heterogeneity is how much the study results differ beyond chance.

- **I²** estimates the share of variation due to real differences between studies. Roughly: under 40% may not matter much; 50-90% is substantial; over 75% is considerable. These bands overlap on purpose: judge in context.
- High heterogeneity means a single pooled number may hide important differences. Look for **subgroup** or **sensitivity analyses** that explain it (different doses, populations, risk of bias).
- **Fixed-effect** models assume one true effect; **random-effects** models allow the true effect to vary between studies and give wider CIs.

> **Note:** A **funnel plot** that looks lopsided suggests small negative studies are missing, often a sign of publication bias. It's unreliable with fewer than about 10 studies.

## GRADE: how sure are we?

GRADE rates certainty of evidence for each outcome as **high, moderate, low or very low**.

- Randomized trials start high; observational studies start low.
- **Rate down** for risk of bias, inconsistency, indirectness, imprecision and publication bias.
- **Rate up** (observational evidence) for a large effect, a dose-response gradient, or when plausible confounding would have reduced the effect seen.

> **Tip:** Read the "Summary of findings" table first. It gives absolute effects per 1,000 patients with a certainty rating, which is what you need at the bedside.

## Go deeper

- Session: [Systematic reviews and meta-analysis](#/series/systematic-reviews)
- Lesson: [Statistics you will actually use](#/research/stats)
- Lesson: [Appraising a randomized trial](#/evidence/trials)
- [Practice questions on evidence](#/evidence/quiz)
