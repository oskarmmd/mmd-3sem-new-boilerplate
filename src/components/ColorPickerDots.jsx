export default function ColorPickerDots({ variants, selected, setSelected }) {
  return (
    <div className="hero__color-picker">
      {variants.map((v) => (
        <button
          key={v.id}
          onClick={() => setSelected(v.id)}
          className={`dot ${v.id === selected ? "is-selected" : ""}`}
          style={{ background: v.bg }}
          aria-label={v.label}
        />
      ))}
    </div>
  );
}
