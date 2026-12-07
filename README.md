# Resident Education

Teaching site for NFMMC family medicine residents, LECOM students and faculty: research education, the didactics hub, board prep and program information. It is a plain static site (HTML, Markdown and JSON, no build step), so it can be hosted free on GitHub Pages and edited in the browser on GitHub.

The NFMMC portal links to it from its Residency menu.

## Editing (faculty and coordinators)

Every page is a Markdown file in `content/`. To change one on GitHub: open the file, click the pencil, edit, and commit. The site updates within a minute or two.

| To change | Edit |
|---|---|
| A lesson | `content/<section>/<page>.md` |
| The conference schedule | `content/didactics/schedule.json` (date as YYYY-MM-DD, topic, presenter; time, series and link optional) |
| Practice questions | `quizzes/boards.json` or `quizzes/research.json` |
| Menu, page order, new pages | `site.json` |
| The portal's web address | `portal_url` in `site.json` (leave empty until the portal has a permanent address) |

### Markdown you can use

- `# Title`, `## Heading`, `### Smaller heading`
- `- bullet`, `1. numbered`, `- [ ] checklist item` (ticks are saved in the reader's browser)
- `**bold**`, `*italic*`, `` `code` ``, `[link text](https://...)`
- Links inside the site: `[Study designs](#/research/designs)`; to the portal: `[New Submission](portal:/#submit)`
- Tables with `| a | b |` rows
- Callouts: start a `>` quote with `**Note:**`, `**Tip:**`, `**Caution:**` or `**To fill in:**`

### Adding a practice question

Add an object to the `questions` list:

```json
{
  "id": "short-unique-id",
  "topic": "Preventive care",
  "stem": "The question.",
  "choices": ["A", "B", "C", "D", "E"],
  "answer": 1,
  "explanation": "Why the answer is right (and the others are not).",
  "source": "Guideline or paper, with year"
}
```

`answer` counts from 0, so `1` means the second choice. Have a second faculty member check medical content before it goes live.

## Rules

- **This site is public. No patient information, ever**: no names, dates of service, photos, MRNs or case details that could identify someone.
- No copyrighted question-bank items, slides or articles copied in. Link to them instead.
- Medical content must cite its source and be reviewed at least once a year.

## Running it on your own computer

```bash
python3 -m http.server 8095
```

then open http://localhost:8095. (Opening `index.html` straight from disk won't work, because the browser blocks loading the page files.)
