
import { useQuery } from "@tanstack/react-query";
import { useState, useDeferredValue } from "react";
import ProductCard from "../components/ProductCard";

function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("");

  const deferredSearch = useDeferredValue(search);

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useQuery({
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
        params.set("order", sortOrder);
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

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSortBy("");
  };

  if (isPending) {
    return (
      <div className="container mx-auto grid grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4, 8, 9, 10, 11].map((item) => (
          <div
            key={item}
            className="animate-pulse rounded-xl border p-4"
          >
            <div className="mb-4 h-48 rounded-lg bg-gray-200" />
            <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />
            <div className="mb-4 h-4 w-1/2 rounded bg-gray-200" />
            <div className="h-10 rounded-lg bg-gray-200" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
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
    <div className="container mx-auto px-4 py-10 md:px-6">
      <div className="mb-8">
        <p className="mb-2 font-semibold text-blue-600">OUR COLLECTION</p>
        <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
          All Products
        </h1>
        <p className="mt-2 text-gray-500">
          Discover our collection and find your favorites.
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border bg-gray-50 p-5 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setSelectedCategory("");
          }}
          className="w-full rounded-lg border bg-white p-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <select
          className="w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-500"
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
          className="w-full rounded-lg border bg-white p-3 outline-none focus:border-blue-500"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="">Default Sorting</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>

        <button
          onClick={clearFilters}
          className="text-left font-semibold text-blue-600 transition hover:text-blue-800 md:col-span-3"
        >
          Clear Filters
        </button>

        {categoriesError && (
          <p className="text-sm text-red-500 md:col-span-3">
            Failed to load categories.
          </p>
        )}

        {categoriesLoading && (
          <p className="text-sm text-gray-500 md:col-span-3">
            Loading categories...
          </p>
        )}
      </div>

      {/* Products Count */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">
          Products ({data.products.length})
        </h2>

        {isFetching && (
          <span className="text-sm text-blue-600">
            Updating...
          </span>
        )}
      </div>

      {/* Products */}
      {data.products.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-gray-50 px-4 py-16 text-center">
          <h3 className="mb-2 text-xl font-bold text-gray-800">
            No Products Found
          </h3>
          <p className="mb-5 text-gray-500">
            Try changing your search or filters.
          </p>
          <button
            onClick={clearFilters}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default Products;
