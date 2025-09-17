import { ShoppingCart, UserIcon } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { signInPath } from "@/paths";

export default function DesktopNavigation() {
  return (
    <nav className="space-x-4 hidden md:flex">
      <ThemeToggle />
      <Button asChild variant="ghost">
        <Link href="/cart">
          <ShoppingCart className="h-4 w-4" />
          Cart
        </Link>
      </Button>
      <Button asChild>
        <Link href={signInPath()}>
          <UserIcon className="h-4 w-4" />
          Sign In
        </Link>
      </Button>
    </nav>
  );
}
