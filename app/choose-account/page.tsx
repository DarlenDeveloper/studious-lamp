"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft2 as ArrowLeft, ArrowRight2 as ArrowRight, Building as Building2, TickCircle as Check, ShieldTick as ShieldCheck, UserSquare as UserRound } from "iconsax-react";
import Logo from "../components/Logo";

const roles = [
  {id:"admin", icon:Building2, title:"UIA Administrator", desc:"Access an organisation-wide overview of investor cases, facilitator workloads, agency performance, escalations and platform activity.", user:"David Kato", role:"UIA Administrator", items:["View all investor cases","Monitor onboarding performance","Manage facilitator workloads","Review risks and escalations"]},
  {id:"facilitator", icon:UserRound, title:"Case Facilitator", desc:"Manage assigned investor cases, daily tasks, documents, agency requests, deadlines and progress updates.", user:"Sarah Nakato", role:"Case Facilitator", items:["View assigned investor cases","Manage daily tasks","Track required documents","Follow up with agencies"]}
];

export default function ChooseAccount(){
 const router=useRouter(); const [selected,setSelected]=useState(""); const [loading,setLoading]=useState(false);
 function go(){ if(!selected)return; localStorage.setItem("uia-role",selected); setLoading(true); setTimeout(()=>router.push(`/${selected}/dashboard`),850); }
 if(loading)return <main className="loading-page"><Logo/><div className="loader"><span/><span/><span/></div><h2>Preparing your workspace…</h2><p>Loading your illustrative demonstration data</p></main>;
 return <main className="choose-shell"><header><Logo/><div className="demo-badge"><span/> Demo environment</div></header><section className="choose-head"><button className="back" onClick={()=>router.push("/")}><ArrowLeft/> Back</button><div className="eyebrow center"><span/> ROLE SELECTION</div><h1>Choose your account type</h1><p>Select a demonstration role to explore the appropriate UIA workspace.</p></section><div className="role-grid">{roles.map(r=><article key={r.id} tabIndex={0} className={`role-card ${selected===r.id?"selected":""}`} onClick={()=>setSelected(r.id)} onKeyDown={e=>e.key==="Enter"&&setSelected(r.id)}><div className="selected-check"><Check/></div><div className="role-icon"><r.icon/></div><h2>{r.title}</h2><p>{r.desc}</p><ul>{r.items.map(x=><li key={x}><Check/> {x}</li>)}</ul><div className="demo-user"><div className="avatar">{r.user.split(" ").map(x=>x[0]).join("")}</div><div><small>DEMO USER</small><b>{r.user}</b><span>{r.role}</span></div></div></article>)}</div><div className="choose-action"><button className="primary big" disabled={!selected} onClick={go}>Continue to workspace <ArrowRight/></button><span><ShieldCheck/> No password or personal information required</span></div></main>
}
