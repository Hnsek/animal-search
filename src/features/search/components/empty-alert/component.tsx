import type { ReactNode } from "react"

export type EmptyAlertProps = {
    children: ReactNode
} & React.HTMLAttributes<HTMLDivElement>

export const EmptyAlert = ({children, className, ...props}: EmptyAlertProps) => {
    return <div className={`empty-alert-container ${className}`} {...props}>
        {children}
    </div>
}

export type EmptyAlertMessageProps = {
    children: ReactNode
} & React.HTMLAttributes<HTMLDivElement>

export const EmptyAlertMessage = ({children, ...props}: EmptyAlertProps) => {
    return <p {...props}>{children}</p>
}

