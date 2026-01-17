import Link from "next/link"
import Image from "next/image"
import { Lock, Zap, Shield, Github, Twitter, Heart } from "lucide-react"

const tools = [
  { name: "Merge PDF", href: "/tools/merge" },
  { name: "Split PDF", href: "/tools/split" },
  { name: "Compress PDF", href: "/tools/compress" },
  { name: "PDF to Word", href: "/tools/pdf-to-word" },
  { name: "PDF to Image", href: "/tools/pdf-to-image" },
  { name: "Rotate Pages", href: "/tools/rotate" },
]

const features = [
  { icon: Lock, text: "100% Private" },
  { icon: Zap, text: "Lightning Fast" },
  { icon: Shield, text: "No Account Required" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 mt-auto overflow-hidden">
      <div className="container relative mx-auto px-4 lg:px-8 py-8 flex flex-col items-center">
        <Link href="/" className="inline-block mb-4 group">
          <Image
            src="/images/blue-20minimalist-20email-20header.png"
            alt="PDFPal Logo"
            width={140}
            height={40}
            className="h-10 w-auto transition-all duration-300 group-hover:scale-105"
          />
        </Link>
        <p className="text-muted-foreground text-center max-w-md mb-4">
          Free, powerful PDF tools that work entirely in your browser. Your privacy is guaranteed.
        </p>
        {/* Adsterra 120x60 Banner */}
        <div style={{ margin: "16px 0", display: "flex", justifyContent: "center" }}>
          <a href="https://beta.publishers.adsterra.com/referral/Fm4A4cSAaC" rel="nofollow" target="_blank" style={{ display: "block", borderRadius: 8, overflow: "hidden", boxShadow: "0 1px 8px 0 rgba(0,0,0,0.04)" }}>
            <img alt="banner" src="https://landings-cdn.adsterratech.com/referralBanners/gif/120x60_adsterra_reff.gif" style={{ width: 120, height: 60, maxWidth: "100%", display: "block", background: "#18181b" }} />
          </a>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} PDFPal. All processing happens locally in your browser.
        </p>
      </div>
    </footer>
  )
}
