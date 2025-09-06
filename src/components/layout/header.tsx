import { ShoppingCart, UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="w-full border-b">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div>
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/images/logo.svg" alt="Logo" width={48} height={48} />
            <span className="hidden lg:block font-bold text-2xl">ProStore</span>
          </Link>
        </div>
        <div className="flex space-x-4">
          <ThemeToggle />
          <Button asChild variant="ghost">
            <Link href="/cart">
              <ShoppingCart className="h-4 w-4" />
              Cart
            </Link>
          </Button>
          <Button asChild>
            <Link href="/signin">
              <UserIcon className="h-4 w-4" />
              SignIn
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
