import HeroSection from "@/components/home/HeroSection";
import NewsPreview from "@/components/home/NewsPreview";
import ActivitiesPreview from "@/components/home/ActivitiesPreview";
import BooksPreview from "@/components/home/BooksPreview";
import GalleryPreview from "@/components/home/GalleryPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <NewsPreview />
      <ActivitiesPreview />
      <BooksPreview />
      <GalleryPreview />
    </>
  );
}
