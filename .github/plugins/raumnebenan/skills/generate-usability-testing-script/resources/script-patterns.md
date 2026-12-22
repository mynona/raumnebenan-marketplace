# Usability testing script patterns

Used by the `usability-testing` skill. Read it once before drafting the flow (round 2) and before writing the script.

Sources: the rules of the raumnebenan.de article `usability-testing` and established practice for moderated usability tests with a prototype or the live product. It describes patterns only; it names no organisation, product, person, tool or link, and none belongs in an output.

Everything in this file is **guidance**.

## Anatomy of a script

| # | Block | Form in the script |
|---|---|---|
| 0 | To do | Short checklist before the session: invitation sent, mockup link tested, agreement ready; always ends with the fixed disclaimer bullet (try the script yourself and adjust the wording before use) |
| 1 | Greetings and basic context | Spoken lines: audio check, thanks, introduction of lead interviewer and note taker |
| 2 | Why are we doing this? | Two spoken lines: early feedback on what, and what the improvements let the participant do |
| 3 | Expectation management | Not everything shown becomes part of the solution; speak openly; session length; ends with "Any questions?" |
| 4 | Confidentiality agreement and recording | Ask consent to record (transcription only, deleted afterwards); mutual confidentiality; anonymisation; hand out and sign |
| 4a | Check before you start | Own section after the confidentiality agreement: invite questions; **turn on voice recording** |
| 5 | Process related questions | Own `### Process related questions` section, first in `## Tasks`. Table "I": first row role and main tasks; the other rows relate to the process and tasks the solution supports (recent experience, tools, optional challenges and inputs); last row the expectation question |
| 6 | Prototype hand-over | Own `###` section "Instructions to the <prototype / application / …>" (shared by blocks 6–8). Link in the chat, participant opens it and shares the screen; fallback: let them control your screen |
| 7 | Prototype briefing | What the first screen is; not everything is clickable (grey or black area shows what is); the **role setup** the participant takes on (company, name) |
| 8 | Task briefing | Small tasks; finish each until you think you are done and say so; **think aloud** with a simple example; **"We are not testing you. We are here to learn from you."**; always followed by "Any questions before we start with the tasks?" before the first task |
| 9 | Scenario tables | **One table per scenario of the application flow**, each under its own `### Task n` heading, holding the tasks of that scenario; see below |
| 10 | Overall impression and priorities | Value questions across the flow: overall impression, benefit, what is missing, "if you could decide on the next top features…" |
| 11 | Closing and thank you | Own `## Closing` section. One closing table; **deliberate pause**; thanks; **turn off recording device** |

## What can be tested

Usability testing needs something **interactive** that can be presented to participants and that they can act on:

- an interactive **mockup** or clickable prototype of the screens (a design-tool prototype is enough),
- a coded prototype,
- a test environment, or the live product.

Static pictures or a slide deck are **not** enough: participants must try tasks. Before the sessions check that:

- the **first screen holds no research data** and can be used to explain what you expect;
- every path of every scenario can be walked through, including the exception paths you want to test;
- elements that are not clickable are limited and known (a visible hint such as a grey or black area shows what can be clicked);
- sample data and labels look realistic, so that participants react to the content and not to placeholders.

## Scenario table anatomy

A **scenario** is one situation the participant is in, with a goal that makes sense on its own (for example "a request needs a correction", "something went wrong", "you check what happened"). It holds one or more **tasks**. **One table per scenario**, not per task.

