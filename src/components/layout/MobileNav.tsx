"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CallButton } from "@/components/ui/CallButton";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/site-config";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [open]);

  function close() {
    setOpen(false);
  }

  const sidebar = (
    <>
      {/* Backdrop */}
      <div
        className={`mobile-sidebar-backdrop fixed inset-0 z-[9998] bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
        onClick={close}
        aria-hidden={!open}
      />

      {/* Sidebar panel — slides in from left */}
      <aside
        id="mobile-sidebar"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`mobile-sidebar-panel fixed left-0 top-0 z-[9999] flex h-dvh w-[min(320px,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
      >
        {/* Sidebar header */}
        <div className="shrink-0 border-b border-slate-100 bg-white px-5 py-4">
          <div className="flex items-center justify-between gap-3">
            <Logo variant="sidebar" />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Nav links */}
        <nav
          className="flex-1 overflow-y-auto bg-white px-4 py-6"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`mobile-sidebar-link ${open ? "is-visible" : ""}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}
              >
                <Link
                  href={link.href}
                  onClick={close}
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-base font-medium text-slate-700 transition-colors hover:bg-primary/5 hover:text-primary"
                >
                  <span className="flex h-2 w-2 rounded-full bg-accent/80" aria-hidden="true" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer CTA */}
        <div
          className={`mobile-sidebar-footer shrink-0 border-t border-slate-100 bg-white p-5 ${open ? "is-visible" : ""}`}
        >
          <CallButton variant="primary" className="w-full" page="mobile-nav" />
          <p className="mt-3 text-center text-xs text-slate-400">
            Available 24/7 across NYC
          </p>
        </div>
      </aside>
    </>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-sidebar"
        aria-label="Open menu"
        className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-slate-100"
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {mounted ? createPortal(sidebar, document.body) : null}
    </div>
  );
}
