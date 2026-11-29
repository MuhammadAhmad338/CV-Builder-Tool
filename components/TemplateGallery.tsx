"use client";
import Link from "next/link";
import { useState } from "react";
import { useCV } from "./CVProvider";
import CVPreview from "./builder/CVPreview";
import { TemplateId, strictAtsTemplates } from "@/lib/cv-types";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { useI18n } from "./I18nProvider";
import { cvLocale } from "@/lib/i18n";

type Category = "All" | "ATS" | "Professional" | "Modern" | "Creative" | "Simple";
const templates:{id:TemplateId;name:string;category:Exclude<Category,"All">}[]=[
  {id:"ats",name:"ATS Friendly",category:"ATS"},
  {id:"modern",name:"Modern",category:"Modern"},
  {id:"classic",name:"Classic",category:"Simple"},
  {id:"executive",name:"Executive",category:"Professional"},
  {id:"minimal",name:"Minimal",category:"Simple"},
  {id:"creative",name:"Creative",category:"Creative"},
  {id:"swiss",name:"Swiss",category:"Modern"},
  {id:"compact",name:"Compact",category:"ATS"},
  {id:"elegant",name:"Elegant",category:"Professional"},
  {id:"meridian",name:"Meridian",category:"Professional"},
  {id:"ledger",name:"Ledger",category:"Professional"},
  {id:"bloom",name:"Bloom",category:"Creative"},
  {id:"onyx",name:"Onyx",category:"Simple"},
  {id:"pulse",name:"Pulse",category:"Creative"},
  {id:"horizon",name:"Horizon",category:"Modern"},
  {id:"aurora",name:"Aurora",category:"Creative"},
  {id:"saffron",name:"Saffron",category:"Modern"},
  {id:"hunter",name:"Hunter",category:"Professional"},
  {id:"slate",name:"Slate",category:"Simple"},
  {id:"editorial",name:"Editorial",category:"Professional"},
  {id:"cobalt",name:"Cobalt",category:"ATS"},
  {id:"clarity",name:"Clarity",category:"ATS"},
  {id:"scholar",name:"Scholar",category:"ATS"},
  {id:"precision",name:"Precision",category:"ATS"},
  {id:"keystone",name:"Keystone",category:"ATS"},
  {id:"metro",name:"Metro",category:"ATS"},
  {id:"sterling",name:"Sterling",category:"ATS"},
];
const categories:Category[]=["All","ATS","Professional","Modern","Creative","Simple"];

export default function TemplateGallery(){
  const{data,setData}=useCV(); const{dict,locale,href}=useI18n(); const tr=dict.templates; const lang=cvLocale(locale); const[category,setCategory]=useState<Category>("All");
  const visible=category==="All"?templates:templates.filter(t=>t.category===category);
  return <><div className="template-filters" aria-label={tr.filterLabel}>{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{category===item&&<Check size={13}/>} {tr.categories[item]}</button>)}</div><div className="template-grid">{visible.map(t=><article className="template-card" key={t.id}><div className="template-mini"><CVPreview data={{...data,template:t.id}} lang={lang}/></div><div className="template-info"><div className="template-title-row"><h2>{t.name}</h2><span>{tr.categories[t.category]}</span></div>{strictAtsTemplates.has(t.id)&&<span className="template-ats-badge"><ShieldCheck size={12}/> {tr.atsBadge}</span>}<p>{tr.descriptions[t.id]}</p><Link href={href("/builder")} className="button" onClick={()=>setData(d=>({...d,template:t.id}))}>{tr.use} <ArrowRight size={15}/></Link></div></article>)}</div></>;
}
