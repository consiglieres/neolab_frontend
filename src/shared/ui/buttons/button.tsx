import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

type ButtonProps = {
  children: ReactNode,
  className: string,
  linkURL?: string
}

export const Button = (props: ButtonProps): ReactElement => {
  if(!props.children) {
    return (
      <button className={props.className} >
        {props.children}
      </button>
    )
  }

  return (
    <Link to={props.linkURL || ""}>
      <button className={props.className} >
        {props.children}
      </button>
    </Link>
  )
}