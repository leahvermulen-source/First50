export const STAGES = ["Sourced","Screen","Interview","Offer","Hired","Closed"];
export const BASE_HEADCOUNT = 12;
export const TEAM_GOAL = 50;
export const KEY = "first50-demo-v1";
export const id = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+Math.random().toString(36).slice(2);
export const today = () => {const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
const relative = n => {const d=new Date();d.setDate(d.getDate()+n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
export function seed(){
  return {
  roles:[
  {id:"r1",title:"Platform Engineer",team:"Engineering",owner:"Avery · CTO",priority:"High",outcomes:"Own reliability of the developer platform; improve CI/CD latency; collaborate on observability.",skills:"Distributed systems, CI/CD, debugging, technical communication"},
  {id:"r2",title:"Developer Advocate",team:"Growth",owner:"Morgan · CEO",priority:"High",outcomes:"Build developer-facing examples; improve documentation; translate feedback into product insights.",skills:"Developer education, technical writing, demos, community engagement"},
  {id:"r3",title:"Operations Generalist",team:"Operations",owner:"Morgan · CEO",priority:"Medium",outcomes:"Build repeatable hiring workflows; coordinate vendors; establish a lightweight operating cadence.",skills:"Project ownership, communication, process design, prioritization"}
  ],
  candidates:[
  {id:"c1",name:"Sam Rivera",role:"r1",stage:"Interview",owner:"Avery",next:"Panel interview",due:relative(1)},
  {id:"c2",name:"Jo Chen",role:"r1",stage:"Screen",owner:"Avery",next:"Confirm screen availability",due:relative(-1)},
  {id:"c3",name:"Cameron Brooks",role:"r1",stage:"Sourced",owner:"Morgan",next:"Send introduction",due:relative(3)},
  {id:"c4",name:"Taylor Park",role:"r2",stage:"Offer",owner:"Morgan",next:"Follow up on offer",due:relative(0)},
  {id:"c5",name:"Jordan Ellis",role:"r2",stage:"Interview",owner:"Morgan",next:"Schedule portfolio discussion",due:relative(2)},
  {id:"c6",name:"Reese Patel",role:"r3",stage:"Screen",owner:"Morgan",next:"Send role overview",due:relative(1)},
  {id:"c7",name:"Alex Bennett",role:"r3",stage:"Hired",owner:"Morgan",next:"Prepare first week",due:relative(4)},
  {id:"c8",name:"Casey Wells",role:"r1",stage:"Closed",owner:"Avery",next:"",due:""}
  ],drafts:{}};
}
export const isActive = c => !["Hired","Closed"].includes(c.stage);
export function metrics(state, date=today()){
 const active=state.candidates.filter(isActive);
 const hired=state.candidates.filter(c=>c.stage==="Hired").length;
 return {active:active.length,roles:state.roles.length,interviews:active.filter(c=>c.stage==="Interview").length,hired,
  headcount:BASE_HEADCOUNT+hired,attention:active.filter(c=>c.due&&c.due<=date).sort((a,b)=>a.due.localeCompare(b.due)),offers:active.filter(c=>c.stage==="Offer").length};
}
export function filterCandidates(candidates, {role="",stage="",query=""}={}){
  const term=query.trim().toLowerCase();
  return candidates.filter(c=>(!role||c.role===role)&&(!stage||c.stage===stage)&&(!term||[c.name,c.owner,c.next].join(" ").toLowerCase().includes(term)));
}
export function csv(rows,roles){
 const value=x=>{let s=String(x??"");if (/^[\t\r\n ]*[=+\-@]|^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
 return [["Candidate","Role","Stage","Owner","Next step","Due"],...rows.map(c=>[c.name,roles.find(r=>r.id===c.role)?.title??"",c.stage,c.owner,c.next,c.due])].map(row=>row.map(value).join(",")).join("\r\n");
}
const skills = role => (role.skills||"Role-specific expertise, communication, ownership").split(",").map(s=>s.trim()).filter(Boolean);
export function interviewKit(role, context=""){
 const dims=skills(role);
 return `INTERVIEW KIT · ${role.title.toUpperCase()}
Meridian Labs | Structured, evidence-based interview

Role outcomes
${role.outcomes||"Confirm measurable outcomes with the hiring manager."}

45-MINUTE INTERVIEW
05 min — Introduce team and role; explain format.
10 min — Relevant past experience.
20 min — Job-related scenarios and follow-up.
05 min — Candidate questions.
05 min — Next steps and timing.

CONSISTENT QUESTIONS
${dims.map((s,i)=>`${i+1}. Tell us about a project where you demonstrated ${s.toLowerCase()}. What was your role, what trade-offs did you make, and what was the outcome?`).join("\n\n")}
${dims.length+1}. Describe an ambiguous work request. How did you clarify the outcome and prioritize your next actions?

WORK SAMPLE
Ask each candidate to explain how they would approach one of the stated role outcomes using a short fictional scenario. Use the same instructions, time allowance and evaluation criteria for everyone. Offer reasonable accommodations.

SCORECARD — HUMAN COMPLETION
${dims.map(s=>`• ${s}: [Evidence] · [1–4 or not observed]`).join("\n")}
• Ownership and collaboration: [Evidence] · [1–4 or not observed]

1 = insufficient job-related evidence
2 = partial evidence, support required
3 = meets the defined expectations
4 = strong evidence beyond the expectations
Not observed = insufficient information to assess; not a negative rating.

Interviewers record independent evidence before debrief. Avoid speculation about personal characteristics. Hiring manager confirms decision and next steps.
${context?"\nAdditional brief (review before use): "+context:""}`;
}
export function onboardingPlan(role, context=""){
 const outcome=role.outcomes||"Agree on role outcomes with the manager.";
 return `30 / 60 / 90 DAY PLAN · ${role.title.toUpperCase()}
Manager: ${role.owner||"[Manager]"}
Primary role outcomes: ${outcome}

BEFORE DAY ONE
• People Ops — confirm start date, accessibility needs and paperwork.
• IT — prepare equipment, accounts and least-privilege access.
• Manager — assign onboarding buddy and share the first-week schedule.

DAYS 1–30 | Learn & orient
• Week 1: meet team, learn product and customers, review role expectations.
• Week 2: map key systems and stakeholders; complete role-specific training.
• Weeks 3–4: deliver one small reviewed contribution connected to the role outcomes.
• Manager: weekly 1:1; agree on success measures and review initial contribution.

DAYS 31–60 | Own a scoped outcome
• Take responsibility for a clearly scoped project aligned to: ${outcome}
• Document decisions, progress, blockers and feedback.
• Manager: review impact against agreed measures; unblock dependencies.

DAYS 61–90 | Build repeatable impact
• Deliver the scoped project and share a retrospective.
• Identify one improvement in process or customer experience.
• Manager and hire: review progress, learning goals and priorities for the next quarter.

CHECK-IN QUESTIONS
What is unclear? What support would help? What have we learned? What measurable outcome should we focus on next?

${context?"Additional brief (review before use): "+context:"Confirm milestones, resources and ownership with the new hire before sharing."}`;
}
export const COMM_TYPES=["Outreach","Interview invitation","Status update","Offer follow-up","Closure"];
export function communication(role,type,context="",name="[Candidate first name]"){
 const intro=name==="[Candidate first name]"?name:name.trim().split(/\s+/)[0];
 const company="Meridian Labs", title=role.title;
 const templates={
 "Outreach":[`Exploring a ${title} opportunity at ${company}`,`I’m reaching out about our ${title} opening. We’re building a developer infrastructure company, and this role will help us ${(role.outcomes||"deliver meaningful outcomes for developers").replace(/[.]$/,"").replace(/^./,x=>x.toLowerCase())}. Would you be open to a brief introductory conversation? I’d be happy to share more about the team and role.`],
 "Interview invitation":[`Next steps for the ${title} role`,`Thank you for your interest in our ${title} role. We'd like to invite you to an interview to learn more about your experience and share more about our work. Please let us know your availability and any adjustments that would help you participate. We'll confirm the format and timing together.`],
 "Status update":[`An update on your ${title} application`,`Thank you for the time you’ve invested in our process. We’re still working through the next steps and wanted to keep you informed. We expect to follow up by [date]. If the timing changes, we’ll let you know. Please feel free to reach out with questions.`],
 "Offer follow-up":[`Following up on the ${title} offer`,`I wanted to check in and see what questions you have about the offer or the team. We're happy to discuss the details and clarify the timeline. Please let us know what information would be most helpful as you consider your decision.`],
 "Closure":[`An update on the ${title} role`,`Thank you for taking the time to speak with us about the ${title} opportunity. After reviewing the process, we’ve decided not to move forward at this time. We appreciate your interest and the effort you put into the conversation, and wish you well in your search.`]
 };
 const [subject,body]=templates[type]||templates["Status update"];
 return `Subject: ${subject}\n\nHi ${intro},\n\n${body}\n\nWarmly,\n[Sender name]\n${company}${context?"\n\n[Editor note — remove before sending: "+context+"]":""}`;
}
export function buildDraft(kind,role,context="",type="Status update",name){
 if(kind==="interview")return interviewKit(role,context);
 if(kind==="onboarding")return onboardingPlan(role,context);
 if(kind==="communications")return communication(role,type,context,name);
 throw Error("Unknown toolkit");
}
export function aiPrompt(kind,role,context="",type="Status update"){
 const base=buildDraft(kind,role,"",type);
 return `Task: refine the following startup hiring ${kind} draft. Company: fictional developer infrastructure startup.\nRole: ${role.title}\nRole outcomes: ${role.outcomes}\nRole skills: ${role.skills}\nAdditional non-sensitive instructions: ${context||"None"}\n\nMake it concise, practical and specific. Use only the supplied job-related facts. Do not evaluate, rank, recommend or reject candidates; do not infer personal or protected characteristics. Do not add invented facts, dates, offers or promises. Preserve placeholders and human review. For interviews, keep consistent questions and evidence-based scorecard anchors. For onboarding, include clear owners, check-ins and measurable outcomes. For communications, return a draft only, not a decision. Return plain text.\n\nSTARTER DRAFT:\n${base}`;
}
