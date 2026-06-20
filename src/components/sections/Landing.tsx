"use client";

import Beams from "@/components/Beams";
import { motion } from "motion/react";
import { Archivo_Black } from "next/font/google";
import { DiaTextReveal } from "../shadcnui/dia-text-reveal";
import { Highlighter } from "../shadcnui/highlighter";
import ThemeToggleButton from "../ThemeToggleButton";

const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
});

const Landing = () => {
  return (
    <>
      <div className="">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 3.5 } }}
          className="relative flex h-screen items-center justify-center overflow-hidden">
          <Beams
            beamWidth={3}
            beamHeight={30}
            beamNumber={20}
            lightColor="#caf0f8"
            speed={2}
            noiseIntensity={1.75}
            scale={0.2}
            rotation={30}
          />
        </motion.div>

        {/* Overlay text — positioned over the Beams background */}

        <div className="absolute inset-0 z-10 flex items-end justify-between p-12 md:p-18 lg:p-24 xl:p-32">
          <h1
            className={`${archivo.className} text-4xl tracking-normal text-white uppercase lg:text-8xl`}>
            <span className="text-2xl">Hey! this is</span>
            <br />{" "}
            <DiaTextReveal
              startOnView={true}
              delay={0.7}
              duration={2}
              colors={["#22d3ee", "#818cf8", "#f472b6", "#34d399"]}
              text="Rishik"
            />
          </h1>

          <motion.h5
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 1, duration: 2 } }}
            className="text-xl uppercase">
            From{" "}
            <Highlighter
              strokeWidth={3.5}
              action="underline"
              animationDuration={2500}
              color="#b2ff9e">
              concept to production
            </Highlighter>{" "}
            — I make it{" "}
            <Highlighter
              strokeWidth={3.5}
              padding={7}
              action="circle"
              animationDuration={2000}
              color="#e07a5f">
              REAL!
            </Highlighter>
          </motion.h5>
        </div>
      </div>
    </>
  );
};

export default Landing;
