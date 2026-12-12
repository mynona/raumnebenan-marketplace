# Research types and planning guidance

Used by the `plan-research` skill. Read it once before asking the research-type question and before proposing a session length, sample size or email variant.

The plan is **high level**: the research type is a **selection** from the seven types below. Scripts, question maps, tasks and analysis belong to the method itself and are not part of the plan. Do not write them.

Sources: the rules of the raumnebenan.de articles on setting up research, and patterns observed in research plans, interview scripts and guides of several real research projects for each type. The observations are generalised: no company, product, person, tool or link of those projects belongs in an output.

Everything in this file is **guidance**. In a plan it is tagged `(assumption)` unless the user gave it.

## The seven research types

| Type | Choose it when the team wants to learn … | Participants | Typical form |
|---|---|---|---|
| **Friends & Family interview** | how users experienced a **new feature, application or service after they used it for the first time**: the end-to-end experience, remaining pain points, the created value, and whether it is ready for a broader audience | Users who are close to the team and recently used it for the first time; optionally the colleagues who supported them | Remote interview shortly after first use, about one hour at most; a short feedback part plus optional questions about the daily job |
| **Usability testing** | whether users can **complete tasks** with a prototype or the live product, where they struggle, and whether the proposed solution meets their demand | Users who will use the product in the future | Moderated session with small tasks, thinking aloud, then questions about missing features and value |
| **Shadowing** | how users **really work**: how they interact with the application or process in their own context | Users and, if relevant, internal colleagues doing the work | Observation while participants perform real tasks and think aloud (often screen sharing), with questions at the end |
| **Diary study** | how users **really work over time, without a researcher present**: what happens around a specific task in their own context, as the participants themselves record it | Users who perform the specific task during the diary period | Same idea as shadowing, but the participant **shadows themselves**: they make notes or write a diary about a specific task, and the entries are exchanged and discussed in a follow-up interview |
| **Discovery interview** | what users **do, need and try to get done** around a topic or problem space, and why: workflow, tools, pains, gains, working together with others, so that opportunities become visible | Users of a target group or role affected by the topic | Open, semi-structured interview guided by a question map; not a list of questions asked one after another |
| **Persona interview** | **who the users are**: the roles in a target group, their main jobs-to-be-done, needs, emotional and social factors, and their relationship with your organisation, as the basis for **role-based personas** shared across teams | **Job executors**: the people who do the job in their daily work, several per role; not only the decision makers | Open interview of about one hour guided by a question map with a role, job and job-map part, analysed across interviews into one persona per role |
| **Survey** | **how many, how often, how satisfied or how widespread**: usage, adoption, satisfaction (for example a satisfaction score with a "why" question), market or habit questions that interviews cannot answer in numbers | A defined target group, sampled per segment, reached through your own customers, users or an access panel | Short written questionnaire of **5–10 minutes at most**, answered without a researcher; analysed per segment |

Types can be combined, for example a Friends & Family interview with a shadowing part, discovery interviews followed by usability testing, or interviews plus a survey to size what the interviews found. The user decides.

Articles: `usability-testing`, `shadowing`, `research-persona` (for persona interviews).

### Propose a type from the objectives and the participants

The type is asked only after the learning goal and the participants are settled. Match the learning goal first, then check it against who can answer it, then propose the type with a reason that names both, as the default in the question. Also name the second-best option. Never decide for the user.

- "How did users experience X after using it? What pain points remain? Is it ready to scale?" → Friends & Family interview.
- "Can users do the tasks? Does the solution meet their demand?" → Usability testing.
- "What happens in the real work context? How do users really do it?" → Shadowing (a researcher observes).
- "What happens around this task over days or in moments we cannot attend?" → Diary study (participants record it themselves; a follow-up interview discusses the entries).
- "What are users trying to get done around this topic? What do they need? Where are the opportunities?" → Discovery interview.
- "Who are our users? Which roles and jobs-to-be-done do we need to know? Do our teams share one picture of them?" → Persona interview.

