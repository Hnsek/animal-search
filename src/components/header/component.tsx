import type { ReactNode } from "react"
import "./style.css"

export type HeaderContainerProps = {
    children : ReactNode
}
export const HeaderContainer = (props: HeaderContainerProps) => {
    return <div className="header-container">
        <div className="header-content">
            {props.children}
        </div>
        <div className="separator"></div>
    </div>
}

export type HeaderTitleProps = {
    children : string
}
export const HeaderTitle = (props: HeaderTitleProps) => {
    return <h1 className="title">{props.children}</h1>
}

export type HeaderActionsProps = {
    children : ReactNode
}
export const HeaderActions = (props: HeaderActionsProps) => {
    return <div className="actions-container">
        {props.children}
    </div>
}

export type HeaderUserProps = {
    uri: string
}
export const HeaderUser = (props: HeaderUserProps) => {
    return <img className="user-photo" src={props.uri}/>
}

export type HeaderTitleContainer = {
    children? : ReactNode
}

export const HeaderTitleContainer = (props : HeaderTitleContainer) => {
    return <div className="title-container">
        {props.children}
    </div>
}
