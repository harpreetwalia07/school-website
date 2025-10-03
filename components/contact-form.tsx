"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState<string>("")

  async function onSubmit(formData: FormData) {
    setStatus("loading")
    setMessage("")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Something went wrong")
      setStatus("success")
      setMessage("Thanks! Your message has been sent.")
    } catch (err: any) {
      setStatus("error")
      setMessage(err?.message || "Unable to send message.")
    }
  }

  return (
    <Card className="border border-border">
      <CardHeader>
        <CardTitle>Send a message</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={onSubmit} className="grid gap-4" aria-describedby={message ? "form-status" : undefined}>
          <div className="grid gap-2">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" placeholder="Jane Doe" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="jane@example.com" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="How can we help?" required />
          </div>
          <div className="flex items-center gap-3">
            <Button
              type="submit"
              disabled={status === "loading"}
              className="bg-primary text-primary-foreground hover:opacity-90"
            >
              {status === "loading" ? "Sending..." : "Send message"}
            </Button>
            {message ? (
              <span
                id="form-status"
                className={status === "success" ? "text-foreground/80" : "text-destructive"}
                role="status"
              >
                {message}
              </span>
            ) : null}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
