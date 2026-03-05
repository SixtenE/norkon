import Link from "next/link";
import { ArrowUpRightIcon, Menu } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-neutral-950 py-4 sm:py-6 z-50 px-4 sm:px-6">
      <div className="container mx-auto flex items-center justify-between relative">
        <div className="flex items-center gap-x-4">
          <Link href="/">
            <span className="text-xl sm:text-2xl font-bold text-neutral-50 font-mono">
              NorKon
            </span>
          </Link>
          <Link
            href="https://dribbble.com/shots/26338893-Norkon-Real-Estate-Landing-Page-Website-Design"
            target="_blank"
            className="text-neutral-500 flex items-center gap-x-2 hover:border-b border-neutral-500"
          >
            Design by Musemind
            <ArrowUpRightIcon className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 items-center gap-x-2 sm:gap-x-4 w-48 sm:w-64 relative">
          <Button className="bg-red-500 font-medium w-full rounded-full text-neutral-950 hover:bg-red-400 text-xs sm:text-base px-4 py-2.5 sm:px-5">
            Get in Touch
          </Button>
          <Button className="bg-neutral-50 font-bold w-full rounded-full text-neutral-950 hover:bg-neutral-300">
            <Menu className="size-full" preserveAspectRatio="none" />
          </Button>
        </div>
      </div>
    </header>
  );
}
