import type { Metadata } from "next";
import HomeHero from "../../components/HomeHero";
import { HomePage } from "../page";
import SpecularButtons from "../test2027/SpecularButtons";

export const metadata: Metadata = {
  title: { absolute: "HOME TEST | Ideamos" },
  robots: { index: false, follow: false },
};

export default function HomeTest() {
  return (
    <>
      <SpecularButtons />
      <HomePage hero={<HomeHero compactMobile />} />
    </>
  );
}
