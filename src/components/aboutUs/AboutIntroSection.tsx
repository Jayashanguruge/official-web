import React from "react";
import planets from "../../assets/globals.svg";

const AboutIntroSection = () => {
  return (
    <section id="about" className="w-full py-32 px-6 md:px-20">
      <div className="grid md:grid-cols-2 gap-16 items-start">

        {/* LEFT SIDE */}
        <div className="max-w-xl mt-4 md:mt-10">
          <h2 className="text-6xl md:text-7xl font-light text-white mb-6 tracking-widest leading-tight">
            ABOUT US
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            SEDS SLIIT is the official space exploration student organization at Sri Lanka Institute of Technology, and a recognized chapter of Students for the Exploration and Development of Space. Founded in 2019 by a student team led by Saditha Dissanayaka and Ravindu Piyapema, the chapter promotes space exploration through projects, events, research, and outreach.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative flex justify-center items-center mt-10 md:mt-0">
          <img
            src={planets}
            alt="planets"
            className="w-[280px] md:w-[420px] object-contain drop-shadow-[0_0_80px_rgba(255,255,255,0.25)]"
          />
        </div>

      </div>
    </section>
  );
};

export default AboutIntroSection;