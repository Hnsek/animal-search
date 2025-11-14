import type React from "react"
import {Card, CardContainer, CardDescription,  CardSubtitle, CardTitle, CardBordered, type CardImageProps, CardLoading, CardImage} from "./component"
import { type CardContainerProps, type CardDescriptionProps, type CardProps, type CardSubtitleProps, type CardTitleProps, type CardBorderedProps, type CardLoadingProps } from "./component"

interface CardType extends React.FC<CardProps>{
    Container: typeof CardContainer,
    Description: typeof CardDescription,
    Title: typeof CardTitle,
    Subtitle: typeof CardSubtitle,
    Bordered: typeof CardBordered,
    Image: typeof CardImage,
    Loading: typeof CardLoading
}


const card = Card as CardType;

card.Container = CardContainer;
card.Description = CardDescription;
card.Title = CardTitle;
card.Subtitle = CardSubtitle;
card.Bordered = CardBordered
card.Image = CardImage
card.Loading = CardLoading

export default card

export {Card, CardContainer, CardDescription as CardDescriptiontitle,  CardSubtitle, CardTitle, CardBordered, CardImage, CardLoading}
export type { CardContainerProps, CardDescriptionProps, CardProps, CardSubtitleProps, CardTitleProps, CardBorderedProps, CardImageProps, CardLoadingProps } 