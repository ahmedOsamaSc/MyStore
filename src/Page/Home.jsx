// import { Link } from "react-router";
// import { useQuery } from "@tanstack/react-query";
// import ProductCard from "../components/ProductCard";
// const Home = () => {
//   const { data, isPending, isError } = useQuery({
//     queryKey: ["featuredProducts"],
//     queryFn: async () => {
//       const response = await fetch("https://dummyjson.com/products?limit=4");

//       if (!response.ok) {
//         throw new Error("Failed to fetch products");
//       }

//       return response.json();
//     },
//   });
//   return (
//     <div className="container mx-auto px-6 py-16">
//       <section className="mt-10 flex flex-col items-center justify-between gap-10 rounded-2xl bg-gray-100 p-10 md:flex-row">
//         <div className="max-w-xl mt-10">
//           <p className="mb-3 font-semibold text-blue-600">Welcome to MyStore</p>

//           <h1 className="mb-6 text-4xl font-bold">
//             Discover Products You Will Love
//           </h1>

//           <p className="mb-6 text-gray-600">
//             Find the best products at the best prices. Shop your favorites
//             today!
//           </p>

//           <Link
//             to="/products"
//             className="mt-4 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"
//           >
//             Shop Now
//           </Link>
//         </div>

//         <div className="text-8xl">🛍️</div>
//       </section>
//       <section className="mt-16 mb-5">
//         <h2 className="mb-6 text-2xl font-bold">Featured Products</h2>

//         {isPending && <p>Loading products...</p>}

//         {isError && <p>Failed to load products.</p>}

//         {data && (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {data.products.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// };

// export default Home;

import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ShoppingBag } from "lucide-react";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const { data, isPending, isError, refetch } = useQuery({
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
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-between gap-10 overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-white to-blue-100 p-8 shadow-sm md:flex-row md:p-14 mt-9">
        <div className="z-10 max-w-xl text-center md:text-left">
          <span className="mb-5 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Welcome to MyStore
          </span>

          <h1 className="mb-6 text-4xl leading-tight font-extrabold text-gray-900 md:text-5xl lg:text-6xl">
            Discover Products
            <span className="block text-blue-600">You Will Love</span>
          </h1>

          <p className="mb-8 max-w-lg text-base leading-7 text-gray-600 md:text-lg">
            Find amazing products at great prices. Explore our collection and
            discover something special for yourself.
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Shop Now
            <ArrowRight size={20} />
          </Link>
        </div>
        
        <div className="relative flex h-56 w-56 shrink-0 items-center justify-center rounded-full bg-white shadow-xl md:h-72 md:w-72">
          <div className="absolute inset-4 rounded-full border-2 border-dashed border-blue-200" />
          <ShoppingBag
            size={110}
            strokeWidth={1.3}
            className="text-blue-600 md:h-36 md:w-36"
          />
          <span className="absolute -right-2 top-8 rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-lg">
            MyStore
          </span>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold text-blue-600">
              OUR COLLECTION
            </p>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            className="inline-flex items-center gap-1 font-semibold text-blue-600 transition hover:text-blue-800"
          >
            View All
            <ArrowRight size={18} />
          </Link>
        </div>

        {isPending && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl border p-4"
              >
                <div className="mb-4 h-48 rounded-lg bg-gray-200" />

                <div className="mb-3 h-4 w-3/4 rounded bg-gray-200" />

                <div className="mb-4 h-4 w-1/2 rounded bg-gray-200" />

                <div className="h-10 w-full rounded-lg bg-gray-200" />
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-xl bg-red-50 p-8 text-center">
            <p className="mb-4 text-red-600">Failed to load products.</p>
            <button
              onClick={() => refetch()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        )}

        {data?.products?.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {data && data.products.length === 0 && (
          <p className="rounded-xl bg-gray-50 py-10 text-center text-gray-500">
            No featured products available.
          </p>
        )}
      </section>
    </div>
  );
};

export default Home;
