import FeaturedCourses, {
  InfiniteMovingCardsDemo,
} from "@/components/FeaturedCourses";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Instructor from "@/components/Instructor";
import UpcommingWebinars from "@/components/UpcommingWebinars";
import { WhyChooseUs } from "@/components/WhyChooseUs";
export default function Home() {
  return (
    <>
      <div className="h-screen w-full bg-grid-white/[0.02]">
        <HeroSection />
        <FeaturedCourses />
        <WhyChooseUs />
        <InfiniteMovingCardsDemo />
        <UpcommingWebinars />
        <Instructor />
        < Footer/>
      </div>
    </>
  );
}
