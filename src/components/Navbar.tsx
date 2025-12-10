"use client";

import {
  NavbarLogo,
  NavbarButton,
  HoveredLink,
  MenuItem,
} from "./ui/resizable-navbar";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export const NavbarDemo = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const navItems = [
    { name: "Home", submenu: [], href: "/" },
    {
      name: "Courses",
      submenu: [
        { label: "All Courses", href: "/allcourses" },
        { label: "Basic Music Theory", href: "/basic" },
        { label: "Advanced Composition", href: "/advanced" },
        { label: "Song Writing", href: "/song" },
        { label: "Music Production", href: "/music" },
      ],
    },
    { name: "Contact", submenu: [], href: "/Contact" },
  ];

  return (
    <div
      onMouseLeave={() => setActive(null)}
      className="
        fixed top-2 sm:top-10 left-1/2 -translate-x-1/2
        w-[95%] sm:w-full max-w-4xl
        backdrop-blur-xl bg-white/20 dark:bg-black/30
        border border-white/30 dark:border-white/10
        shadow-[0_8px_32px_rgba(0,0,0,0.2)]
        rounded-2xl px-6 py-4
        flex justify-between items-center
        transition-all duration-300
        hover:bg-white/30 dark:hover:bg-black/40
        z-[9999]
      "
    >
      {/* Logo */}
      <div className="text-xl font-bold">
        <NavbarLogo />
      </div>

      {/* DESKTOP MENU */}
      <div className="hidden md:flex gap-8 items-center">
        <MenuItem item="Home" href="/" setActive={setActive} active={active} />

        {/* Courses */}
        <MenuItem item="Courses" setActive={setActive} active={active}>
          <div className="flex flex-col space-y-2 text-sm">
            {navItems[1].submenu.map((s, i) => (
              <HoveredLink key={i} href={s.href}>
                {s.label}
              </HoveredLink>
            ))}
          </div>
        </MenuItem>

        <MenuItem
          item="Contact"
          href="/contact"
          setActive={setActive}
          active={active}
        />

        <NavbarButton className="px-4 py-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg">
          Login
        </NavbarButton>
        <NavbarButton className="px-4 py-2 bg-blue-600 text-white rounded-lg">
          Book a Call
        </NavbarButton>
      </div>

      {/* MOBILE BUTTON */}
      <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* MOBILE SLIDE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: 300 }}
            className="
              md:hidden fixed top-0 right-0 h-full w-64
              bg-white/90 dark:bg-neutral-900
              shadow-xl p-6 flex flex-col gap-6
              z-[99999] border-l border-neutral-300 dark:border-neutral-700
            "
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="text-right text-2xl"
            >
              ×
            </button>

            {/* Links */}
            {navItems.map((item, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <a
                  href={item.href || "#"}
                  className="text-lg font-semibold hover:text-blue-600 transition"
                >
                  {item.name}
                </a>

                {/* Submenu */}
                {item.submenu.length > 0 &&
                  item.submenu.map((sub, i) => (
                    <a
                      key={i}
                      href={sub.href}
                      className="ml-4 text-sm text-neutral-700 dark:text-neutral-300 hover:text-blue-500"
                    >
                      {sub.label}
                    </a>
                  ))}
              </div>
            ))}

            <button className="px-4 py-2 bg-neutral-300 dark:bg-neutral-700 rounded-lg">
              Login
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
              Book a Call
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
