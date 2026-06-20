import { Caveat } from "next/font/google";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
});

const AboutMe = () => {
  return (
    <>
      <div className="relative min-h-screen w-full bg-black">
        {/* Dashed Center Fade Grid */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `
        linear-gradient(to right, #212529 1px, transparent 1px),
        linear-gradient(to bottom, #212529 1px, transparent 1px)
      `,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 0 0",
            maskImage: `
       repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
      `,
            WebkitMaskImage: `
 repeating-linear-gradient(
              to right,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
            repeating-linear-gradient(
              to bottom,
              black 0px,
              black 3px,
              transparent 3px,
              transparent 8px
            ),
          radial-gradient(ellipse 60% 60% at 50% 50%, #000 30%, transparent 70%)
      `,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />
        {/* Your Content/Components */}
        <div className="flex h-full place-items-center justify-center">
          <h1 className="pt-20 font-serif text-[6rem] text-transparent italic [-webkit-text-stroke:1px_#6c757d] md:text-[8rem] lg:text-[10rem] xl:text-[12rem]">
            what I do?
          </h1>
        </div>
        <p className="absolute left-1/2 -translate-x-1/2 transform px-4 text-center text-lg text-gray-300 md:text-xl lg:text-2xl xl:text-3xl">
          I build modern web and mobile{" "}
          <span className={`${caveat.className} text-4xl text-sky-400`}>
            applications -
          </span>{" "}
          and digital experiences using React, Next.js, TypeScript, and backend
          technologies, transforming ideas into scalable, responsive, and
          visually appealing products.
        </p>
      </div>
    </>
  );
};

export default AboutMe;
