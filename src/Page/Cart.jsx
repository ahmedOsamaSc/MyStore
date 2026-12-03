import useCartStore from "../store/CartStore";
import { Button } from "@/components/ui/button";
function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const deleteFromCart = useCartStore((state) => state.deleteFromCart);
  const addToCart = useCartStore((state) => state.addToCart);
  const totalPrice = cart.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);
  const totalItems = cart.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);

  return (
    <div className="container p-6">
      <h1 className="text-2xl font-bold">Shopping Cart</h1>

      <p className="mt-4">Different Products: {cart.length}</p>
      <p>Total Items: {totalItems}</p>
      <p className="mt-2 text-lg font-bold">
        Total Price: ${totalPrice.toFixed(2)}
      </p>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cart.map((product, index) => (
            <div
              key={`${product.id}-${index}`}
              className="rounded-lg border p-4"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="mb-3 h-40 w-full object-contain"
              />
              <h2 className="font-semibold">{product.title}</h2>
              <p className="mt-2">${product.price}</p>
              <div className="mt-3 flex items-center gap-3">
                <Button onClick={() => removeFromCart(product.id)}>-</Button>

                <span>{product.quantity}</span>

                <Button onClick={() => addToCart(product)}>+</Button>
                <Button
                variant="destructive"
                onClick={() => deleteFromCart(product.id)}
              >
                Remove All
              </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cart;
