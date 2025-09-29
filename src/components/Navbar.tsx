"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const user = null;

  const handleSignOut = () => {
    router.push("/login");
  };

  return (
    <header className="w-full bg-white shadow-2xl h-18 flex justify-around items-center">
      <nav>
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={90} height={10} />
        </Link>
      </nav>
      <nav className="flex items-center gap-4">
        {user ? (
          <>
            <Link href="/create" className="text-lg">
              Create
            </Link>
            <Button onClick={handleSignOut} className="bg-[#FF0B55]">
              Sign Out
            </Button>
            <Link href="/profile">
              <Image
                src={user?.image || "/default-avatar.png"}
                alt="User Avatar"
                width={40}
                height={40}
                className="rounded-full"
              />
            </Link>
          </>
        ) : (
          <Link href={'/login'}>
          <Button className="bg-blue-500">
            Sign In
          </Button>
          </Link>
        )}
      </nav>
    </header>
  );
}
