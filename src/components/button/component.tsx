import type { ReactNode } from "react"
import "./style.css"

export type ButtonProps = {
    children?: ReactNode
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export const Button = ({children, ...buttonProps}: ButtonProps) => {
    return <button {...buttonProps}>
        {children}
    </button>
}