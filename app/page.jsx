import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import FilmStage from "@/components/FilmStage";
import SetSection from "@/components/SetSection";
import Story from "@/components/Story";
import Craft from "@/components/Craft";
import Moments from "@/components/Moments";
import Trusted from "@/components/Trusted";
import Viewing from "@/components/Viewing";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main id="top">
        <FilmStage />
        <SetSection />
        <Story />
        <Craft />
        <Moments />
        <Trusted />
        <Viewing />
      </main>
      <Footer />
      <Toast />
      <Experience />
    </>
  );
}
