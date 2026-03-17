"use client";

import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">D</span>
            </div>
            <span className="text-lg font-bold">
              DataFlow <span className="text-muted font-normal">GTM</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm text-muted hover:text-foreground transition">
              Why Us
            </a>
            <a href="#services" className="text-sm text-muted hover:text-foreground transition">
              Services
            </a>
            <a href="#process" className="text-sm text-muted hover:text-foreground transition">
              Process
            </a>
            <a href="#results" className="text-sm text-muted hover:text-foreground transition">
              Results
            </a>
            <a
              href="#lead-magnet"
              className="px-4 py-2 text-sm font-medium rounded-lg bg-primary hover:bg-primary-dark text-white transition"
            >
              Get Free Playbook
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-muted hover:text-foreground"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="px-4 py-4 space-y-3">
            <a href="#problem" onClick={() => setMobileOpen(false)} className="block text-sm text-muted hover:text-foreground">Why Us</a>
            <a href="#services" onClick={() => setMobileOpen(false)} className="block text-sm text-muted hover:text-foreground">Services</a>
            <a href="#process" onClick={() => setMobileOpen(false)} className="block text-sm text-muted hover:text-foreground">Process</a>
            <a href="#results" onClick={() => setMobileOpen(false)} className="block text-sm text-muted hover:text-foreground">Results</a>
            <a href="#lead-magnet" onClick={() => setMobileOpen(false)} className="block px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white text-center">Get Free Playbook</a>
          </div>
        </div>
      )}
    </nav>
  );
}
