import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";

export default function NotFound() {
  return (
    <div className="h-[calc(100vh-200px)]">
      <Placeholder
        label="Page not found"
        button={
          <Button asChild variant="outline">
            <Link href="/">Go Home</Link>
          </Button>
        }
      />
    </div>
  );
}
