import { DiApple } from "react-icons/di";
import { FaSearch } from "react-icons/fa";
import { RiShoppingBag3Line } from "react-icons/ri";

export default function HeroNav() {
  return (
    <header className="hero__nav">
      <DiApple className="hero__logo" color="#fff" size={50} />

      <nav className="hero__links">
        <button>Mac</button>
        <button>iPhone</button>
        <button>iPad</button>
        <button className="is-active">iWatch</button>
        <button>Support</button>
      </nav>

      <div className="hero__actions">
        <button className="icon-btn" aria-label="Search">
          <FaSearch size={22} />
        </button>
        <span className="divider" />
        <button className="icon-btn" aria-label="Shopping bag">
          <RiShoppingBag3Line size={24} />
        </button>
      </div>
    </header>
  );
}
