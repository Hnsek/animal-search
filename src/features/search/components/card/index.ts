import type React from "react"
import {Card, CardContainer, CardDescription,  CardSubtitle, CardTitle} from "./component"
import type { CardContainerProps, CardDescriptionProps, CardProps, CardSubtitleProps, CardTitleProps } from "./component"

interface CardType extends React.FC<CardProps>{
    Container: typeof CardContainer,
    Description: typeof CardDescription,
    Title: typeof CardTitle,
    Subtitle: typeof CardSubtitle
}


const card = Card as CardType;

card.Container = CardContainer;
card.Description = CardDescription;
card.Title = CardTitle;
card.Subtitle = CardSubtitle;

export default card

export {Card, CardContainer, CardDescription as CardDescriptiontitle,  CardSubtitle, CardTitle}
export type { CardContainerProps, CardDescriptionProps, CardProps, CardSubtitleProps, CardTitleProps } 