// HeroSection.tsx
"use client";

import React from "react";
import Link from "next/link";
import { Spotlight, Button } from "./ui/Spotlight";
// CHANGED: use framer-motion only if needed; removed experimental motion/react-client import
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <div className="h-auto md:h-160 w-full pt-24 md:pt-32  rounded-md flex flex-col items-center justify-center relative overflow-hidden mx-auto py-10 md:py-0">
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="white" />

      <div className="p-4 relative z-10 w-full text-center">
        <h1 className="text-4xl md:text-7xl font-bold">Master the art of music</h1>
        <p className="mx-auto mt-4 max-w-lg text-center text-base font-normal text-neutral-300">
          Spotlight effect is a great way to draw attention to a specific part
          of the page. Here, we are drawing the attention towards the text
          section of the page.
        </p>

        <div className="mt-4">
          <Link href={"/courses"}>
            <Button>Explore Courses</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
