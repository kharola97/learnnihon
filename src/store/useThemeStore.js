import {create} from "zustand"
import {persist}  from "zustand/middleware"

const useThemeStore = create(
    persist(
        (set) => ({
            dark:false,
            toggleDark : ()=> set((state) => ({dark : !state.dark})),
        }),
        {
            name:"theme-storage"
        }
    )
)

export default useThemeStore