
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import {
  Smartphone,
  Laptop,
  Shirt,
  Home,
  Sparkles,
  ShoppingBag,
  Watch,
  Dumbbell,
  Car,
  Utensils,
  Package,
} from "lucide-react";

const categoryIcons = {
  smartphones: Smartphone,
  laptops: Laptop,
  fragrances: Sparkles,
  skincare: Sparkles,
  groceries: ShoppingBag,
  "home-decoration": Home,
  furniture: Home,
  tops: Shirt,
  "womens-dresses": Shirt,
  "womens-shoes": ShoppingBag,
  "mens-shirts": Shirt,
  "mens-shoes": ShoppingBag,
  "mens-watches": Watch,
  "womens-watches": Watch,
  "sports-accessories": Dumbbell,
  vehicle: Car,
  motorcycle: Car,
  "kitchen-accessories": Utensils,
};

function Categories() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await fetch("https://dummyjson.com/products/categories");

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      return response.json();
    },
  });

  if (isPending) {
    return (
      <div className="container mx-auto grid grid-cols-1 gap-5 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-2xl border p-6"
          >
            <div className="mb-5 h-14 w-14 rounded-xl bg-gray-200" />
            <div className="mb-3 h-5 w-3/4 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="mb-4 text-red-600">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="mb-10 text-center">
        <p className="mb-2 font-semibold text-blue-600">
          EXPLORE MYSTORE
        </p>

        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Shop by Category
        </h1>

        <p className="mt-3 text-gray-500">
          Find exactly what you are looking for.
        </p>
      </div>

      {data.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.map((category) => {
            const Icon = categoryIcons[category.slug] || Package;

            return (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group rounded-2xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={28} />
                </div>

                <h2 className="mb-2 text-lg font-bold text-gray-800 transition group-hover:text-blue-600">
                  {category.name}
                </h2>

                <p className="text-sm text-gray-500">
                  Explore Collection
                </p>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="rounded-xl bg-gray-50 py-12 text-center text-gray-500">
          No categories available.
        </p>
      )}
    </div>
  );
}

export default Categories;
