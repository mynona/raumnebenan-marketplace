# five-whys

Reduces uncertainty about something that was raised with the "5 Whys" technique described at [raumnebenan.de/reader/toolbox/five-whys](https://www.raumnebenan.de/reader/toolbox/five-whys/) (Sakichi Toyoda, popularised by Taiichi Ohno).

Use it when you are **unsure what is really behind something**: why a problem occurs, what someone needs behind a request, why a requirement exists, or what explains an unexpected observation. The skill asks one "Why?" at a time, each question built on your previous answer, and helps you separate **wants from needs**, **causes from symptoms**, and **facts from assumptions**. It ends with a Markdown table of the questions and answers. The result is not a proven root cause or need but a concrete **assumption**, the starting point for further exploration.

## Usage

```text
/raumnebenan:five-whys <what was raised: problem, request, requirement or observation>
/raumnebenan:five-whys Use only <path/to/notes.md>.
```

The skill first confirms **what was raised**, its **type** (problem, request, requirement or decision, observation), and a proposed short **name** (it becomes the folder name) in one step; if your request already contains them, you only press accept. Then it asks "Why?" up to five times. Each round is **one question and one free-text answer**: the skill itself works out the kind (want, need, cause, constraint, symptom) and the evidence tag (fact or assumption) and shows them with the next question. At the end you see the chain once and can correct kinds or tags in one reply. Reply "stop" or "don't know" at any time.

## Interview behaviour

- One question per round; each question builds on your previous answer.
- The chain **ends early** when no further "Why?" makes sense: a need or an unchangeable constraint is reached, you don't know, an answer repeats an earlier one, or a cause backed by evidence is reached that the team can explore directly. Five is a maximum, not a target; the skill goes further only while the answer is still a want or a symptom.
- A want is never the end of the chain: the skill keeps asking until the answer is a need or a cause.
- A restated symptom, a solution in disguise, a blamed person, or a skipped step is challenged once, inside the next "Why?" question.
- **Biases are handled inside the method.** The skill knows the cognitive biases that most often bend a chain (confirmation, anchoring, hindsight, blaming people, a story that fills gaps, and others, kept in `resources/cognitive-biases.md`). It never asks you about biases. When an answer shows a concrete signal, the next "Why?" is simply worded so that the answer must bring evidence, an alternative, or the missing view. The probes that mattered, and any bias signals noticed but not probed (as things to check), are listed in the "Bias watch" section of the file and in "Further exploration".
- "Don't know" is a valid answer and becomes an explicit evidence gap, never an invented cause.
- If an answer names several causes or needs, you pick one for this chain; the others are listed to explore in another run.

## Output

One chain per starting point, saved to `.rn/discovery/five-whys/<id>/five-whys.md` in the workspace root (or in a folder you name). The ID is the kebab-case form of the name. Existing files receive a new `-vN` revision, never an overwrite. Template: `templates/five-whys.md`; bias reference for the facilitator: `resources/cognitive-biases.md`. There is no visualization.

| # | Question | Answer | Kind | Evidence |
|---|---|---|---|---|
| 1 | Why do customers want a dark mode? | They use the app in the evening. | cause | source |
| 2 | Why does the evening use matter? | The bright screen strains their eyes. | cause | assumption |
| 3 | Why does that strain matter? | They want to read comfortably at night. | need | assumption |
| … | … | … | … | … |

Plus the **result** (root-cause or underlying-need assumption, and want and need side by side for a request), **other causes or needs to explore**, **further exploration** (what to collect, who explores it), a **bias watch** (probes that mattered), and short **facilitation notes**.

## Principles

- **Causes and needs, not symptoms and wants.** The chain digs deeper with every question instead of restating what was raised.
- **Assumptions stay assumptions.** The last answer is always tagged as an assumption until it is checked, ideally with a second person who may answer differently.
- **Nothing invented.** No facts, numbers, causes, needs, or people beyond your answers; the chain cannot go further than what you know, and gaps are shown.
- **Explore before acting.** The skill names how to check the result; it does not propose solutions.

## Next step

Check the result with the named evidence, then act on the root cause or need. For something concerning an existing product, continue with the `generate-opportunity-canvas` skill.
