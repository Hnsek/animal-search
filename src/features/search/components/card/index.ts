import type React from "react"
import {Card, CardContainer, CardDescription,  CardSubtitle, CardTitle, CardBordered, type CardImageProps, } from "./component"
import { type CardContainerProps, type CardDescriptionProps, type CardProps, type CardSubtitleProps, type CardTitleProps, type CardBorderedProps, CardImage } from "./component"

interface CardType extends React.FC<CardProps>{
    Container: typeof CardContainer,
    Description: typeof CardDescription,
    Title: typeof CardTitle,
    Subtitle: typeof CardSubtitle,
    Bordered: typeof CardBordered,
    Image: typeof CardImage
}


const card = Card as CardType;

card.Container = CardContainer;
card.Description = CardDescription;
card.Title = CardTitle;
card.Subtitle = CardSubtitle;
card.Bordered = CardBordered
card.Image = CardImage

export default card

export {Card, CardContainer, CardDescription as CardDescriptiontitle,  CardSubtitle, CardTitle, CardBordered, CardImage}
export type { CardContainerProps, CardDescriptionProps, CardProps, CardSubtitleProps, CardTitleProps, CardBorderedProps, CardImageProps } 