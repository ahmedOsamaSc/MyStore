
import { Link } from "react-router";
import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";

function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);

  const existingProduct = cart.find((item) => item.id === product.id);

  const originalPrice =
    product.discountPercentage < 100
      ? product.price / (1 - product.discountPercentage / 100)
      : product.price;

  const handleAddToCart = () => {
    addToCart(product);

    if (existingProduct) {
      toast.success("Product quantity increased!");
    } else {
      toast.success("Product added to cart!");
    }
  };

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {product.discountPercentage > 0 && (
        <Badge
          variant="destructive"
          className="absolute right-3 top-3 z-10"
        >
          -{product.discountPercentage.toFixed(1)}% OFF
        </Badge>
      )}

      <Link to={`/products/${product.id}`} className="block">
        <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-4 min-h-12 line-clamp-2 font-semibold text-gray-800 transition group-hover:text-blue-600">
          {product.title}
        </h3>

        <p className="mt-2 text-sm text-yellow-600">
          ⭐ {product.rating} / 5
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p className="text-lg font-bold text-green-600">
            ${product.price.toFixed(2)}
          </p>

          {product.discountPercentage > 0 && (
            <p className="text-sm text-gray-400 line-through">
              ${originalPrice.toFixed(2)}
            </p>
          )}
        </div>
      </Link>

      <div className="mt-auto pt-4">
        <Button onClick={handleAddToCart} className="w-full gap-2">
          <ShoppingCart size={18} />
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;
