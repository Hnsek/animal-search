import type { ReactNode } from "react"
import "./style.css"

export type ButtonProps = {
    children?: ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button = ({children, className, ...buttonProps}: ButtonProps) => {
    return <button className={`button ${className}`} {...buttonProps}>
        {children}
    </button>
}