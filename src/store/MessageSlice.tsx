import { configureStore, ConfigureStore } from "@reduxjs/toolkit"
import { MassageSlice} from "./MassageSlice"

export const store = configureStore({
    reducer:MassageSlice.reducer
})