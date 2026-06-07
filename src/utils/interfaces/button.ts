export interface ButtonProps {
  icon?: any
  text: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  leftColor?: string;
  rightColor?: string;
  wrapperBorder?: string;
  rippleColor?: string;
  borderColor?: string
  navigateTo?: string;
  isActive?: boolean;
}