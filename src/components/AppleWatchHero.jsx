"use client"; // 👈 VERY important

import { useState } from "react";
import HeroNav from "./HeroNav";
import HeroCopy from "./HeroCopy";
import HeroVisual from "./HeroVisual";
import "./apple-watch-hero.css";

export default function AppleWatchHero() {
  const variants = [
    { id: "navy", label: "Navy", src: "/navy.png", bg: "#7f8da7" },
    { id: "mint", label: "Mint", src: "/mint.png", bg: "#92e7e1" },
    { id: "ocean", label: "Ocean", src: "/ocean.png", bg: "#80bcd5" },
  ];

  const [selected, setSelected] = useState("navy");
  const activeWatch = variants.find((v) => v.id === selected);

  return (
    <section className="hero">
      <HeroNav />
      <div className="hero__body">
        <HeroCopy />
        <HeroVisual
          variants={variants}
          selected={selected}
          setSelected={setSelected}
          activeWatch={activeWatch}
        />
      </div>
    </section>
  );
}
