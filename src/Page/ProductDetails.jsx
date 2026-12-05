import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  ShoppingCart,
  Star,
  Package,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState("");

  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["product", id],

    queryFn: async () => {
      const response = await fetch(`https://dummyjson.com/products/${id}`);

      if (!response.ok) {
        throw new Error("Failed to fetch product");
      }

      return response.json();
    },
  });

  useEffect(() => {
    setSelectedImage("");
  }, [id]);

  // Loading State
  if (isPending) {
    return (
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-2">
        <div className="animate-pulse rounded-2xl bg-gray-100 p-6">
          <div className="h-80 rounded-xl bg-gray-200" />

          <div className="mt-5 flex justify-center gap-3">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="h-16 w-16 rounded-lg bg-gray-200" />
            ))}
          </div>
        </div>

        <div className="animate-pulse space-y-5 py-5">
          <div className="h-8 w-3/4 rounded bg-gray-200" />
          <div className="h-4 w-full rounded bg-gray-200" />
          <div className="h-4 w-5/6 rounded bg-gray-200" />
          <div className="h-8 w-1/3 rounded bg-gray-200" />
          <div className="h-16 rounded bg-gray-200" />
          <div className="h-12 rounded bg-gray-200" />
        </div>
      </div>
    );
  }

  // Error State
  if (isError) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <Package className="mx-auto mb-4 text-gray-400" size={48} />

        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          Unable to Load Product
        </h2>

        <p className="mb-6 text-gray-500">{error.message}</p>

        <Button onClick={() => refetch()} className="gap-2">
          <RefreshCw size={18} />
          Try Again
        </Button>
      </div>
    );
  }

  const originalPrice =
    data.discountPercentage < 100
      ? data.price / (1 - data.discountPercentage / 100)
      : data.price;

  const isInCart = cart.some((item) => item.id === data.id);

  const handleAddToCart = () => {
    if (data.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    const existingProduct = cart.find((item) => item.id === data.id);

    if (existingProduct) {
      toast.success("Product quantity increased!");
    } else {
      toast.success("Product added to cart!");
    }

    addToCart(data);
  };

  const handleBuyNow = () => {
    if (data.stock <= 0) {
      toast.error("Product is out of stock!");
      return;
    }

    addToCart(data);
    navigate("/cart");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Product Images */}
        <div className="flex flex-col items-center rounded-2xl border bg-gray-50 p-5 sm:p-8">
          <div className="flex h-72 w-full items-center justify-center sm:h-96">
            <img
              src={selectedImage || data.thumbnail}
              alt={data.title}
              className="h-full w-full object-contain transition duration-300"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {data.images.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(image)}
                className={`flex h-16 w-16 items-center justify-center rounded-lg border bg-white p-1 transition ${
                  selectedImage === image
                    ? "border-blue-600 ring-2 ring-blue-100"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img
                  src={image}
                  alt={`${data.title} ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
            {data.category}
          </p>

          <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            {data.title}
          </h1>

          <p className="mt-4 leading-7 text-gray-600">{data.description}</p>

          {/* Price */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-3xl font-bold text-green-600">
              ${data.price.toFixed(2)}
            </p>

            {data.discountPercentage > 0 && (
              <>
                <p className="text-lg text-gray-400 line-through">
                  ${originalPrice.toFixed(2)}
                </p>

                <span className="rounded-lg bg-red-100 px-3 py-1 text-sm font-bold text-red-600">
                  -{data.discountPercentage.toFixed(1)}% OFF
                </span>
              </>
            )}
          </div>

          {/* Rating */}
          <div className="mt-4 flex items-center gap-2">
            <Star size={19} className="fill-yellow-400 text-yellow-400" />

            <span className="font-semibold text-gray-800">
              {data.rating} / 5
            </span>

            <span className="text-sm text-gray-400">
              ({data.reviews?.length || 0} Reviews)
            </span>
          </div>

          {/* Product Information */}
          <div className="mt-6 space-y-4 rounded-xl border p-4">
            <div className="flex justify-between gap-4 text-sm">
              <span className="font-semibold text-gray-700">Category</span>

              <span className="text-gray-500 capitalize">
                {data.category.replaceAll("-", " ")}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="font-semibold text-gray-700">Brand</span>

              <span className="text-gray-500">
                {data.brand || "Not available"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 border-t pt-4">
              <span className="font-semibold text-gray-700">Availability</span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  data.stock === 0
                    ? "bg-red-100 text-red-600"
                    : data.stock <= 10
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                }`}
              >
                {data.stock === 0
                  ? "Out of Stock"
                  : data.stock <= 10
                    ? `Only ${data.stock} left`
                    : "In Stock"}
              </span>
            </div>

            <div className="flex justify-between gap-4 text-sm">
              <span className="font-semibold text-gray-700">Stock</span>

              <span className="text-gray-500">{data.stock} units</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={handleAddToCart}
              disabled={data.stock <= 0}
              className={`w-full gap-2 py-6 text-base font-semibold transition hover:scale-[1.02] sm:flex-1 ${
                isInCart ? "bg-green-600 hover:bg-green-700" : ""
              }`}
            >
              <ShoppingCart size={20} />

              {data.stock <= 0
                ? "Out of Stock"
                : isInCart
                  ? "Add More"
                  : "Add To Cart"}
            </Button>

            <Button
              onClick={handleBuyNow}
              disabled={data.stock <= 0}
              variant="outline"
              className="w-full gap-2 py-6 text-base font-semibold transition hover:scale-[1.02] sm:flex-1"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
