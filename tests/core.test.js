import test from "node:test";
import assert from "node:assert/strict";
import {seed,metrics,filterCandidates,csv,interviewKit,onboardingPlan,communication,aiPrompt,COMM_TYPES,buildDraft} from "../core.js";
test("seed is independent and fictional dashboard matches pipeline",()=>{
 const s=seed(); const m=metrics(s); assert.equal(m.active,6);assert.equal(m.hired,1);assert.equal(m.headcount,13);assert.equal(m.attention.length,2);assert.equal(m.roles,3);s.candidates.pop();assert.equal(seed().candidates.length,8);
});
test("manual stage update changes metrics",()=>{const s=seed();s.candidates[0].stage="Hired";assert.equal(metrics(s).active,5);assert.equal(metrics(s).headcount,14)});
test("filter by query, role and stage",()=>{const s=seed();assert.equal(filterCandidates(s.candidates,{role:"r1",stage:"Interview"}).length,1);assert.equal(filterCandidates(s.candidates,{query:" jo "}).length,2);assert.equal(filterCandidates(s.candidates,{query:"not present"}).length,0)});
test("CSV quotes correctly and protects common formula starts",()=>{const s=seed();const value=csv([{name:'=1+1',role:'r1',stage:'Screen',owner:'Sam, Jr.',next:'say "hi"',due:''}],s.roles);assert.match(value,/"'=1\+1"/);assert.match(value,/"Sam, Jr\."/);assert.match(value,/"say ""hi"""/)});
test("Interview kit uses role skills and explicit human evidence rubric",()=>{const r=seed().roles[0];const v=interviewKit(r);assert.match(v,/PLATFORM ENGINEER/);assert.match(v,/Distributed systems/);assert.match(v,/HUMAN COMPLETION/);assert.match(v,/Not observed/)});
test("Onboarding covers 30/60/90 and role outcomes",()=>{const r=seed().roles[1];const v=onboardingPlan(r);assert.match(v,/DAYS 1–30/);assert.match(v,/DAYS 31–60/);assert.match(v,/DAYS 61–90/);assert.ok(v.includes(r.outcomes))});
test("Each communication has subject, role and greeting",()=>{const r=seed().roles[2];for(const t of COMM_TYPES){const v=communication(r,t,"","Alex Bennett");assert.ok(v.startsWith("Subject:"));assert.match(v,/Hi Alex,/);assert.ok(v.includes(r.title))}});
test("AI prompt includes guardrails and a placeholder rather than candidate data",()=>{const s=seed();const v=aiPrompt("communications",s.roles[0],"","Outreach");assert.match(v,/Do not evaluate, rank/);assert.match(v,/\[Candidate first name\]/);assert.ok(!v.includes(s.candidates[0].name))});
test("unknown draft kind fails",()=>assert.throws(()=>buildDraft("invalid",seed().roles[0])));
