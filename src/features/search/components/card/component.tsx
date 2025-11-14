import type { HTMLAttributes, ReactNode } from "react"
import "./style.css"

export type CardProps = {
    children: ReactNode
} & HTMLAttributes<HTMLDivElement>

export const Card = ({children, ...props}: CardProps) => {
    return <div className="card" {...props}>
        {children}
    </div>
}

export type CardBorderedProps = {
    children: ReactNode
}

export const CardBordered = (props: CardProps) => {
    return <div className="bordered-card">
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

export type CardImageProps = {
    url: string
}

export const CardImage = (props : CardImageProps) => {
    return <img key={props.url} className="card-image" src={props.url}/>
}


export type CardLoadingProps = {
    classname?: string;
    
} & HTMLAttributes<HTMLDivElement>

export const CardLoading = ({className, ...props} : CardLoadingProps) => {
    return <div className={`loading ${className}`} {...props}></div>
}