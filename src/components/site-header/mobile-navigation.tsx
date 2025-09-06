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

export default function MobileNavigation() {
  return (
    <div className="flex md:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost">
            <LucideMenu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent className="px-8">
          <SheetHeader>
            <SheetTitle></SheetTitle>
          </SheetHeader>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between">
            <Button asChild variant="ghost">
              <Link href="/cart">
                <ShoppingCart className="h-4 w-4" />
                Cart
              </Link>
            </Button>
          </div>
          <Button asChild>
            <Link href="/signin">
              <UserIcon className="h-4 w-4" />
              SignIn
            </Link>
          </Button>
          <SheetFooter></SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