- "How many users do this, how often, how satisfied are they, how widespread is the need?" → Survey. A survey measures; it does not explain why. Pair a score question with a "why" question, or follow up with interviews.

A discovery interview explores a **topic** and can stop at insights. A persona interview builds a **shared model of a role** and needs several interviews per role that are analysed together into a persona.

If the objective fits no type, say so and ask the user to choose the closest or to describe another kind.

## Option labels for the research-type question

Use exactly these labels as the options of the type question, so a user who does not know the terms can still choose. Each label names the type and says in plain words what it is.

| Option value | Label shown to the user |
|---|---|
| `friends-family-interview` | Friends & Family interview: feedback from users who just used a new feature, application or service for the first time |
| `usability-testing` | Usability testing: users try small tasks with a prototype or the live product while thinking aloud |
| `shadowing` | Shadowing: you watch users do their real work, usually while they share their screen |
| `diary-study` | Diary study: users note down one specific task themselves, and you discuss the entries in a follow-up interview |
| `discovery-interview` | Discovery interview: an open conversation about what users do, need and struggle with around a topic |
| `persona-interview` | Persona interview: interviews with people in a role about their jobs, needs and context, as the basis for personas |
| `survey` | Survey: a short questionnaire (5–10 minutes) on how many, how often, how satisfied |
| `not-sure` | Not sure: explain the types to me |

## What the type changes in the plan

| Plan section | Friends & Family interview | Usability testing | Shadowing | Diary study | Discovery interview | Persona interview | Survey |
|---|---|---|---|---|---|---|---|
| Scenario | Real case (used it, something was at stake) or first use during the session | Prepared tasks on a prototype or the live product | Real tasks in the participant's own environment | The participant's own real task, documented by themselves | none | none (roles and jobs, not a product) | none |
| Session length | up to about 60 minutes; a short part of about 15 minutes is possible | **60 minutes minimum** (team rule); longer for several tasks | up to about 60 minutes | a diary period plus a follow-up interview of about 60 minutes (the diary period was not observed in the folder: propose it as an assumption) | about 60 minutes | about 60 minutes | **5–10 minutes at most** (team rule; keep it short) |
| Participants per group | 5 short interviews plus 2 deep dives (observed) | not stated; plan per role | not stated; plan per role | not stated; plan per role | not stated; plan per role | at least 5 per role for a generic persona, 7–10 per target group for meaningful data (observed); a test run with one participant first | target responses (n) per segment; observed: 300 per country in a panel survey, about 30–80 per service in a satisfaction survey |
| Material | access to the product, or its test environment | prototype or product link, tasks | access to the product, screen sharing | diary format (notes, form, messages), instructions for the specific task | none; question map | question map with a role, job and job-map part | questionnaire, survey tool, distribution channel |
| Email variant | B | A | A | E | A | F | D |
| Second perspective | colleagues who supported the users | optional | internal users doing the process | optional | optional | internal staff doing the role, as their own role | optional: separate questionnaire for internal users |

## Common to the interview-based types (all except survey)

(For a diary study this applies to the follow-up interview.)

- Remote or on-site; remote needs a video call tool that the participant's company allows, and a test call for several participants from one company.
- A lead interviewer, plus a second interviewer or note taker.
- Recording with consent for transcription, deleted afterwards; confidentiality and anonymisation of inputs.
- Observers are briefed in detail before the session (a guide to participate in fieldwork exists on raumnebenan.de) and pass questions to the lead interviewer, never interrupt.
- Participants are told "we are not testing you; we are here to learn from you", and may stop the session or take a break at any time.

## What a persona interview study adds

Persona research is the widest of the interview types. Observed in a completed persona research programme (generalised):

