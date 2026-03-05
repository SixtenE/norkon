import { Button } from "./ui/button";

export default function LearnMoreSection() {
  return (
    <div className="w-full bg-neutral-50 overflow-x-hidden pb-24">
      <div className="container mx-auto mt-16 sm:mt-24 lg:mt-28 px-4 sm:px-6 flex flex-col gap-x-8 lg:flex-row lg:flex-wrap">
        <div className="flex flex-col gap-y-5 flex-1 min-w-0">
          <h2 className="text-neutral-950 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl max-w-4xl font-semibold tracking-tight">
            BUILDING WORKSPACES
          </h2>
          <div className="bg-amber-800 h-48 sm:h-60 w-full lg:w-1/2 lg:ml-auto"></div>
          <div className="max-w-sm flex flex-col lg:mt-auto lg:ml-auto gap-y-6 sm:gap-y-8">
            <p className="text-neutral-950 text-base sm:text-lg font-medium">
              We create spaces where people feel grounded and inspired. Whether
              it&apos;s a startup team or an established brand, our focus is the
              same - people come first. We observe before we design, and we
              shape environments that reflect how you work, move, and grow.
            </p>
            <p className="text-neutral-950 text-base sm:text-lg font-medium">
              Norkon is more than just square meters. It&apos;s a flexible,
              future-ready workplace built from real experience, with a clear
              intention: to make work feel natural, not forced.
            </p>
            <div className="w-full">
              <Button className="bg-neutral-950 text-sm sm:text-md py-4 sm:py-6 rounded-full text-neutral-50 hover:bg-neutral-800 w-full sm:w-auto">
                LEARN MORE ABOUT NOR-KON
              </Button>
            </div>
          </div>
        </div>
        <h2 className="text-neutral-950 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl max-w-lg pb-8 lg:pb-12 font-semibold tracking-tight mt-12 lg:mt-24 shrink-0">
          WITH PEOPLE IN MIND
        </h2>
      </div>
    </div>
  );
}
