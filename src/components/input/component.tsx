import { type InputHTMLAttributes, type ReactNode } from "react"
import "./style.css"

export type SearchInputProps = {
    children: ReactNode
}

export const SearchInput = (props : SearchInputProps) => {

    return <div className="input-container">{props.children}</div>
}

export type InputLeftIconProps = {
    icon: string
}
export const InputLeftIcon = (props: InputLeftIconProps) => {
    return <div className="search-icon-container">
        <img className="search-icon" src={props.icon}/>
    </div>
}

export type InputRightIconProps = {
    icon: string
}
export const InputRightIcon = (props: InputRightIconProps) => {
    return <div className="x-icon-container">
            <img className="x-icon" src={props.icon}/>
        </div>
}

export const Input = (props : InputHTMLAttributes<HTMLInputElement>) => {
    return <input className="input" {...props}/>
}