- **Outside-in.** It starts from the user and their objectives, not from your solution: "What do people in this role want to get done, and why?" Jobs change more slowly than solutions and demographics.
- **Role-based personas, always.** A role-based persona is derived from the main jobs a role performs and is a communication tool that makes users accessible to everyone in the team; it works well for business-to-business users. The kind of persona is therefore not a choice in the plan.
- **Participants are job executors**: the people who use the applications in their daily work. Start from a **persona hypothesis** (an initial grouping by roles) and let the research consolidate the roles into more generic ones.
- **Relationship with your organisation** can be added as a part of the interview: why they are a customer, expectations, gains, obstacles, prior knowledge of the products, their digital environment.
- **Test run first.** Run the interview with one person to test and improve the method; plan at least 5 interviews per role to get a generic persona.
- **Analysis** across all interviews (for example a table with customer type, role, team role, persona, skills, digital toolbox), a draft persona per role, and optionally a co-creation of the persona with a participant. Flag a persona that is not representative of the target group or is derived indirectly.
- **Follow-up use** (decisions the learnings feed): competitive analysis based on the job map, evaluating new services with the personas (for example against a value proposition canvas), planning the roadmap around the main jobs, writing customer-centric user stories, and validating the personas with the onboarding experience of new customers.
- **Effort** has three parts: planning and scheduling, preparing and conducting, analysis. State effort only when the user supplied it.
- **Small participant pool**: coordinate with other teams who approach the same people, so participants are not over-asked.

## What a diary study adds

A diary study is **shadowing without the researcher in the room**. Source: the definition of the research team; the research folder only holds the idea "Diary study – shadowing / day in the life of …", no executed study, so nothing about periods or sample sizes is observed.

- **The participant observes themselves**: they note down, in a diary, what they do, see and feel around **one specific task**, as it happens.
- **A follow-up interview** exchanges the diary: the entries are the prompts, and the researcher asks about what happened and why.
- **Choose it over shadowing** when the task happens over days, at unpredictable moments, or when a researcher would disturb it. Shadowing shows more detail live; a diary shows more occasions, but through the participant's own eyes.
- **Plan**: the specific task, the diary period (start and end), the entry format (notes, form, messages), how participants get support and reminders during the diary, the date of the follow-up interview.
- **Watch**: effort for participants (keep it small), incomplete diaries and drop-out (plan backup participants), and confidentiality of entries (they are research data).

## What a survey adds

Observed in a service satisfaction survey and a market survey (generalised):

- **Target group and sample first**: define who counts (for example a role, a customer status, an age range), the target number of responses per segment, and the segments you will compare (for example markets or services).
- **One score question plus "why"**: a satisfaction score ("How satisfied are you with our <service>?") followed by "Why did you give this score? What can we improve and what do you miss?" and "What did you particularly like?". Keep the standard wording when you want to compare with industry benchmarks; note any deviation.
- **Score calculation** for a promoter-based score: promoters (9–10), passives (7–8), detractors (0–6); score = (promoters − detractors) ÷ all responses × 100. State that you use it only if the user wants it.
- **Document the methodology**: how the survey was set up, how participants were reached, the field period, the length. Results are hard to interpret without it.
- **Follow-up actions**: low scores trigger follow-up with the responsible unit and follow-up calls with users to understand the pain point. A regular, shared process is better than a one-off per feature.
- **Keep it short**: a survey takes no longer than **5–10 minutes** to answer. Longer questionnaires lower the response and the quality of answers; cut questions instead of extending the time. If the objective needs more, plan interviews instead or in addition.
- **Reach**: your own customers or users (mind consent and anonymity), or an online access panel; a field phase with a start and an end date.
- There is no interviewer and no per-participant schedule. The scheduling plan becomes a **fieldwork plan** per segment: target responses, channel, field period, reminders.

## Typical planning values (observed, not rules)

