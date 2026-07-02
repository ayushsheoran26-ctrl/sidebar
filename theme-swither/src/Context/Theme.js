import { createContext } from "react";
import { useContext } from "react";

export const Themecontext=createContext({
    thememode:"light",
    darkmode:()=>{},
    lightmode:()=>{},
})

export const Themeprovider= Themecontext.Provider

export function themeprovider(){
    return useContext (Themecontext)
}