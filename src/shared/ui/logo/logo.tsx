import type { ReactElement } from "react"
import "./logo.css"
import { Link } from "react-router"

export const Logo = (): ReactElement => {
  return (
    <Link style={{ textDecoration: "none" }} to="/app">
      <h2 className="logo">Neo<b className="logo__highlight">Lab</b></h2>
    </Link>
  )
} 