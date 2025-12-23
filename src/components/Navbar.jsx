import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const context = useContext(CartContext);

  // 🔐 SAFETY CHECK
  if (!context) {
    return <div>Navbar loading...</div>;
  }

  const { cart } = context;

  return (
    <nav className="nav">
      <Link to="/">Home</Link>
      <Link to="/cart">Cart ({cart.length})</Link>
    </nav>
  );
}
