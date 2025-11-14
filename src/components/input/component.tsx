import { type InputHTMLAttributes, type ReactNode } from "react"
import "./style.css"

export type SearchInputProps = {
    children: ReactNode
}

export const SearchInput = (props : SearchInputProps) => {

    return <div className="input-container">{props.children}</div>
}

export type InputLeftIconProps = {
    children?: ReactNode
}
export const InputLeftIcon = (props: InputLeftIconProps) => {
    return <div className="left-icon-container">
        {props.children}
    </div>
}

export type InputRightIconProps = {
    children?: ReactNode
}
export const InputRightIcon = (props: InputRightIconProps) => {
    return <div className="right-icon-container">
            {props.children}
        </div>
}

export const Input = (props : InputHTMLAttributes<HTMLInputElement>) => {
    return <input className="input" {...props}/>
}