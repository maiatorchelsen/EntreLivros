import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import './Estrelas.css'

export function Estrelas({ num = 0, max = 5 }) {
 
  const clamped = Math.max(0, Math.min(Number(num) || 0, max));
  const rounded = Math.round(clamped * 2) / 2;
  const full = Math.floor(rounded);
  const hasHalf = rounded - full === 0.5;
  const empty = max - full - (hasHalf ? 1 : 0);
  const icones = [];
  for (let i = 0; i < full; i++) {
    icones.push(<FaStar key={`full-${i}`} />);
  }
  if (hasHalf) {
    icones.push(<FaStarHalfAlt key="half" />);
  }
  for (let i = 0; i < empty; i++) {
    icones.push(<FaRegStar key={`empty-${i}`} />);
  }

  return (
    <div className="estrelas">
      {icones}
    </div>
  );
}