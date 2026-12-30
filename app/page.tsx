import Hero from "@/components/Hero";
import Story from "@/components/Story";
import AncientCollection from "@/components/AncientCollection";
import CategoryCards from "@/components/CategoryCards";
import Collections from "@/components/Collections";
import FeatureBanner from "@/components/FeatureBanner";
import SelectedWorks from "@/components/SelectedWorks";
import SocialFeed from "@/components/SocialFeed";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Hero />

      <Story />

      <SelectedWorks />

      <FeatureBanner
        title={<>Antique<br />Diamond Necklaces</>}
        text="beautiful colors. excellent quality."
        cta="Discover"
        href="/shop?category=necklaces"
        image="/feature/antique.png"
        alt="Model in profile wearing a star-shaped drop earring"
        band="#ede3de"
      />

      <FeatureBanner
        reverse
        title={<>Perfect Match<br />for Every Occasion</>}
        text="coordinate with other pieces from the collection for a classic look."
        cta="Discover the set"
        href="/shop"
        image="/feature/match.webp"
        ratio="1070 / 1552"
        alt="Model behind sheer fabric wearing a long drop earring and a bracelet"
        band="#e6f3f8"
      />

      <Collections />

      <CategoryCards />

      <AncientCollection />

      <Reviews />

      <SocialFeed />
    </>
  );
}
