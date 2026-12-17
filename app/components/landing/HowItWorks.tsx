import Reveal from "../Reveal";
import { Container, SectionHeader, bodyClass } from "../ui";

const steps = [
  {
    n: "01",
    title: "Wear it all day",
    body: "Sensors on the inside of the band read heart-rate variability, skin temperature, electrodermal activity and movement.",
  },
  {
    n: "02",
    title: "It learns your rhythm",
    body: "Over your first week, on-device AI maps when you think best and when you're running on empty.",
  },
  {
    n: "03",
    title: "It guards your focus",
    body: "When you drop into deep work, Core holds notifications and taps you gently when it's time to recover.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 py-24 md:py-28">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader
            eyebrow="How it works"
            title="A ring that knows when you're in the zone"
            lede="No screen and nothing to babysit. Core works in the background and only speaks up when it matters."
          />
        </Reveal>
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.n}
              delay={0.1 * i}
              className="relative flex flex-col gap-3.5 border-t border-surface-border pt-7"
            >
                <span
                  aria-hidden="true"
                  className="absolute -top-px left-0 h-px w-14 bg-accent-blue-light"
                />
                <span className="font-mono text-[13px] text-link">{step.n}</span>
                <h3 className="text-[21px] font-semibold tracking-[-0.015em] text-white">
                  {step.title}
                </h3>
                <p className={bodyClass}>{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
