"use client";
import {createContext,useContext,useState,type ReactNode} from "react";
import Studio from "../../components/studio/Studio";

type Selection={index:number|null;summary:string};
const Choice=createContext<{choice:Selection;update:(value:Selection)=>void}|null>(null);
export function PymeSelection({children}:{children:ReactNode}){
 const [choice,update]=useState<Selection>({index:null,summary:""});
 return <Choice.Provider value={{choice,update}}>{children}</Choice.Provider>
}
export function useChoice(){
 const context=useContext(Choice);
 if(!context)throw Error("Falta PymeSelection");
 return context;
}
export function GuidedBudget(){
 const {choice,update}=useChoice();
 return <div id="orientador">
  <Studio topic="pymes" selectedPlan={choice.index} onProposal={(index,summary)=>update({index,summary})}/>
 </div>
}
