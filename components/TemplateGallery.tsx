"use client";
import Link from "next/link"; import { ArrowRight } from "lucide-react"; import { useCV } from "./CVProvider"; import CVPreview from "./builder/CVPreview"; import { TemplateId } from "@/lib/cv-types";
const templates:{id:TemplateId;name:string;description:string}[]=[
  {id:"ats",name:"ATS Friendly",description:"A focused single-column layout built for reliable parsing and clear scanning."},
  {id:"modern",name:"Modern",description:"Crisp typography, subtle color, and a polished contemporary structure."},
  {id:"classic",name:"Classic",description:"A timeless, refined layout ideal for corporate and traditional industries."},
  {id:"executive",name:"Executive",description:"Confident navy details and strong hierarchy for senior and leadership roles."},
  {id:"minimal",name:"Minimal",description:"Generous whitespace and quiet typography that keeps attention on your work."},
  {id:"creative",name:"Creative",description:"A distinctive coral accent and expressive layout for design-led careers."},
  {id:"swiss",name:"Swiss",description:"Precise grid-inspired typography with bold red details and exceptional clarity."},
  {id:"compact",name:"Compact",description:"A space-efficient layout designed to present extensive experience cleanly."},
  {id:"elegant",name:"Elegant",description:"Sophisticated plum accents and graceful typography for a refined impression."},
];
export default function TemplateGallery(){const{data,setData}=useCV();return <div className="template-grid">{templates.map(t=><article className="template-card" key={t.id}><div className="template-mini"><CVPreview data={{...data,template:t.id}}/></div><div className="template-info"><h2>{t.name}</h2><p>{t.description}</p><Link href="/builder" className="button" onClick={()=>setData(d=>({...d,template:t.id}))}>Use this template <ArrowRight size={15}/></Link></div></article>)}</div>}
