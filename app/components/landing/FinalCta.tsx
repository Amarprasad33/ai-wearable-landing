import Reveal from "../Reveal";
import { ButtonLink, Container, cardClass, cn, headingClass, ledeClass } from "../ui";

export default function FinalCta() {
  return (
    <section className="pb-24 pt-6 md:pb-28">
      <Container>
        <Reveal>
          <div
            className={cn(
              cardClass,
              "relative flex flex-col items-center gap-5 overflow-hidden rounded-[28px] px-8 py-20 text-center md:py-[104px]",
            )}
          >
            <div className="dither dither-bottom" aria-hidden="true" />
            <h2 className={cn(headingClass, "relative")}>Claim your Core</h2>
            <p className={cn(ledeClass, "relative max-w-[460px]")}>
              Preorder today and be among the first to wear it when rings ship
              in [Month 2027].
            </p>
            <div className="relative mt-2 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/preorder">Claim your Core</ButtonLink>
              <ButtonLink href="/pricing" variant="ghost">
                Compare plans
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
