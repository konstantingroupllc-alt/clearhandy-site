import { z } from "zod"

const estimate = z.object({
  phone: z.string().trim().max(35).regex(/^[+()0-9 .-]+$/).refine(v => /^1?\d{10}$/.test(v.replace(/\D/g, ""))),
  projectDescription: z.string().trim().min(1).max(1500),
  name: z.string().trim().max(80).regex(/^[^\r\n]*$/).optional(),
  email: z.union([z.string().trim().email().max(150), z.literal("")]).optional(),
  website: z.literal("").optional(),
})

const attempts = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const hits = (attempts.get(ip) ?? []).filter(t => now - t < 600000)
  if (hits.length >= 5) return true
  if (attempts.size >= 2000) attempts.delete(attempts.keys().next().value!)
  attempts.set(ip, [...hits, now])
  return false
}

export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status })
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail(415)
  const origin = req.headers.get("origin")
  if (origin && origin !== "https://www.clearhandy.com" && origin !== "https://clearhandy.com" && origin !== new URL(req.url).origin) return fail(403)
  if (Number(req.headers.get("content-length")) > 12000) return fail(413)
  const parsed = estimate.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return fail(400)
  const ip = req.headers.get("x-vercel-forwarded-for") || req.headers.get("x-real-ip") || "local"
  if (limited(ip)) return fail(429)
  const { name, email, phone, projectDescription } = parsed.data
  const site = "https://www.clearhandy.com/"
  try {
    const res = await fetch("https://formsubmit.co/ajax/Konstantingroupllc@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: site, Origin: "https://www.clearhandy.com" },
      body: JSON.stringify({
        _subject: "ClearHandy | New estimate request", _url: site, _template: "table",
        _captcha: "false", Phone: phone, Project: projectDescription, ...(name && { Name: name }), ...(email && { email }),
      }),
      signal: AbortSignal.timeout(12000),
    })
    const reply = await res.json().catch(() => null)
    if (!res.ok || (reply?.success !== true && reply?.success !== "true")) {
      console.error("Estimate email not confirmed", res.status)
      if (/activat|confirm your email|verify your email/i.test(String(reply?.message))) {
        return Response.json({ ok: false, reason: "activation" }, { status: 503 })
      }
      return Response.json({ ok: false, reason: "provider-" + res.status }, { status: 502 })
    }
    return Response.json({ ok: true })
  } catch {
    return fail(503)
  }
}
