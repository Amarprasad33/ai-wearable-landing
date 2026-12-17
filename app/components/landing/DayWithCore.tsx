import Reveal from "../Reveal";
import { Container, SectionHeader, cardClass, cn } from "../ui";

const moments = [
  {
    time: "07:30",
    tag: "Core · Morning",
    title: "Ready for a big day",
    body: "You slept well. Your sharpest window today is 9:30 to 11:45.",
  },
  {
    time: "09:32",
    tag: "Core · Shield on",
    title: "Deep focus detected",
    body: "Chat and email are on hold until you surface.",
    live: true,
  },
  {
    time: "11:41",
    tag: "Core · Two soft taps",
    title: "Time for a reset",
    body: "Your focus is fading. A ten-minute walk buys you another hour.",
  },
  {
    time: "14:05",
    tag: "Core · Forecast",
    title: "Afternoon dip ahead",
    body: "A good window for meetings and admin. Save hard thinking for later.",
  },
  {
    time: "18:30",
    tag: "Core · Daily report",
    title: "3 h 52 m of deep work",
    body: "Two solid sessions today. Recovery is on track for tomorrow.",
  },
];

export default function DayWithCore() {
  return (
    <section id="day" className="py-24 md:py-28">
      <Container className="flex flex-col gap-14">
        <Reveal>
          <SectionHeader
            eyebrow="A day with Core"
            title="Quiet most of the time. Right when it counts."
            lede="Here's what Core does in the background on a normal workday."
          />
        </Reveal>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {moments.map((m, i) => (
            <Reveal
              as="li"
              key={m.time}
              delay={0.06 * i}
              className="flex h-full flex-col gap-4"
            >
                <div className="flex items-center gap-2.5">
                  <span
                    className={cn(
                      "size-[9px] flex-none rounded-full",
                      m.live
                        ? "bg-accent-blue-light shadow-[0_0_10px_#3b9aff]"
                        : "border-2 border-accent-blue-light",
                    )}
                  />
                  <span className="font-mono text-[13px] text-link">{m.time}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-surface-border" />
                </div>
                <div
                  className={cn(
                    cardClass,
                    "flex flex-1 flex-col gap-2 rounded-2xl p-[18px]",
                    m.live && "border-[rgba(59,154,255,0.28)]",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[11px] uppercase tracking-[0.08em]",
                      m.live ? "text-[#8fb8e8]" : "text-text-secondary",
                    )}
                  >
                    {m.tag}
                  </span>
                  <span className="text-base font-semibold text-white">{m.title}</span>
                  <span className="text-sm leading-[1.55] text-muted">{m.body}</span>
                </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
