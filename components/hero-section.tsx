import { Button } from "./ui/button";
import Header from "./header";

export default function HeroSection() {
  return (
    <div className="w-full flex flex-col pb-12 overflow-x-hidden">
      <Header />
      <div className="container mx-auto mt-24 sm:mt-28 px-4 sm:px-6 flex flex-col lg:flex-row gap-8 lg:gap-0">
        <h1 className="text-neutral-50 text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl max-w-4xl pb-0 lg:pb-12 font-semibold tracking-tight">
          WHERE BOLD WORKS
        </h1>
        <div className="max-w-sm flex flex-col lg:mt-auto lg:ml-auto gap-y-6 sm:gap-y-8">
          <p className="text-neutral-50 text-lg sm:text-xl md:text-2xl leading-relaxed">
            A 28,000 sq.m. office building at the Navy Yard - designed for
            companies that don&apos;t blend in.
          </p>
          <div className="grid grid-cols-2 text-base sm:text-lg items-center gap-x-1 sm:gap-x-2 w-full">
            <Button className="bg-neutral-50 text-sm sm:text-md font-bold py-4 sm:py-6 rounded-full text-neutral-950 hover:bg-neutral-300">
              Are you the one?
            </Button>
            <Button
              variant="link"
              className="text-neutral-50 text-sm sm:text-md py-4 sm:py-6 underline hover:text-neutral-300"
            >
              Request Floor Plan
            </Button>
          </div>
        </div>
      </div>
      <div className="container mx-auto relative mt-16 sm:mt-24 lg:mt-32 px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-4">
        <div className="relative flex flex-col min-w-0">
          <div className="bg-pink-300 h-64 sm:h-72 lg:h-96 w-full"></div>
          <p className="text-neutral-50 text-xl sm:text-2xl mt-4 font-medium">
            The East
          </p>
          <p className="text-neutral-50 text-sm">750 sqft</p>
        </div>
        <div className="relative flex flex-col min-w-0">
          <div className="bg-green-300 h-56 sm:h-64 lg:h-72 w-full"></div>
          <p className="text-neutral-50 text-xl sm:text-2xl mt-4 font-medium">
            The Vault
          </p>
          <p className="text-neutral-50 text-sm">
            600 sqft, High ceiling, private access
          </p>
        </div>
        <div className="relative flex flex-col min-w-0">
          <div className="bg-sky-300 h-48 sm:h-56 lg:h-64 w-full"></div>
          <p className="text-neutral-50 text-xl sm:text-2xl mt-4 font-medium">
            The Garden
          </p>
          <p className="text-neutral-50 text-sm">1,000 sqft</p>
        </div>
        <div className="relative flex flex-col min-w-0">
          <div className="bg-yellow-200 h-64 sm:h-72 lg:h-80 w-full"></div>
          <p className="text-neutral-50 text-xl sm:text-2xl mt-4 font-medium">
            The West
          </p>
          <p className="text-neutral-50 text-sm">1,200 sqft, Private access</p>
        </div>
      </div>
    </div>
  );
}
