import type { ReactNode } from "react"
import "./style.css"

export type CardProps = {
    children: ReactNode
}

export const Card = (props: CardProps) => {
    return <div className="card">
        {props.children}
    </div>
}

export type CardContainerProps = {
    children: ReactNode;
    classname?: string;
}

export const CardContainer = (props: CardContainerProps) => {
    return <div className={`card-container ${props.classname}`}>
        {props.children}
    </div>
}

export type CardTitleProps = {
    children: ReactNode
}

export const CardTitle = (props: CardTitleProps) => {
    return <h2 className="card-title">{props.children}</h2>
}

export type CardSubtitleProps = {
    children: ReactNode
}

export const CardSubtitle = (props: CardSubtitleProps) => {
    return <h2 className="subtitle">{props.children}</h2>
}

export type CardDescriptionProps = {
    children: ReactNode
}

export const CardDescription = (props: CardDescriptionProps) => {
    return <p className="description">{props.children}</p>
}
