import Reveal from "../Reveal";
import { ArrowLink, Container, SectionHeader } from "../ui";
import {
  PlanCard,
  Price,
  RecommendedTag,
  coreFeatures,
  proFeatures,
} from "../PlanCards";

export default function PricingTeaser() {
  return (
    <section id="pricing" className="border-t border-white/5 py-24 md:py-28">
      <Container className="flex flex-col items-center gap-14">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow="Pricing"
            title="One ring. Membership optional."
            lede="Buy the ring once and keep every core feature. Add Pro when you want an AI coach in your corner."
          />
        </Reveal>
        <div className="grid w-full max-w-[940px] grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <PlanCard
              name="Core"
              description="The ring, the charging dock and every core feature. Yours to keep."
              price={<Price amount="$[XXX]" suffix="one-time" />}
              cta={{ label: "Claim your Core", href: "/preorder" }}
              features={[...coreFeatures, "Free sizing kit and [2]-year warranty"]}
            />
          </Reveal>
          <Reveal delay={0.1} className="h-full">
            <PlanCard
              featured
              name="Core + Pro"
              tag={<RecommendedTag />}
              description="Everything in Core, plus an AI coach that plans your deep work and recovery."
              price={
                <Price
                  amount="$[XXX]"
                  suffix="+ $[XX]/mo after [3] free months"
                  suffixClass="text-[#9a9aa0]"
                />
              }
              cta={{ label: "Claim your Core + Pro", href: "/preorder" }}
              features={proFeatures}
            />
          </Reveal>
        </div>
        <ArrowLink href="/pricing">Compare every feature</ArrowLink>
      </Container>
    </section>
  );
}
