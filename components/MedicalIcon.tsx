import ServiceIcon from "./ServiceIcon";
export type IconName="appointment"|"time"|"office"|"doctors"|"clinic"|"directory"|"profile"|"mobile"|"privacy"|"chat"|"help"|"list"|"edit"|"save"|"quote"|"link"|"sync";
export default function MedicalIcon({name,size=38}:{name:IconName;size?:number}){
 return <ServiceIcon name={name} size={size} medical/>;
}
