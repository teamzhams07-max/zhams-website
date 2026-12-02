import { Assistants } from "@/components/home/Assistants";
import { Beyond } from "@/components/home/Beyond";
import { Cta } from "@/components/home/Cta";
import { Engagement } from "@/components/home/Engagement";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { Founders } from "@/components/home/Founders";
import { Hero } from "@/components/home/Hero";
import { Services } from "@/components/home/Services";
import { Reviews } from "@/components/reviews/Reviews";
import { showPeople } from "@/lib/team";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Assistants />
      <Beyond />
      <FeaturedWork />
      <Reviews />
      <Engagement />
      {showPeople ? <Founders /> : null}
      <Cta />
    </>
  );
}
