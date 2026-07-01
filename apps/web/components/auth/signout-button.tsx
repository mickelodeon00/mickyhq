"use client"

import { useRouter } from "next/navigation"
import { authClient } from "@hq/auth/client"
import { Button } from "@hq/ui/components/button"

export function SignOutButton() {
  const router = useRouter()

  return (
    <Button
      variant="outline"
      onClick={() =>
        authClient.signOut({
          fetchOptions: {
            onSuccess: () => router.push("/login"),
          },
        })
      }
    >
      Sign out
    </Button>
  )
}