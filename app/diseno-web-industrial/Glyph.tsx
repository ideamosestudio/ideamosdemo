import ServiceIcon from "../../components/ServiceIcon";

const symbols={
 search:"search",ai:"ai",phone:"phone",chat:"chat",trust:"trust",
 grid:"catalog",scope:"layers",price:"price",settings:"settings"
} as const;
export default function Glyph({icon}:{icon:keyof typeof symbols|"check"}){
 if(icon==="check")return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>;
 return <ServiceIcon name={symbols[icon]} size={24}/>;
}
