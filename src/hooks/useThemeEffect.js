import { useEffect } from "react";
import useThemeStore from "../store/useThemeStore";


const useThemeEffect = ()=>{
    const dark = useThemeStore((state) => state.dark);
    useEffect(()=>{
        if(dark){
            document.documentElement.classList.add("dark");

        }
        else{
            document.documentElement.classList.remove("dark");
        }
    }, [dark])
}

export default useThemeEffect