export default function HeroCopy() {
  return (
    <div className="hero__copy">
      <h1>
        <span>The Perfect Moment</span>
        <span className="sub">Between Past And</span>
        <span className="sub">Future.</span>
      </h1>
      <button className="hero__cta">Buy Now</button>
      <div className="hero__pagination">
        <span>←</span>
        <span className="divider small" />
        <span>→</span>
      </div>
    </div>
  );
}
