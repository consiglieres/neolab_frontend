import type { ReactElement } from "react";
import { Link } from "react-router";
import "./linkHeader.css";

interface LinkHeaderProps { 
  name: string,
  link: string
}

export const LinkHeader = (props: LinkHeaderProps): ReactElement => {
  return (
    <Link className="header-link" to={props.link}>{props.name}</Link>
  )
}