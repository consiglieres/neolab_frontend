import type { ReactElement } from "react"

type InputProps ={
  placeholder: string,
  type: "text" | "password" | "email" | "number",
  autoComplete?: string,
  className?: string,
  name: string
}


export const Input = (props: InputProps): ReactElement => {
  const {
    placeholder,
    type,
    autoComplete,
    className,
    name
  } = props;
  
  return (
    <input className={className} placeholder={placeholder} type={type} autoComplete={autoComplete} name={name} />
  )
}