import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Webhook Cost Calculator",
  description: "Calculate webhook infrastructure costs before building. Estimate delivery, retry, and bandwidth expenses."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="858e13d9-9d5e-4327-b60a-4f292235eb83"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
