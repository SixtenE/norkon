import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    value: "strategic-location",
    number: "01",
    heading: "Strategic Location",
    content:
      "Brooklyn Navy Yard — NYC's creative and industrial epicenter with unmatched access to transit and talent.",
  },
  {
    value: "bold-architecture",
    number: "02",
    heading: "Bold Architecture",
    content:
      "A striking design that stands out - a modern, bold statement in a city known for its historic charm.",
  },
  {
    value: "color-coded-identity",
    number: "03",
    heading: "Color-Coded Identity",
    content:
      "Distinctive color-coded floors and zones that make navigation intuitive and brand each space uniquely.",
  },
  {
    value: "scalable-spaces",
    number: "04",
    heading: "Scalable Spaces",
    content:
      "Flexible floor plans designed to grow with your team — from startup to enterprise without the hassle of relocating.",
  },
  {
    value: "community-of-doers",
    number: "05",
    heading: "Community of Doers",
    content:
      "A thriving ecosystem of makers, creators, and innovators — networking and collaboration built into the fabric of daily work.",
  },
  {
    value: "natural-light-and-air",
    number: "06",
    heading: "Natural Light & Air",
    content:
      "Generous windows and thoughtful ventilation create bright, airy environments that support productivity and wellbeing.",
  },
  {
    value: "sustainability-built-in",
    number: "07",
    heading: "Sustainability Built-In",
    content:
      "Green building practices, energy efficiency, and sustainable materials — responsible design from the ground up.",
  },
  {
    value: "people-first-planning",
    number: "08",
    heading: "People-First Planning",
    content:
      "Spaces designed around how people actually work — from amenity-rich common areas to focused zones for deep work.",
  },
];

export default function WhySection() {
  return (
    <div className="w-full bg-neutral-200 overflow-x-hidden pb-24">
      <div className="container mx-auto mt-16 sm:mt-24 lg:mt-28 px-4 sm:px-6 flex flex-col gap-x-8 lg:flex-row lg:flex-wrap">
        <div className="flex flex-col gap-y-5 flex-1 min-w-0">
          <h2 className="text-neutral-950 text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl max-w-4xl font-semibold tracking-tight">
            WHY NORKON?
          </h2>
          <p className="text-neutral-950 font-medium text-lg sm:text-xl md:text-2xl">
            Practical reasons. Real impact.
          </p>
        </div>
        <div className="w-full flex gap-16 mt-8">
          <div className="bg-cyan-200 w-3/5 h-[500px] mt-8"></div>
          <Accordion
            type="single"
            collapsible
            defaultValue="strategic-location"
            className="w-full"
          >
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="text-neutral-950 border-b-2 border-neutral-300 rounded-b-none text-lg sm:text-xl md:text-2xl pt-8 font-medium">
                  {item.number}. {item.heading}
                </AccordionTrigger>
                <AccordionContent className="text-neutral-950 bg-red-500 p-6 sm:p-8">
                  <div className="flex gap-6 sm:gap-8">
                    <span className="text-6xl sm:text-7xl font-bold leading-none shrink-0">
                      {item.number}.
                    </span>
                    <div className="flex flex-col gap-3">
                      <h3 className="text-xl sm:text-2xl font-medium">
                        {item.heading}
                      </h3>
                      <p className="text-base sm:text-lg font-medium pl-32">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
