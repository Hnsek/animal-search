import type { ReactNode } from "react"
import "./style.css"

export type FooterProps = {
    children: ReactNode
}

export const Footer = (props : FooterProps) => {
    return <div className="footer-container">{props.children} </div>
}

export type FooterTitleProps = {
    children: ReactNode
}

export const FooterTitle = (props : FooterTitleProps) => {
    return <p>{props.children}</p>
}


export type FooterDescriptionProps = {
    children: ReactNode
}

export const FooterDescription = (props : FooterDescriptionProps) => {
    return <p>{props.children}</p>
}

export type FooterDescriptionContainerProps = {
    children: ReactNode
}

export const FooterDescriptionContainer = (props : FooterDescriptionContainerProps) => {
    return <div>{props.children} </div>
}