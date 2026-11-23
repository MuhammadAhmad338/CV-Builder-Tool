"use client";
import Link from "next/link";
import { useState } from "react";
import { useCV } from "./CVProvider";
import CVPreview from "./builder/CVPreview";
import { TemplateId, strictAtsTemplates } from "@/lib/cv-types";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";

type Category = "All" | "ATS" | "Professional" | "Modern" | "Creative" | "Simple";
const templates:{id:TemplateId;name:string;category:Exclude<Category,"All">;description:string}[]=[
  {id:"ats",name:"ATS Friendly",category:"ATS",description:"A focused single-column layout built for reliable parsing and clear scanning."},
  {id:"modern",name:"Modern",category:"Modern",description:"Crisp typography, subtle color, and a polished contemporary structure."},
  {id:"classic",name:"Classic",category:"Simple",description:"A timeless, refined layout ideal for corporate and traditional industries."},
  {id:"executive",name:"Executive",category:"Professional",description:"Confident navy details and strong hierarchy for senior and leadership roles."},
  {id:"minimal",name:"Minimal",category:"Simple",description:"Generous whitespace and quiet typography that keeps attention on your work."},
  {id:"creative",name:"Creative",category:"Creative",description:"A distinctive coral accent and expressive layout for design-led careers."},
  {id:"swiss",name:"Swiss",category:"Modern",description:"Precise grid-inspired typography with bold red details and exceptional clarity."},
  {id:"compact",name:"Compact",category:"ATS",description:"A space-efficient layout designed to present extensive experience cleanly."},
  {id:"elegant",name:"Elegant",category:"Professional",description:"Sophisticated plum accents and graceful typography for a refined impression."},
  {id:"meridian",name:"Meridian",category:"Professional",description:"A calm teal identity with balanced structure for experienced specialists."},
  {id:"ledger",name:"Ledger",category:"Professional",description:"Strong navy framing and disciplined rules for finance and corporate roles."},
  {id:"bloom",name:"Bloom",category:"Creative",description:"Soft sage and rose details bring warmth to a clear professional layout."},
  {id:"onyx",name:"Onyx",category:"Simple",description:"Bold monochrome typography creates a sharp, confident first impression."},
  {id:"pulse",name:"Pulse",category:"Creative",description:"Energetic violet and amber accents for ambitious modern candidates."},
  {id:"horizon",name:"Horizon",category:"Modern",description:"A fresh blue banner and airy spacing for technology and product careers."},
  {id:"aurora",name:"Aurora",category:"Creative",description:"A soft gradient-inspired palette for designers, marketers, and storytellers."},
  {id:"saffron",name:"Saffron",category:"Modern",description:"Warm golden rules bring energy to a structured, highly readable layout."},
  {id:"hunter",name:"Hunter",category:"Professional",description:"Deep green details create a grounded, confident style for specialist roles."},
  {id:"slate",name:"Slate",category:"Simple",description:"Cool gray typography and disciplined spacing for a calm, credible presentation."},
  {id:"editorial",name:"Editorial",category:"Professional",description:"A refined serif-led design with magazine-inspired hierarchy and restraint."},
  {id:"cobalt",name:"Cobalt",category:"ATS",description:"Clear blue section markers add personality while preserving ATS-safe structure."},
  {id:"clarity",name:"Clarity",category:"ATS",description:"Bold black headings, standard section names, and plain-text skills for top parsing accuracy."},
  {id:"scholar",name:"Scholar",category:"ATS",description:"A traditional serif résumé with a centered header, ideal for academia, law, and government roles."},
  {id:"precision",name:"Precision",category:"ATS",description:"Navy text accents over a strict single-column structure for engineering and consulting roles."},
  {id:"keystone",name:"Keystone",category:"ATS",description:"Double-ruled charcoal headings give a strong, scannable hierarchy that parsers read reliably."},
  {id:"metro",name:"Metro",category:"ATS",description:"A dense, parser-friendly layout that fits a long career onto fewer pages."},
  {id:"sterling",name:"Sterling",category:"ATS",description:"Burgundy serif headings over a clean sans body, for polished ATS-safe applications."},
];
const categories:Category[]=["All","ATS","Professional","Modern","Creative","Simple"];

export default function TemplateGallery(){
  const{data,setData}=useCV(); const[category,setCategory]=useState<Category>("All");
  const visible=category==="All"?templates:templates.filter(t=>t.category===category);
  return <><div className="template-filters" aria-label="Filter CV templates">{categories.map(item=><button key={item} className={category===item?"active":""} onClick={()=>setCategory(item)}>{category===item&&<Check size={13}/>} {item}</button>)}</div><div className="template-grid">{visible.map(t=><article className="template-card" key={t.id}><div className="template-mini"><CVPreview data={{...data,template:t.id}}/></div><div className="template-info"><div className="template-title-row"><h2>{t.name}</h2><span>{t.category}</span></div>{strictAtsTemplates.has(t.id)&&<span className="template-ats-badge"><ShieldCheck size={12}/> ATS-optimized</span>}<p>{t.description}</p><Link href="/builder" className="button" onClick={()=>setData(d=>({...d,template:t.id}))}>Use this template <ArrowRight size={15}/></Link></div></article>)}</div></>;
}
