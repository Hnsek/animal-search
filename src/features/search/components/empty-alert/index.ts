import type React from "react"
import { EmptyAlert, EmptyAlertMessage} from "./component"
import type {EmptyAlertMessageProps, EmptyAlertProps} from "./component"

interface EmptyAlertType extends React.FC<EmptyAlertProps>{
    Message: typeof EmptyAlertMessage
}

const emptyAlert = EmptyAlert as EmptyAlertType
emptyAlert.Message = EmptyAlertMessage


export default emptyAlert
export { EmptyAlertMessage }
export type { EmptyAlertMessageProps, EmptyAlertProps}