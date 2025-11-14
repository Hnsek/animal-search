import type React from "react";
import { SearchInput, Input, InputLeftIcon, InputRightIcon, type SearchInputProps } from "./component";

interface SearchInputType extends React.FC<SearchInputProps>{
    Input: typeof Input,
    LeftIcon: typeof InputLeftIcon,
    RightIcon: typeof InputRightIcon
}


const searchInput = SearchInput as SearchInputType

searchInput.Input = Input
searchInput.LeftIcon = InputLeftIcon
searchInput.RightIcon = InputRightIcon

export default searchInput

export {Input, InputLeftIcon, type InputLeftIconProps, InputRightIcon, type InputRightIconProps, type SearchInputProps} from "./component"