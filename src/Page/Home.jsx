import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "../components/ProductCard";
const Home = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["featuredProducts"],
    queryFn: async () => {
      const response = await fetch("https://dummyjson.com/products?limit=4");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      return response.json();
    },
  });
  return (
    <div className="container mx-auto px-6 py-16">
      <section className="mt-10 flex flex-col items-center justify-between gap-10 rounded-2xl bg-gray-100 p-10 md:flex-row">
        <div className="max-w-xl mt-10">
          <p className="mb-3 font-semibold text-blue-600">Welcome to MyStore</p>

          <h1 className="mb-6 text-4xl font-bold">
            Discover Products You Will Love
          </h1>

          <p className="mb-6 text-gray-600">
            Find the best products at the best prices. Shop your favorites
            today!
          </p>

          <Link
            to="/products"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Shop Now
          </Link>
        </div>

        <div className="text-8xl">🛍️</div>
      </section>
      <section className="mt-16 mb-5">
        <h2 className="mb-6 text-2xl font-bold">Featured Products</h2>

        {isPending && <p>Loading products...</p>}

        {isError && <p>Failed to load products.</p>}

        {data && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
