"use client";
import { PDFDownloadLink } from "@react-pdf/renderer"; import { Download, LoaderCircle } from "lucide-react"; import { useCV } from "@/components/CVProvider"; import CVPdf from "./CVPdf";
export default function PdfButton(){const{data}=useCV();return <PDFDownloadLink document={<CVPdf data={data}/>} fileName={`${data.personal.fullName||"my-cv"}.pdf`} className="button builder-download">{({loading})=>loading?<><LoaderCircle className="spin" size={16}/>Preparing</>:<><Download size={16}/>Download PDF</>}</PDFDownloadLink>}
