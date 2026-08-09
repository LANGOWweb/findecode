import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PackageGroups from "@/components/PackageGroups";
import GroupDetail from "@/components/GroupDetail";
import WhyChoose from "@/components/WhyChoose";
import Timeline from "@/components/Timeline";
import Policy from "@/components/Policy";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <a id="top"></a>
      <Hero />
      <PackageGroups />
      <GroupDetail />
      <WhyChoose />
      <Timeline />
      <Policy />
      <FinalCta />
      <Footer />
    </>
  );
}
