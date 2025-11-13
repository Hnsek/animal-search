import type { ReactNode } from "react";
import { QueryProvider } from "./query-client";

const providers = [
    QueryProvider
]

type ProvidersProps = {
    children: ReactNode
}
export default ({children} : ProvidersProps) => {
    return providers.reduce((currentProviders, Provider) => {
        return <Provider>
            {currentProviders}
        </Provider>
    }, children)
}