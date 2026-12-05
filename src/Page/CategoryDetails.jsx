import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
function CategoryDetails() {
  const { slug } = useParams();

  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["category-products", slug],

    queryFn: async () => {
      const response = await fetch(
        `https://dummyjson.com/products/category/${slug}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch category products");
      }

      return response.json();
    },
  });

  if (isPending) {
    return (
      <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div key={item} className="animate-pulse rounded-2xl border p-4">
            <div className="mb-4 h-48 rounded-lg bg-gray-200" />
            <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />
            <div className="mb-4 h-4 w-1/2 rounded bg-gray-200" />
            <div className="h-10 w-full rounded-lg bg-gray-200" />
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
          className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
        >
          Try Again
        </button>
      </div>
    );
  }
  if (data.products.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="mb-2 text-2xl font-bold text-gray-800">
          No Products Found
        </h2>

        <p className="text-gray-500">
          There are no products in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div className="container p-6">
      <h1 className="mb-2 text-3xl font-bold capitalize text-gray-900">
        {slug.replaceAll("-", " ")} Products
      </h1>

      <p className="mb-8 text-gray-500">
        Explore our {slug.replaceAll("-", " ")} collection.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryDetails;
