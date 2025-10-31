import { useContext } from "react";
import { ApplicationContext } from "../context/application-context";

export function useApplication(){
    const context=useContext(ApplicationContext)
    return context
}