import type { ReactNode } from "react"
import "./style.css"

export type HeaderContainerProps = {
    children : ReactNode
}
export const HeaderContainer = (props: HeaderContainerProps) => {
    return <div className="header">
        {props.children}
    </div>
}

export type HeaderTitleProps = {
    children : string
}
export const HeaderTitle = (props: HeaderTitleProps) => {
    return <h1>{props.children}</h1>
}

export type HeaderActionsProps = {
    children : ReactNode
}
export const HeaderActions = (props: HeaderActionsProps) => {
    return <div>
        {props.children}
    </div>
}

export type HeaderUserProps = {
    uri: string
}
export const HeaderUser = (props: HeaderUserProps) => {
    return <img src={props.uri}/>
}

