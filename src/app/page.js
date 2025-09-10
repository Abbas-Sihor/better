import Image from "next/image";
import HeroBanner from "./components/home/HeroBanner";
import SecondSection from "./components/home/SecondSection";
import FAQSection from "./components/home/FAQSection";

export default function Home() {

  return (
    <>
    <HeroBanner/>
    <SecondSection/>
    <FAQSection/>
    </>
  );
}
