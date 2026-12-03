//المنتجات
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

function Categories() {
  const { data, isPending, isError, error } = useQuery({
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
    return <p className="p-6">Loading categories...</p>;
  }

  if (isError) {
    return <p className="p-6">Error: {error.message}</p>;
  }

  return (
    <div className="container p-6">
      <h1 className="mb-6 text-2xl font-bold">Categories</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((category) => (
          <Link
            key={category.slug}
            to={`/categories/${category.slug}`}
            className="block rounded-lg border p-4 transition hover:shadow-lg"
          >
            <h2 className="font-semibold">{category.name}</h2>

            <p className="mt-2 text-sm text-gray-500">Slug: {category.slug}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Categories;
