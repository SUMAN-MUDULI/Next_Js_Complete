"use client";

import { nav } from "@/utils/nav";
import { motion } from "motion/react";
import React, { useState } from "react";

const transition = {
  type: "spring" as const,
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({ setActive, active, item, href, children }: any) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">

      {/* <-- CLICKABLE LINK */}
      <a
        href={href}
        className="cursor-pointer text-black dark:text-white hover:opacity-80"
      >
        {item}
      </a>

      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && children && (
            <div className="absolute top-[calc(100%+1.2rem)] left-1/2 -translate-x-1/2 pt-4 z-[999]">
              <motion.div
                layoutId="active"
                transition={transition}
                className="backdrop-blur-xl bg-white/10 dark:bg-black/20 rounded-2xl overflow-hidden border border-white/20 dark:border-white/10 shadow-2xl"
              >
                <motion.div layout="position" className="w-max h-full p-4">
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};


export const HoveredLink = ({ href, children }: any) => (
  <a
    href={href}
    className="hover:underline text-sm text-neutral-700 dark:text-neutral-200"
  >
    {children}
  </a>
);

export const NavbarLogo = () => (
  <a className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1">
    <img
      src="https://assets.aceternity.com/logo-dark.png"
      width={30}
      height={30}
      alt="logo"
    />
    <span className="font-medium text-black dark:text-white">Startup</span>
  </a>
);

export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "primary",
  ...props
}: any & { variant?: "primary" | "secondary" | "dark" | "gradient" }) => {
  const baseStyles =
    "px-4 py-2 rounded-md text-sm font-bold inline-block text-center cursor-pointer transition";

  const variantStyles = {
    primary: "bg-white dark:bg-neutral-800 text-black dark:text-white shadow",
    secondary: "bg-transparent text-black dark:text-white",
    dark: "bg-black text-white shadow",
    gradient: "bg-gradient-to-b from-blue-500 to-blue-700 text-white",
  };

  return (
    <Tag
      href={href}
      className={nav(
        baseStyles,
        variantStyles[variant as "primary" | "secondary" | "dark" | "gradient"],
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
};
