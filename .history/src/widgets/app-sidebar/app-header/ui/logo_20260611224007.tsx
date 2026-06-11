"use client"

import Link from "next/link"

export default function Logo() {
  return (
    <Link className="" href="/" onClick={() => scrollToSection("#home")}>
      GINJ LOGO
    </Link>
  )
}
