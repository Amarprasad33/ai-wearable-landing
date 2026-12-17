import type { Metadata } from "next";
import Link from "next/link";
import Configurator from "../components/preorder/Configurator";
import { Container } from "../components/ui";

export const metadata: Metadata = {
  title: "Preorder",
  description:
    "Choose your finish, size and plan, with a free sizing kit before your ring ships.",
};

export default function PreorderPage() {
  return (
    <>
      <section className="pb-24 pt-32 md:pb-28 md:pt-[140px]">
        <Container>
          <Configurator />
        </Container>
      </section>

      <section className="pb-24 md:pb-28">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[20px] border border-[#26262a] px-8 py-7">
            <span className="text-base text-zinc-300">Questions before you order?</span>
            <div className="flex flex-wrap gap-6 text-[15px]">
              <Link href="/#faq" className="text-link hover:text-link-hover">
                Read the FAQ
              </Link>
              <Link href="/contact" className="text-link hover:text-link-hover">
                Talk to a human
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
