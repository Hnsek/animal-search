import type React from "react";
import {Footer, FooterDescription, FooterDescriptionContainer, type FooterDescriptionContainerProps, type FooterDescriptionProps, type FooterProps, FooterTitle, type FooterTitleProps} from "./component"

interface FooterType extends React.FC<FooterProps>{
    Description: typeof FooterDescription,
    DescriptionContainer:  typeof FooterDescriptionContainer,
    Title: typeof FooterTitle
}

const footer = Footer as FooterType

footer.Description = FooterDescription
footer.DescriptionContainer = FooterDescriptionContainer
footer.Title = FooterTitle

export default footer

export {FooterDescription, FooterDescriptionContainer, type FooterDescriptionContainerProps, type FooterDescriptionProps, type FooterProps, FooterTitle, type FooterTitleProps}