| Item | Observed value |
|---|---|
| Gap between interviews | at least 25–30 minutes (article rule); longer for remote sessions |
| Early-access period before a feedback call | about one week |
| Scheduling window offered to participants | about two weeks |
| Backup participants | always plan some |
| Analysis | plan time for analysis and documentation (raw data, presentations) |
| Order of groups | for example external users first, internal users afterwards |

Never present these as facts about the user's research. Propose them as `(assumption)`.

## Recurring plan content

- **Objective**: leading research questions, a secondary objective or side task, expected outcomes. Recurring expected outcomes: honest general feedback (quotes), pain points not discovered or expected, better understanding of jobs-to-be-done.
- **Participants**: segments or roles, selection criteria (first-time users, used before, recent users), which language they must speak, and per role the **assumed user wants**, written down before the research.
- **Stakeholders**: grouped by organisation or team, split into **involve** and **keep informed**.
- **Timeline**: research window, order of groups, outcomes date.
- **Resources**: interviewer, second interviewer or note taker, video call tool, recording equipment, language.
- **Risks and challenges** that recur: delays in scheduling, connection problems in remote calls (pain points are harder to detect without direct interaction), smaller sample than expected, language issues, participants who cannot make it.
- **Participant pool**: when suitable participants are few, several teams approach the same people. Name who else may research with the same group and coordinate, so participants are not over-asked.

## Email guidance

Adjust every email to the research. Rules from the raumnebenan.de templates:

- **Why it matters to them comes first.** People take part when they see that the topic **affects them** (stake) and that their input **can change something** (impact). Every invitation and reminder says both, in the participant's terms, before it says what you ask of them:
  - *Stake*: why the topic matters to this person (their daily work, their tools, their customers, what they depend on).
  - *Impact*: what their input can really influence (what the team will decide or improve), and, if the team plans it, that you will tell them what changed.
  - Use only what the user stated. Name an influence that is real and proportionate; never promise a change the team cannot make, never flatter, never pressure.

- Say what you ask of them in the participant's words and without revealing hypotheses.
- Name the product, platform or topic as participants know it.
- **Online call**: name the tool (for example Microsoft Teams), say whether **screen sharing** is involved and what participants will be asked to share, and state the **duration** clearly, in minutes, as a visible line. Do the same in the confirmation. On-site: name the place instead of the tool.
- State the language and the scheduling window.
- **Friends & Family interview** (variant B): participants already used the feature, or receive early access first. Say which; for early access explain how to find it, that there is no time limit for trying it, and that a feedback call follows.
- **Usability testing, shadowing, discovery interview** (variant A): invite to a session; for a discovery interview ask about their job, daily workflow and challenges (the topic is them, not your product), for shadowing say that you observe how they work and ask them to log in and share the screen, for usability testing say that they will try small tasks.
- **Persona interview** (variant F, only when a persona interview is selected): two steps. The first email only secures buy-in: stake, impact, that you want to learn about their job, tasks, challenges and daily workflow, that the persona describes a role and not them personally, duration and format, a reply date and time slots. The details (date, time with time zone, tool, what will be covered, that no preparation is needed) follow with the confirmation. Reminder as usual.
- **Diary study** (variant E): besides stake and impact, say what task they note down, over which period, in which format, how much effort it takes, and that a follow-up interview discusses the entries.
- **Survey** (variant D): say why the survey matters to them and what the answers will influence, how long it takes, the deadline, that answers are anonymised, and how to access it.
- **Pre-aligned by a contact** (variant C): when a colleague who knows the participant (for example an account or relationship manager) already asked for their interest, thank them for the interest and ask for the name and contact of the person who can take part.
- Reminder: short, repeat the value of their first-hand input and the open question for time slots.
- Confirmation: date, time **with time zone**, duration (a short buffer can be added), tool, screen sharing, who joins from your side, what will be covered, what to prepare (access, screen sharing), that information is kept confidential and anonymised, how to reschedule.
- Mention recording only if recording is planned, together with its purpose and deletion.
- Mention an incentive only if the user named one.