- **Header row**: scenario number and a short title in participant terms. The first row of the table is the header row.
- **First row**: the **situation** in the second person and read aloud: what has happened and what the participant wants to get done.
- **Then per task, in the order the participant does them**: the **task**, written open-ended with only the minimum information ("Please review the contract document."; a business job in the participant's words, never an instruction about the interface), followed by the questions that belong to it; each row one question or one short group of questions; the interviewer cue in brackets.
- **Mindset label** in the first column of each row: **Expectation** (what do you think you can do here?), **Usage** (the task), **Understanding** (do you read it the way we meant it?), **Value** (how important or helpful is it?).
- Typical order inside one task: Expectation → Usage → Understanding → Value. The first task of a scenario often starts with the Expectation question.
- Typical scenarios of a flow: the main path from start to result; an exception (error, rejection, missing information); a correction or reopening; a second role or hand-over; checking the outcome afterwards.

## Question library by mindset

| Mindset | Typical wording (adapt to the participant's terms) |
|---|---|
| Expectation | "What do you think you can do here?" · "How do you expect it should work?" · "Tell me what you see and what you think you can do here." · "What do you expect will happen if you …?" · "Where would you expect to find …?" |
| Usage | **"How would you do it?"** (the main question; before they act) · "Please <do / check / find / request …>." · "Please go through the whole process until you think you are finished." |
| Understanding | **"What do you think it means?"** (for an icon, status, label or message) · "What do you think happened here?" · "What would you do next?" · "Is everything understandable? Is all the information you need provided?" · "Can you tell us what data you would provide in this field?" (prototype without input) |
| Value | "How important is it to you to …?" · "How would that help you in your daily work?" · "How valuable would it be to see …? Why?" · "Based on your workflow, how often would …?" · "Would you use this if …?" · "If you could decide on the next top features, how important would … be?" |
| Missing | "Is there anything missing for you on this page?" · "Anything else you would expect here?" |

Probes: "Why did you start here?" · "What were you looking for?" · "Why do you think that is?" · "When was the last time you needed …?"

**Keep every question short.** One sentence, one idea, short and to the point (a maximum of 15 words as guideline; what you ask decides); no enumerations, no two questions joined by "and". Split instead of stacking, one question per row:

| Too long | Short, in separate rows |
|---|---|
| "What do you think happened to your items? How clear is it which ones were accepted, why some need changes, and why one ended up in the wrong place?" | "What do you think happened to your items?" · "How clear is it which ones were accepted and why do you think some were not?" · "How understandable was it what to do with the ones that were not accepted?" |

## Interviewer instructions (inline, not spoken)

Stage directions sit **inside the script**, where the interviewer needs them. Families:

- **Session setup**: `[… setup if necessary …]`, turn on voice recording, hand out the confidentiality agreement and get a signature, send the link in the chat.
- **Fallbacks**: `[if issues – let them control your screen]`, turn off video sharing when bandwidth is a problem, hand over to the note taker for technical issues.
- **Prototype limits**: guide through the process where the prototype is limited; "You will not be able to fill in any data, but we would like you to check every input field and tell us what you would provide."
- **Conditional probes**: `(Optional – if participant is not specific enough)`, `(Optional) …`, "If unclear: What do you think it means?", "If yes >> …".
- **Position in the prototype**: `(On the detail page)`, `(End of process – table with …)`, "Please click somewhere in the header to return to the scenarios."
- **Pair interviews**: after a scenario, ask the note taker or observer "<name>, would you like to add something?"
- **Pauses**: "Deliberate pause." before the closing thanks. **7-second rule, always**: after every question count silently to seven before you add, rephrase or move on.
- **Tools**: printed screens or cards, a second prototype option the participant switches to.

From the article (rules for the lead interviewer):

- Give open-ended tasks with only the necessary minimum of information; observe how the participant accomplishes them.
- **Do not answer a question immediately.** Turn it back with the standard questions: **"How would you do it?"** (the main one), **"What do you think you can do here?"**, **"What do you think it means?"** and **"How do you expect it should work?"** (also for a function that is not in the prototype). If you only wanted to know whether something was understood, you may confirm the reply and move on.
- The first screen of the prototype holds no research data yet; use it to explain what you expect.
- **Do not fill pauses: the 7-second rule.** After every question, count silently to seven, keep eye contact, and resist the urge to rephrase, add information or ask the next question. Participants need time to think, and the pause often triggers the most useful remark. This applies to every question of the script, always. In the script it is written once, as the note under `## Tasks`, with the rule to ask "How would you do it?" instead of answering participant questions.
- Repeat that you are not testing the participant.
- Observers pass questions to the lead interviewer and never interrupt.

## Variants

| Variant | What changes |
|---|---|
| **Follow-up round** | The greeting says what happened since last time ("thanks to your input we improved …") and shows the changes; scenario and task questions ask "what do you think about the new …?"; scenarios and task wording stay comparable to the first round |
| **Compare options** | A task asks the participant to switch between option 1 and option 2 and asks which they prefer and why |
| **Concept questions between tasks** | New, not yet elaborated ideas are introduced with one or two sentences and "how important is it to you … how and when would you use it?" |
| **Time structure in the script** | Intro 5 min · warm-up and discovery 15 min · tasks and follow-up 30 min · "What do you think?" 5 min · post-questionnaire 5 min |

## Timing

- 60 minutes minimum for a usability session (team rule); 30–40 minutes were used for one short, focused feature test, with the risk noted.
- Tasks take about **3–6 minutes each**; plan six to eight tasks, grouped in three to five scenarios, for 60 minutes and mark the rest optional.
- Keep at least 25–30 minutes between sessions (more for remote sessions).

## Pitfalls

- A scenario or task that only shows a screen: turn it into a task ("Please check …").
- One table per task: group the tasks that belong to one situation into one scenario table.
- Testing on static pictures: participants can only comment, not act; prepare an interactive mockup.
- A task that names the button, the screen or the path, or tells the participant to click, open or select something ("Please find and use the view button to preview the contract document."): state the business job instead ("Please review the contract document."). Finding the way on their own is what the test measures. Put the expected path in an interviewer-only note after the task.
- A question that contains the hypothesis ("Don't you think the new filter is easier?").
- A long or multi-part question (several sentences, an enumeration, two questions joined by "and"): split it into short questions, one per row.
- More questions than time: cut Understanding questions to the ones that serve a research objective; keep Value questions for the end of the scenario.
- Several questions in one cell without a cue for which one is optional.
