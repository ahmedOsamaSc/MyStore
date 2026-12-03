import { useParams,useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";
function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState("");

  const addToCart = useCartStore((state) => state.addToCart);
  const cart = useCartStore((state) => state.cart);

  const { data, isPending, isError, error } = useQuery({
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

  if (isPending) {
    return <p className="p-6">Loading product...</p>;
  }

  if (isError) {
    return <p className="p-6">Error: {error.message}</p>;
  }

  const originalPrice =
    data.discountPercentage < 100
      ? data.price / (1 - data.discountPercentage / 100)
      : data.price;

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
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        {/* Product Images */}
        <div className="flex flex-col items-center rounded-2xl bg-gray-50 p-8">
          {/* Main Image */}
          <div className="flex w-full items-center justify-center">
            <img
              src={selectedImage || data.thumbnail}
              alt={data.title}
              className="h-80 w-full object-contain"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {data.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${data.title} ${index + 1}`}
                onClick={() => setSelectedImage(image)}
                className={`h-16 w-16 cursor-pointer rounded-lg border bg-white p-1 object-contain transition ${
                  selectedImage === image
                    ? "border-blue-600"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold">{data.title}</h1>

          <p className="mt-4 leading-7 text-gray-600">{data.description}</p>

          {/* Price */}
          <div className="mt-4 flex items-center gap-3">
            <p className="text-2xl font-bold text-green-600">${data.price}</p>

            {data.discountPercentage > 0 && (
              <p className="text-lg text-gray-400 line-through">
                ${originalPrice.toFixed(2)}
              </p>
            )}
          </div>

          {/* Rating and Discount */}
          <div className="mt-3 flex items-center gap-3">
            <span className="text-yellow-500">⭐ {data.rating} / 5</span>

            {data.discountPercentage > 0 && (
              <span className="rounded bg-red-100 px-2 py-1 text-sm font-semibold text-red-600">
                -{data.discountPercentage.toFixed(1)}% OFF
              </span>
            )}
          </div>

          {/* Product Details */}
          {/* <div className="mt-5 space-y-2 text-sm text-gray-600">
            <p>
              <span className="font-semibold text-gray-900">Category:</span>{" "}
              {data.category}
            </p>

            <p>
              <span className="font-semibold text-gray-900">Brand:</span>{" "}
              {data.brand || "Not available"}
            </p>

            <p>
              <span className="font-semibold text-gray-900">Stock:</span>{" "}
              {data.stock} units
            </p>

            <p>
              <span className="font-semibold text-gray-900">Availability:</span>{" "}
              <span
                className={data.stock > 0 ? "text-green-600" : "text-red-600"}
              >
                {data.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </p>
          </div> */}
          {/* Product Details */}
          <div className="mt-5 space-y-3 text-sm text-gray-600">
            <p>
              <span className="font-semibold text-gray-900">Category:</span>{" "}
              {data.category}
            </p>

            <p>
              <span className="font-semibold text-gray-900">Brand:</span>{" "}
              {data.brand || "Not available"}
            </p>

            <div className="flex items-center justify-between rounded-lg border p-3">
              <span className="font-semibold text-gray-900">Availability:</span>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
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

            <p>
              <span className="font-semibold text-gray-900">Stock:</span>{" "}
              {data.stock} units
            </p>
          </div>

          {/* Add To Cart */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={handleAddToCart}
              disabled={data.stock <= 0}
              className={` w-full gap-2 py-6 text-base font-semibold shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg md:w-fit ${
                cart.some((item) => item.id === data.id)
                  ? "bg-green-600 hover:bg-green-700"
                  : ""
              }`}
            >
              {data.stock > 0 ? (
                <>
                  <ShoppingCart size={20} />
                  {cart.some((item) => item.id === data.id)
                    ? "Add More"
                    : "Add To Cart"}
                </>
              ) : (
                "Out of Stock"
              )}
            </Button>
            <Button
              onClick={handleBuyNow}
              disabled={data.stock <= 0}
              variant="outline"
              className="w-full gap-2 py-6 text-base font-semibold shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg md:w-fit"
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
