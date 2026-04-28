import Landing from "@/components/sections/Landing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nextjs Starter Frontend",
  description: "Production grade Next.js starter template",
};

const page = () => {
  return (
    <section className="">
      <Landing />
    </section>
  );
};

export default page;
