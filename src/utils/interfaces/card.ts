export interface FeatureCardData {
  id: number
  lottie: any
  icon: string
  title: string
  description: string
}

export interface GradientCardData {
  icon: string;
  forGrid: string;
  cardBG: string;
  degree: string;
  borderColorRight: string;
  borderColorLeft: string;
  x?: string;
  y?: string;
  heading?: string;
  leftColor?: string;
  content: string;
  depth?: string
}

export interface CardsContainerProps {
  cards: any;
  setIsSection5Or6InView?: any;
  setIsSection7OrFinalInView?: any;
}

export interface CardData {
  title: string;
  description: string;
  image: string;
}

export interface CardProps {
  index: number;
  totalCards: number;
  isLast: boolean;
  feature?: any;
}