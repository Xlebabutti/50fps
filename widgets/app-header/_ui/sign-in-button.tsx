"use client"

import { Button } from "@/shared/ui/base/button"

export function SignInButton() {
  const handleSignOut = () => {}

  return (
    <Button variant={"secondary"} onClick={handleSignOut} color="red">
      В ЭФИРЕ
    </Button>
  )
}
