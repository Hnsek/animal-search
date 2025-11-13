import type { ReactNode } from "react"
import "./style.css"

type HeaderProps = {
    children : ReactNode
}
export const Header = (props: HeaderProps) => {
    return <div>
        {props.children}
    </div>
}

type HeaderTitleProps = {
    children : string
}
export const HeaderTitle = (props: HeaderTitleProps) => {
    return <h1>{props.children}</h1>
}

type HeaderActionsProps = {
    children : ReactNode
}
export const HeaderActions = (props: HeaderActionsProps) => {
    return <div>
        {props.children}
    </div>
}

type HeaderUserProps = {
    uri: string
}
export const HeaderUser = (props: HeaderUserProps) => {
    return <img src={props.uri}/>
}

