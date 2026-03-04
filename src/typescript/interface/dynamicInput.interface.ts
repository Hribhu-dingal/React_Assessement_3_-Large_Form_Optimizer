export interface DynamicInputProps {
  label: string;
  name: string;
  placeholder: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
}