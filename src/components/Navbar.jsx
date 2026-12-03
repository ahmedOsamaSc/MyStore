import { Link, NavLink, useNavigate } from "react-router";
import Cookies from "js-cookie";
import {
  ShoppingCart,
  Home,
  Package,
  LayoutGrid,
  LogOut,
  Store,
} from "lucide-react";
import useCartStore from "../store/CartStore";
function Navbar() {
  const navigate = useNavigate();
  const clearCart = useCartStore((state) => state.clearCart);
  const cart = useCartStore((state) => state.cart);

  const totalItems = cart.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);
  function handleLogout() {
    Cookies.remove("accessToken");
    Cookies.remove("refreshToken");
    clearCart();
    navigate("/", { replace: true });
  }

  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 px-6 py-4 shadow-sm backdrop-blur">
      <div className="container mx-auto flex items-center justify-between">
        <NavLink
          to="/home"
          className="flex items-center gap-2 text-2xl font-bold text-blue-600 transition hover:text-blue-700"
        >
          <Store size={27} />
          MyStore
        </NavLink>

        <div className="flex items-center gap-6">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 transition ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <Home size={18} />
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 transition ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <Package size={18} />
            Products
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 transition ${
                isActive
                  ? "bg-blue-100 text-blue-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <LayoutGrid size={18} />
            Categories
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-lg px-3 py-2 transition ${
                isActive
                  ? "bg-blue-100 font-semibold text-blue-700"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
              }`
            }
          >
            <div className="relative">
              <ShoppingCart size={18} />

              {totalItems > 0 && (
                <span className="absolute -right-3 -top-3 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                  {totalItems}
                </span>
              )}
            </div>
            Cart
          </NavLink>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-red-600 transition hover:bg-red-50 hover:text-red-700"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
