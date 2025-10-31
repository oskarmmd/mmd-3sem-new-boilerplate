import Image from "next/image";
import ColorPickerDots from "./ColorPickerDots";
import VariantButtons from "./VariantButtons";

export default function HeroVisual({ variants, selected, setSelected, activeWatch }) {
  return (
    <div className="hero__visual">
      <div className="hero__watch-wrap">
        <Image
          key={activeWatch.id}
          src={activeWatch.src}
          alt={activeWatch.label}
          fill
          className="hero__watch"
          priority
        />
      </div>

      <ColorPickerDots
        variants={variants}
        selected={selected}
        setSelected={setSelected}
      />

      <VariantButtons
        variants={variants}
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
}
