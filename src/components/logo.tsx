import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Añadida la clase dark:invert para que el logo se vea bien en modo oscuro */}
      <Image src="/images/logo.png" alt="Cositas Logo" width={140} height={35} className="dark:invert" />
    </div>
  );
}
