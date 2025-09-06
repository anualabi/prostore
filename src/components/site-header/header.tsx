import Image from "next/image";
import Link from "next/link";

import DesktopNavigation from "./desktop-navigation";
import MobileNavigation from "./mobile-navigation";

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
        <MobileNavigation />
        <DesktopNavigation />
      </div>
    </header>
  );
}
