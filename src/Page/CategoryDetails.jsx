import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
function CategoryDetails() {
  const { slug } = useParams();

  const { data, isPending, isError, error } = useQuery({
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
    return <p className="p-6">Loading products...</p>;
  }

  if (isError) {
    return <p className="p-6">Error: {error.message}</p>;
  }

  return (
    <div className="container p-6">
      <h1 className="mb-6 text-2xl font-bold">{slug} Products</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default CategoryDetails;
