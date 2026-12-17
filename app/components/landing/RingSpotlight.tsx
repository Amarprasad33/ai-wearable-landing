import Image from "next/image";
import Reveal from "../Reveal";
import { ArrowLink, Container, Eyebrow, SectionHeader, bodyClass, cn } from "../ui";

const left = [
  {
    label: "Shell",
    title: "Aerospace titanium",
    body: "[N] g and [N] mm wide. Light enough to forget you're wearing it.",
  },
  {
    label: "Sensors",
    title: "Four signals, one band",
    body: "Optical heart rate, electrodermal activity, skin temperature and motion.",
  },
];

const right = [
  {
    label: "Haptics",
    title: "A tap only you feel",
    body: "A precise haptic engine nudges you without a sound or a screen.",
  },
  {
    label: "Battery",
    title: "[N] days per charge",
    body: "The dock tops it up to full in about [N] minutes.",
  },
];

function Callout({
  item,
  align,
}: {
  item: (typeof left)[number];
  align: "left" | "right";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 border-b border-[#26262a] pb-5",
        align === "right" && "lg:text-right",
      )}
    >
      <Eyebrow>{item.label}</Eyebrow>
      <span className="text-[21px] font-semibold tracking-[-0.015em] text-white">
        {item.title}
      </span>
      <span className={bodyClass}>{item.body}</span>
    </div>
  );
}

export default function RingSpotlight() {
  return (
    <section
      id="ring"
      className="relative overflow-hidden border-y border-white/5 bg-card py-24 md:py-28"
    >
      <Container className="flex flex-col items-center gap-16">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="The ring"
            title="Everything you need. Nothing you'll notice."
            lede="A titanium band with a full sensor array inside. Wear it to sleep, to the gym and into your next deep-work block."
          />
        </Reveal>

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)_minmax(0,1fr)]">
          <Reveal className="flex flex-col gap-10">
            {left.map((item) => (
              <Callout key={item.label} item={item} align="right" />
            ))}
          </Reveal>

          <Reveal delay={0.1} className="relative mx-auto aspect-square w-full max-w-[420px]">
            <div
              aria-hidden="true"
              className="absolute -inset-[14%] rounded-full bg-[radial-gradient(circle,rgba(1,113,229,0.2),transparent_62%)]"
            />
            <Image
              src="/Core-product.png"
              alt="Core ring, side view"
              width={420}
              height={420}
              className="relative h-full w-full rounded-[28px] border border-white/[0.08] object-cover"
            />
          </Reveal>

          <Reveal delay={0.2} className="flex flex-col gap-10">
            {right.map((item) => (
              <Callout key={item.label} item={item} align="left" />
            ))}
          </Reveal>
        </div>

        <ArrowLink href="/product">Explore the ring</ArrowLink>
      </Container>
    </section>
  );
}
