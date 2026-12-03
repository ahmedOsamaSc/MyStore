import { Link } from "react-router";
import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
function ProductCard({ product }) {
  const addToCart = useCartStore((state) => state.addToCart);
  const originalPrice =
    product.discountPercentage < 100
      ? product.price / (1 - product.discountPercentage / 100)
      : product.price;
  const cart = useCartStore((state) => state.cart);
  const existingProduct = cart.find((item) => item.id === product.id);
  const handleAddToCart = () => {
  if (existingProduct) {
    toast.success("Product quantity increased!");
  } else {
    toast.success("Product added to cart!");
  }

  addToCart(product);
};
  return (
    <div className="relative rounded-lg border p-4 transition hover:shadow-lg">
      {product.discountPercentage > 0 && (
        <Badge variant="destructive" className="absolute right-2 top-2 z-10">
          -{product.discountPercentage.toFixed(1)}% OFF
        </Badge>
      )}
      <Link to={`/products/${product.id}`} className="block">
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="mb-4 h-40 w-full object-contain"
          />
        </div>

        <h3 className="font-semibold hover:text-blue-600">{product.title}</h3>

        <p className="mt-2 text-sm text-yellow-600">⭐ {product.rating} / 5</p>

        <div className="mt-2 flex items-center gap-2">
          <p className="font-bold text-green-600">${product.price}</p>

          <p className="text-sm text-gray-400 line-through">
            ${originalPrice.toFixed(2)}
          </p>
        </div>
      </Link>
      <Button
        onClick={handleAddToCart}
        className="mt-4 w-full"
      >
        Add to Cart
      </Button>
    </div>
  );
}

export default ProductCard;
