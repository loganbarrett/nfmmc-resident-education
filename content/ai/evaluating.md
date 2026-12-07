# Judging AI tools and products

Every employer you interview with will be buying or using AI: scribes, inbox tools, risk scores, sepsis alerts, imaging reads. Knowing how to judge them makes you a safer doctor and a more useful colleague.

## Two kinds of AI in clinical care

- **Generative tools** that write or summarize (scribes, inbox drafts, chart summaries). The questions are about accuracy, privacy and time saved.
- **Predictive tools** that give a score or alert (sepsis, deterioration, readmission risk, no-show prediction, imaging findings). These are diagnostic tests, and you judge them the same way.

## Judging a predictive tool like a diagnostic test

| Question | Why it matters |
|---|---|
| **What was it trained and tested on?** | A model trained in one health system can perform worse in another with different patients, documentation habits or equipment. |
| **Was it tested externally?** | Performance in the developer's own data is usually better than elsewhere. Look for validation in an independent setting. |
| **How good is it?** | The *AUROC* (area under the ROC curve) shows how well it ranks patients from 0.5 (chance) to 1.0. But also ask for sensitivity, specificity and positive predictive value at the threshold actually used. |
| **Is it calibrated?** | If it says 20% risk, do about 20% of those patients have the outcome? |
| **What happens with the alert?** | Too many false alarms cause *alert fatigue*, and people stop responding. |
| **Does it improve outcomes?** | Accuracy isn't benefit. Few tools have trials showing patients do better. |

### A cautionary example

A widely used proprietary sepsis prediction model was checked by independent researchers at one large health system (Wong and colleagues, *JAMA Internal Medicine*, 2021). Its performance was much lower than the developer had reported. It missed about two-thirds of sepsis cases while alerting on nearly one in five hospitalized patients. External validation matters.

## Bias

AI learns from past data, so it can repeat past unfairness.

- **Proxy bias:** A widely used algorithm to find patients for extra care management used past *health costs* as a stand-in for *health needs*. Because less money had been spent on Black patients with the same illness burden, the algorithm underestimated their needs (Obermeyer and colleagues, *Science*, 2019).
- **Representation:** A dermatology model trained mostly on light skin may perform worse on dark skin.
- **Language and documentation:** Tools working from notes can perform differently for patients with limited English or less documentation.

Ask: **was performance checked separately for different groups**, and by how much does it differ?

## Questions to ask a vendor or employer

1. What data was the tool trained on, and has it been tested in patients like ours?
2. What's its sensitivity, specificity and PPV at the threshold we'll use? How many alerts per day will that be?
3. Has performance been checked by race, sex, age and language?
4. Where does patient data go? Is there a business associate agreement? Is our data used to train it?
5. How is performance monitored after go-live, and who fixes it when it drifts?
6. Is it FDA-cleared, and for what exactly?
7. Who is responsible when it's wrong, and how do clinicians report errors?
8. For scribes and writing tools: how often are errors found in drafts, and what kinds?

## Reporting guidelines for AI studies

When you read an AI paper, check it against the right guideline: **TRIPOD+AI** for prediction models, **CONSORT-AI** for trials of AI interventions, and **SPIRIT-AI** for their protocols. Missing items (no external validation, no calibration, no subgroup results) are warning signs.

## In your job search

Ask how the practice uses AI and how it has changed the work: inbox volume, note time, expectations about visits per day. A scribe that saves an hour can be good for you, or can just become an expectation to see more patients. Both are worth knowing before you sign.

## Go deeper

- Session: [Judging AI tools and products](#/series/ai-tools)
- Lesson: [Statistics you will actually use](#/research/stats) (sensitivity, specificity, predictive values)
