export interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  as?: "input" | "textarea";
  rows?: number;
}