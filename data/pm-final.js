/* Project Management (MECH 3170) · Final exam, Part 1
   Cards from the practice final, Part 1 (25 multiple-choice questions) and its answer key.
   No chapters: n is the question number on the practice final.
   Registered as "pm/final" (must match the course and exam ids in data/courses.js). */
FC.register("pm/final",(()=>{
/* Cards: {n, q, a, why, wrong (optional multiple-choice options), mis (optional common mistake), chk (optional: verify against notes)}.
   r`…` text can hold equations, lists and new lines; see "Text format" and "Card style" in HOW-TO-ADD.md. */
const r=String.raw;
const D=[
// ---------- Practice final, Part 1 ----------
{n:"1",q:"True or false: projects involve the coordination of independent activities.",a:"False. Project activities are interrelated, not independent.",
why:"The exam asked which statement about projects is not true. The true ones: projects are goal-oriented, have a finite duration, and are typically constrained by resources.\nRef: Practice final answer key"},
{n:"2",q:"Using PERT, what is the estimated duration of an activity with an optimistic time of 5 weeks, a most likely time of 6 weeks and a pessimistic time of 8 weeks?",a:"6.17 weeks.",
wrong:["6 weeks.","6.33 weeks.","5.67 weeks."],
why:r`1. PERT weights the most likely time four times:
\[t_e = \frac{O + 4M + P}{6}\]
2. Substitute the three estimates:
\[t_e &= \frac{5 + 4(6) + 8}{6} \\ &= \frac{37}{6} \approx 6.17\text{ weeks}\]
- \(O\), \(M\), \(P\) = optimistic, most likely and pessimistic times
Ref: Practice final answer key`,
mis:"Answering 6 weeks, which is the most likely time, not the PERT estimate."},
{n:"3",q:"Who should lessons learned be gathered from?",a:"All the stakeholders.",
wrong:["The project manager only.","The team only.","The sponsor only."],
why:"The project manager, the team and the sponsor are all stakeholders, so gathering from the stakeholders covers everyone.\nRef: Practice final answer key"},
{n:"4",q:"Where is a stakeholder's preferred communication method recorded?",a:"The stakeholder register.",
wrong:["The RACI chart.","The stakeholder engagement assessment matrix.","The resource management plan."],
why:"The stakeholder register holds each stakeholder's title, role, contact information, requirements and expectations, engagement, and other details such as how they prefer to be contacted.\nRef: Practice final answer key"},
{n:"5",q:"What is a milestone chart useful for?",a:"Reporting to management and the customer.",
wrong:["EVM calculations.","Showing how activities depend on each other.","Allocating resources to activities."],
why:"It shows only the start and finish dates of the major deliverables. It doesn't show interdependencies.\nRef: Practice final answer key"},
{n:"6",q:"What is the most common precedence relationship in project management?",a:"Finish-to-start.",
wrong:["Start-to-finish.","Start-to-start.","Finish-to-finish."],
why:"The successor can't start until the predecessor finishes. It is the default relationship in the precedence diagramming method (PDM).\nRef: Practice final answer key"},
{n:"7",q:"What kind of organization is Agile project management best suited to?",a:"Highly innovative organizations.",
wrong:["Highly regulated industries.","Organizations that prefer following the plan to adapting to change.","Organizations with fixed, fully known requirements."],
why:"'Agile PM works best in innovative cultures.' It favours adapting to change over following the plan.\nRef: Practice final answer key",
mis:"Calling Agile's phases 'scrums'. The iterative phases are sprints; a scrum is the daily 15-minute meeting."},
{n:"8",q:"What does the cost baseline include?",a:"The project activity estimates plus the [[contingency reserves]].",
wrong:["management reserves","contingency reserves and management reserves","no reserves"],
why:"- Cost baseline = activity estimates + contingency reserves, which the project manager controls.\n- Cost budget = cost baseline + management reserve.\nRef: Practice final answer key",
mis:"Including the management reserve. That gives the cost budget, not the cost baseline."},
{n:"9",q:"What is Validate Scope concerned with?",a:"The [[acceptance]] of deliverables.",
wrong:["correctness","inspection","scheduling"],
why:"Control Quality is about the correctness of deliverables. Validate Scope is a Monitoring and Controlling process, not a Closing one.\nRef: Practice final answer key",
mis:"Mixing it up with Control Quality, which checks correctness."},
{n:"10",q:"What does a schedule performance index (SPI) of 0.76 mean?",a:"The project is [[behind schedule]], progressing at [[76%]] of the planned rate.",
wrong:["ahead of schedule, 124%","behind schedule, 24%","over budget, 76%"],
why:r`\[\text{SPI} = \frac{EV}{PV} = 0.76\]
\(\text{SPI} < 1\) means behind schedule. SPI says nothing about the budget; that is the CPI.
Ref: Practice final answer key`,
mis:"Reading it as over budget. SPI is about schedule; CPI is about cost."},
{n:"11",q:"A project manager reported earned value results to management, then found the figures came from an out-of-date project file. What should they do?",a:"Tell management about the error right away and give them the correct figures.",
wrong:["Warn management to expect changes in the next report.","Quietly use the right figures in the next report.","Tell management the team's data was wrong."],
why:"PMI Code of Ethics: Honesty and Responsibility. Own the mistake, correct it promptly and explain it. Don't hide it or blame others.\nRef: Practice final answer key"},
{n:"12",q:"Airline A costs $800 and is on time 80% of the time. If it's late, you miss a meeting, which costs $2000. What is the EMV of choosing Airline A?",a:"$1200.",
wrong:["$400.","$800.","$1000."],
why:r`1. Airline A is late 20% of the time.
2. Add the expected cost of being late to the fare:
\[\text{EMV}_A &= 800 + 0.20(2000) \\ &= \$1200\]
For comparison, Airline B (fare $400, late 30% of the time):
\[\text{EMV}_B = 400 + 0.30(2000) = \$1000\]
Ref: Practice final answer key`,
mis:"Using the on-time probability, 0.80, instead of the late probability, 0.20."},
{n:"13",q:"True or false: the WBS breaks project deliverables down into work activities.",a:"False. It breaks them down into work packages. Activities come later, in Define Activities.",
why:"The exam asked which statement about a WBS is false. The true ones: a WBS is a deliverable-oriented hierarchical decomposition of the project work, it forms the foundation of the project, and every project should have one.\nRef: Practice final answer key"},
{n:"14",q:"What kind of events do contingency reserves deal with?",a:"Anticipated but uncertain events.",
wrong:["Anticipated and certain events.","Unanticipated and uncertain events.","Unanticipated but certain events."],
why:"They are the 'known unknowns'. Contingency reserves cover identified residual risks and are used at the project manager's discretion. Management reserves cover the 'unknown unknowns'.\nRef: Practice final answer key"},
{n:"15",q:"Which of these is an organizational process asset (OPA)?",a:"The lessons learned database.",
wrong:["The organization's culture.","The political climate.","The stakeholders' risk tolerances."],
why:"It is part of the OPA corporate knowledge base. Culture, political climate and stakeholder risk tolerances are enterprise environmental factors (EEFs).\nRef: Practice final answer key"},
{n:"16",q:"True or false: risks always adversely affect the project.",a:"False. Risks can be threats or opportunities.",
why:"The exam asked which statement about identifying risks is not true. The true ones: identifying risks is iterative; checklists, SWOT analysis, brainstorming and expert judgment help identify them; and a new risk should be analyzed to decide whether it needs a response plan.\nRef: Practice final answer key"},
{n:"17",q:"You work on a project with 8 other team members. How many communication channels are there?",a:"36 channels.",
wrong:["28 channels.","56 channels.","72 channels."],
why:r`1. Count yourself too: \(N = 8 + 1 = 9\).
2. Number of channels:
\[\frac{N(N - 1)}{2} = \frac{9(8)}{2} = 36\]
Ref: Practice final answer key`,
mis:r`Forgetting to count yourself: \(N = 8\) gives 28.`},
{n:"18",q:"What four categories does the PMI Code of Ethics and Professional Conduct use?",a:"[[Responsibility]], [[Respect]], [[Fairness]] and [[Honesty]].",
wrong:["Responsibility, Integrity, Respect, Equality","Respect, Integrity, Truthfulness, Equality","Responsibility, Honour, Respect, Fairness"],
why:"Questions 11 and 20 on the same practice final both apply Honesty and Responsibility.\nRef: Practice final answer key"},
{n:"19",q:"What does having 3 critical paths increase?",a:"It increases the [[project risk]].",
wrong:["project cost","resources needed","ease of management"],
why:"More critical paths mean more zero-float activities, so a delay on any of them delays the project.\nRef: Practice final answer key"},
{n:"20",q:"A project manager who has only managed local teams is offered a project run entirely with global virtual teams. What should they tell the sponsor?",a:"Point out their lack of experience with global virtual teams and discuss the support they would need.",
wrong:["Say their past experience covers it.","Say nothing and learn on the job.","Recommend another project manager."],
why:"PMI Code of Ethics: Honesty and Responsibility. Disclose the gap in experience and plan the support needed.\nRef: Practice final answer key"},
{n:"21",q:"Which process group generally spans the whole project?",a:"Monitoring and Controlling.",
wrong:["Planning.","Executing.","Closing."],
why:"It runs from the start of the project to its finish. In the 8th-edition mapping, the Governance domain also spans the full duration.\nRef: Practice final answer key"},
{n:"22",q:"What are the 3 key project interests in PRINCE2?",a:"[[Business]], [[Supplier]] and [[User]].",
wrong:["Stakeholders, Project Manager, Team","Sponsor, Project Manager, Team","Sponsor, Team, User"],
why:"A PRINCE2 product is built for the User, by the Supplier, for the benefit of the Business.\nRef: Practice final answer key"},
{n:"23",q:"What do the project scope statement, the WBS and the WBS dictionary make up together?",a:"The scope baseline.",
wrong:["The scope management plan.","The project management plan.","The scope description."],
why:"Scope baseline = project scope statement + WBS + WBS dictionary.\nRef: Practice final answer key"},
{n:"24",q:"What does lead mean in scheduling?",a:"The time a successor can [[start before its predecessor finishes]].",
wrong:["be delayed without delaying the project","be delayed without delaying its successor","start after its predecessor finishes"],
why:"The two tasks overlap. The other terms it gets confused with:\n- Total float: how long an activity can be delayed without delaying the project finish.\n- Free float: how long it can be delayed without delaying its successor's early start.\n- Lag: a wait between a predecessor finishing and its successor starting.\nRef: Practice final answer key",
mis:"Confusing lead with float, or with lag."},
{n:"25",q:"A network has five paths from start to finish: D-E-G-H-C, D-F-B, D-F-G-H-C, A-F-B and A-F-G-H-C. The durations are A 14, B 8, C 7, D 6, E 4, F 8, G 8 and H 10. Which is the critical path?",a:"[[A-F-G-H-C]], with a length of 47.",
wrong:["D-E-G-H-C","D-F-B","D-F-G-H-C"],
why:r`The critical path is the longest path. Add up each one:
- D-E-G-H-C: \(6 + 4 + 8 + 10 + 7 = 35\)
- D-F-B: \(6 + 8 + 8 = 22\)
- D-F-G-H-C: \(6 + 8 + 8 + 10 + 7 = 39\)
- A-F-B: \(14 + 8 + 8 = 30\)
- A-F-G-H-C: \(14 + 8 + 8 + 10 + 7 = 47\)
Ref: Practice final answer key`,
chk:"The exam shows this as a network diagram. The paths here are taken from the answer key's list; compare them with the figure in the PDF."}
];
return {D};
})());
