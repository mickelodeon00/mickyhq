import { cache } from "react"
import { headers } from "next/headers"
import { auth } from "@hq/auth/server"

async function readSession() {
  try {
    return await auth.api.getSession({ headers: await headers() })
  } catch {
    return null
  }
}

export const getSession = readSession
export const getSessionCached = cache(readSession)