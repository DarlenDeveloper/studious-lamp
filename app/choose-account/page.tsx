"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft2 as ArrowLeft, ArrowRight2 as ArrowRight, Building as Building2, TickCircle as Check, ShieldTick as ShieldCheck, UserSquare as UserRound } from "iconsax-react";
import Logo from "../components/Logo";

const roles = [
  {id:"admin", icon:Building2, title:"UIA Administrator", desc:"View and manage the full investment operation."},
  {id:"facilitator", icon:UserRound, title:"Case Facilitator", desc:"Manage assigned investor cases and tasks."}
];

export default function ChooseAccount(){
 const router=useRouter(); const [selected,setSelected]=useState(""); const [loading,setLoading]=useState(false);
 function go(){ if(!selected)return; localStorage.setItem("uia-role",selected); setLoading(true); setTimeout(()=>router.push(`/${selected}/dashboard`),850); }
 if(loading)return <main className="loading-page"><Logo/><div className="loader"><span/><span/><span/></div><h2>Preparing your workspace…</h2><p>Loading your illustrative demonstration data</p></main>;
 return <main className="choose-shell"><header><Logo/><div className="demo-badge"><span/> Demo environment</div></header><section className="choose-head"><button className="back" onClick={()=>router.push("/")}><ArrowLeft/> Back</button><div className="eyebrow center">ROLE SELECTION</div><h1>Choose your account type</h1><p>Pick a role to continue.</p></section><div className="role-grid">{roles.map(r=><button key={r.id} type="button" aria-pressed={selected===r.id} className={`role-card ${selected===r.id?"selected":""}`} onClick={()=>setSelected(r.id)}><div className="role-icon"><r.icon/></div><div className="role-copy"><h2>{r.title}</h2><p>{r.desc}</p></div><div className="selected-check"><Check/></div></button>)}</div><div className="choose-action"><button className="primary big" disabled={!selected} onClick={go}>Continue <ArrowRight/></button><span><ShieldCheck/> No password required</span></div></main>
}
