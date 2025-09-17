"use client";

import { LucideMenu, ShoppingCart, UserIcon } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { signInPath } from "@/paths";

export default function MobileNavigation() {
  return (
    <nav className="flex md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost">
            <LucideMenu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent className="px-8">
          <SheetHeader className="px-0 pt-12">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between px-0">
            <Button asChild variant="ghost">
              <Link href="/cart" className="px-0">
                <ShoppingCart className="h-4 w-4" />
                Cart
              </Link>
            </Button>
          </div>
          <Button asChild>
            <Link href={signInPath()}>
              <UserIcon className="h-4 w-4" />
              Sign In
            </Link>
          </Button>
          <SheetFooter></SheetFooter>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
