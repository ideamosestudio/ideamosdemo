import type { Metadata } from "next";
import MarketingPage, { metadata as original } from "../marketing-digital/page";

const title = "MKT TEST";

export const metadata: Metadata = {
  ...original,
  title: { absolute: title },
  openGraph: { ...original.openGraph, title },
  twitter: { ...original.twitter, title },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default MarketingPage;
