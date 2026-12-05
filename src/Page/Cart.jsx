import { Link } from "react-router";
import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const deleteFromCart = useCartStore((state) => state.deleteFromCart);
  const addToCart = useCartStore((state) => state.addToCart);

  const totalPrice = cart.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  const totalItems = cart.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="container mx-auto flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <ShoppingBag size={44} />
        </div>

        <h1 className="mb-3 text-3xl font-bold text-gray-900">
          Your Cart is Empty
        </h1>

        <p className="mb-7 max-w-md text-gray-500">
          Looks like you haven't added anything to your cart yet. Start
          exploring and find something you love!
        </p>

        <Button asChild className="gap-2 px-6 py-6">
          <Link to="/products">
            Start Shopping
            <ArrowRight size={18} />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="mb-2 font-semibold text-blue-600">YOUR SHOPPING</p>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Shopping Cart
        </h1>

        <p className="mt-2 text-gray-500">
          You have {totalItems} items in your cart.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
        {/* Cart Products */}
        <div className="space-y-4 lg:col-span-2">
          {cart.map((product) => (
            <div
              key={product.id}
              className="flex flex-col gap-5 rounded-2xl border bg-white p-4 transition hover:shadow-md sm:flex-row sm:items-center"
            >
              {/* Product Image */}
              <div className="flex h-36 w-full items-center justify-center rounded-xl bg-gray-50 sm:w-36 sm:shrink-0">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                  className="h-full w-full object-contain p-3"
                />
              </div>

              {/* Product Information */}
              <div className="flex flex-1 flex-col justify-between gap-4">
                <div>
                  <h2 className="line-clamp-2 font-bold text-gray-900">
                    {product.title}
                  </h2>

                  <p className="mt-2 text-lg font-bold text-green-600">
                    ${product.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity and Remove */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 rounded-lg border p-1">
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={product.quantity <= 1}
                      onClick={() => removeFromCart(product.id)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </Button>

                    <span className="min-w-6 text-center font-semibold">
                      {product.quantity}
                    </span>

                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => addToCart(product)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </Button>
                  </div>

                  <Button
                    variant="ghost"
                    onClick={() => deleteFromCart(product.id)}
                    className="gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 size={17} />
                    Remove
                  </Button>
                </div>
              </div>

              {/* Product Total */}
              <div className="text-left sm:min-w-24 sm:text-right">
                <p className="text-sm text-gray-500">Subtotal</p>

                <p className="mt-1 font-bold text-gray-900">
                  ${(product.price * product.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          <Link
            to="/products"
            className="inline-flex items-center gap-2 pt-3 font-semibold text-blue-600 transition hover:text-blue-700"
          >
            <ArrowRight size={18} className="rotate-180" />
            Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="rounded-2xl border bg-gray-50 p-6 lg:sticky lg:top-24">
          <h2 className="mb-6 text-xl font-bold text-gray-900">
            Order Summary
          </h2>

          <div className="space-y-4 border-b pb-5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Different Products</span>
              <span className="font-semibold text-gray-900">{cart.length}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Total Items</span>
              <span className="font-semibold text-gray-900">{totalItems}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="font-semibold text-green-600">Free</span>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="font-bold text-gray-900">Total Price</span>

            <span className="text-2xl font-bold text-green-600">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <Button
            className="w-full gap-2 py-6 text-base font-semibold"
            onClick={() => {
              alert("Checkout feature coming soon!");
            }}
          >
            <ShoppingCart size={19} />
            Proceed to Checkout
          </Button>

          <p className="mt-4 text-center text-xs text-gray-500">
            Shipping is free on all orders.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Cart;
