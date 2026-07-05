"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { brand, mainNav } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { NavDropdown } from "@/components/layout/nav-dropdown";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-foreground/20">
        <div className="h-3 w-3 rounded-full bg-primary" />
      </div>
      <span className="text-sm font-semibold tracking-[0.2em] text-foreground">
        {brand.name.toUpperCase()}
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="#"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
          >
            Log In
          </Link>
          <Button size="sm">Open Account</Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4">
              {mainNav.map((item) =>
                item.items ? (
                  <div key={item.label}>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    <div className="flex flex-col gap-2 pl-2">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setOpen(false)}
                          className="text-sm text-foreground/80 hover:text-foreground"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href ?? "#"}
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium"
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="mt-4 flex flex-col gap-3 border-t pt-4">
                <Link
                  href="#"
                  className="text-sm font-medium"
                  onClick={() => setOpen(false)}
                >
                  Log In
                </Link>
                <Button onClick={() => setOpen(false)}>Open Account</Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
