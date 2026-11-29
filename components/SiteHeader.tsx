"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function BrandIcon({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "brand-icon brand-icon-small" : "brand-icon"}>
      <Image src="/icon.svg" alt="" width={34} height={34} priority />
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo">
      <BrandIcon />
      CVBuilder Tool
    </Link>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Logo />
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Main navigation"
        >
          <Link onClick={() => setOpen(false)} href="/templates">
            Templates
          </Link>
          <Link onClick={() => setOpen(false)} href="/#features">
            Features
          </Link>
          <Link onClick={() => setOpen(false)} href="/guides">
            Guides
          </Link>
          <Link onClick={() => setOpen(false)} href="/about">
            About
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/builder"
            className="button small"
          >
            Build your CV <span>→</span>
          </Link>
        </nav>
        <button
          className="menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
