import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { getSession } from "@/lib/auth/server"

export const metadata: Metadata = { title: "Sign in" }

type Props = {
  searchParams?: Promise<{ callbackURL?: string }>
}

export default async function SignInPage({ searchParams }: Props) {
  const [session, resolvedParams] = await Promise.all([
    getSession(),
    searchParams,
  ])

  if (session?.user) redirect("/admin")

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-6 p-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground">Admin access only</p>
        </div>
        <LoginForm callbackURL={resolvedParams?.callbackURL} />
      </div>
    </div>
  )
}