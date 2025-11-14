import type React from "react";
import { SearchInput, Input, InputLeftIcon, InputRightIcon } from "./component";
import type { InputHTMLAttributes } from "react";

interface InputType extends React.FC<InputHTMLAttributes<HTMLInputElement>>{
    SearchInput: typeof SearchInput,
    LeftIcon: typeof InputLeftIcon,
    RightIcon: typeof InputRightIcon
}


const input = Input as InputType

input.SearchInput = SearchInput
input.LeftIcon = InputLeftIcon
input.RightIcon = InputRightIcon

export default input
export {Input, InputLeftIcon,type InputLeftIconProps, InputRightIcon, type InputRightIconProps, SearchInput, type SearchInputProps} from "./component"