import { redirect } from "next/navigation"
import { getSessionCached } from "@/lib/auth/server"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSessionCached()
  if (!session?.user) redirect("/login")

  return <>{children}</>
}