import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "./theme-toggle";

export function AuthHeader() {
  return (
    <header className="flex items-center justify-between p-6">
      <Link href="/">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={24}
          height={24}
          className="dark:invert"
        />
      </Link>
      <ModeToggle />
    </header>
      
  )
}