import { createContext, useState } from "react";

export const ApplicationContext=createContext(undefined)

export function ApplicationProvider({children}){
    const[appliedJobs,setAppliedJpobs]=useState([])
    const handleStoreApplied = (id) => {
      setAppliedJpobs((prev)=>[...prev,id])
    };
    return(
       <ApplicationContext.Provider value={{appliedJobs,handleStoreApplied}}>
       {children}
       </ApplicationContext.Provider>
    )
}