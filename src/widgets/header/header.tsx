import type { ReactElement } from "react"
import "./header.css"
import { Logo } from "../../shared/ui/logo/logo"
import { LinkHeader } from "../../shared/ui/links/linkHeader"

export const Header = (): ReactElement => {
  return (
    <header className="header">
      <Logo />
      <LinkHeader name="развернуть новую группу стендов" link="form/group" />
    </header>
  )
}