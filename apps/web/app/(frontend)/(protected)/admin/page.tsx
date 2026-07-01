import { SignOutButton } from "@/components/auth/signout-button"
import { getSessionCached } from "@/lib/auth/server"

export default async function AdminPage() {
  const session = await getSessionCached()


  return (
    <div className="p-8 space-y-2">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <p className="text-muted-foreground">
        Welcome back, {session?.user.name ?? session?.user.email}
      </p>
      <SignOutButton />
    </div>
  )
}