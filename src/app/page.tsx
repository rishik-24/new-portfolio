import AboutMe from "@/components/sections/AboutMe";
import Landing from "@/components/sections/Landing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nextjs Starter Frontend",
  description: "Production grade Next.js starter template",
};

const page = () => {
  return (
    <>
      <section className="relative h-screen w-full">
        <Landing />
      </section>

      <AboutMe />
    </>
  );
};

export default page;
