import { createElement } from "react";
import { createBrowserRouter } from "react-router";
import App from "../App.jsx";
import Home from "../Page/Home.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import Products from "../Page/Products.jsx";
import ProductDetails from "../Page/ProductDetails.jsx";
import Categories from "../Page/Categories.jsx";
import CategoryDetails from "../Page/CategoryDetails.jsx";
import Cart from "../Page/Cart.jsx";
import ProtectedLayout from "../components/ProtectedLayout.jsx";
const routes = createBrowserRouter([
  {
    path: "/",
    element: createElement(App),
  },
  {
    element: createElement(ProtectedRoute),
    children: [
      {
        element: createElement(ProtectedLayout),
        children: [
          {
            path: "/home",
            element: createElement(Home),
          },
          {
            path: "/products",
            element: createElement(Products),
          },
          {
            path: "/products/:id",
            element: createElement(ProductDetails),
          },
          {
            path: "/categories",
            element: createElement(Categories),
          },
          {
            path: "/categories/:slug",
            element: createElement(CategoryDetails),
          },
          {
            path: "/cart",
            element: createElement(Cart),
          },
        ],
      },
    ],
  },
]);

export default routes;
