import { json } from "@remix-run/node";
import type { MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

import { SiteShell } from "~/components/layout/site-shell";
import { CtaBand } from "~/components/sections/cta-band";
import { FeaturedPsychologists } from "~/components/sections/featured-psychologists";
import { Hero } from "~/components/sections/hero";
import { MobileApps } from "~/components/sections/mobile-apps";
import { OtherServices } from "~/components/sections/other-services";
import { Services } from "~/components/sections/services";
import { Stats } from "~/components/sections/stats";
import { Testimonials } from "~/components/sections/testimonials";
import { getPsychologists } from "~/services/psychologists.server";

export const meta: MetaFunction = () => [
  { title: "Ibunda.id — Konseling dengan psikolog profesional & terpercaya" },
  {
    name: "description",
    content:
      "Temukan dukungan kesehatan mental bersama psikolog berlisensi Ibunda.id. Konseling online maupun tatap muka, sesuai preferensi dan kebutuhanmu.",
  },
];

export async function loader() {
  const psychologists = await getPsychologists({ sort: "rating" });
  return json({ featured: psychologists.slice(0, 4) });
}

export default function Index() {
  const { featured } = useLoaderData<typeof loader>();

  return (
    <SiteShell>
      <Hero />
      <Stats />
      <Services />
      <MobileApps />
      <FeaturedPsychologists psychologists={featured} />
      <OtherServices />
      <Testimonials />
      <CtaBand />
    </SiteShell>
  );
}
