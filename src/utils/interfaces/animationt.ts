import { ReactNode } from "react";

export interface GradientCardProps {
  icon?: string;
  children: ReactNode;
  className?: string;
  leftColor?: string;
  rightColor?: string;
  forGrid: string;
  x?: string;
  heading?: string;
  y?: string;
  borderColorRight?: string;
  borderColorLeft?: string;
  degree?: string;
  depth?: string;
  order?: number;
  direction?: string;
}
