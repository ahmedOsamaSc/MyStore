import { useQuery } from "@tanstack/react-query";
import { useState, useDeferredValue } from "react";

import ProductCard from "../components/ProductCard";
function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const deferredSearch = useDeferredValue(search);
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["products", deferredSearch, selectedCategory, sortBy],
    placeholderData: (previousData) => previousData,

    queryFn: async () => {
      const params = new URLSearchParams();

      if (deferredSearch.trim() && !selectedCategory) {
        params.set("q", deferredSearch.trim());
      }
      if (sortBy) {
        const [sortByField, sortOrder] = sortBy.split("-");
        params.set("sortBy", sortByField);
        params.set("order", sortOrder === "asc" ? "asc" : "desc");
      }

      const baseUrl = selectedCategory
        ? `https://dummyjson.com/products/category/${selectedCategory}`
        : deferredSearch.trim()
          ? "https://dummyjson.com/products/search"
          : "https://dummyjson.com/products";

      const queryString = params.toString();
      const url = queryString ? `${baseUrl}?${queryString}` : baseUrl;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return response.json();
    },
  });

  const {
    data: categories,
    isPending: categoriesLoading,
    isError: categoriesError,
  } = useQuery({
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
    return <p>Loading products...</p>;
  }

  if (isError) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="container p-6">
      <h1 className="mb-6 text-2xl font-bold">Products</h1>
      {categoriesLoading && <p>Loading categories...</p>}

      {categoriesError && <p>Failed to load categories.</p>}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setSelectedCategory("");
        }}
        className="mb-6 w-full rounded-lg border p-3"
      />
      <select
        className="mb-6 w-full rounded-lg border p-3"
        onChange={(event) => setSelectedCategory(event.target.value)}
        value={selectedCategory}
      >
        <option value="">All Categories</option>

        {categories?.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
      <select
        className="mb-6 w-full rounded-lg border p-3"
        value={sortBy}
        onChange={(event) => setSortBy(event.target.value)}
      >
        <option value="">Default Sorting</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
      {/* محتوي المنتج الحالي */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
