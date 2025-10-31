import Image from "next/image";

export default function VariantButtons({ variants, selected, setSelected }) {
  return (
    <div className="hero__variants">
      {variants.map((v) => (
        <button
          key={v.id}
          type="button"
          onClick={() => setSelected(v.id)}
          className={`variant ${v.id === selected ? "is-selected" : ""}`}
          style={{ background: v.bg }}
        >
          <Image
            src={v.src}
            alt={v.label}
            width={58}
            height={58}
            className="thumb"
          />
        </button>
      ))}
    </div>
  );
}
