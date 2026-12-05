import { useState, type JSX } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import { type CartTypes } from "./types/productTypes";

function App(): JSX.Element {
  const [cart, setCart] = useState<CartTypes[]>([]);

  const handleAddProduct = (product: CartTypes): void => {
    setCart((prev: CartTypes[]): CartTypes[] => {
      const existingProduct = prev.find((pro) => pro.id === product.id);

      if (existingProduct) {
        return prev.map((pro) =>
          pro.id === product.id
            ? { ...pro, quantity: pro.quantity + product.quantity }
            : pro,
        );
      }

      return [...prev, product];
    });
  };

  const handleRemoveProduct = (id: number): void => {
    setCart((prev: CartTypes[]): CartTypes[] =>
      prev.filter((pro): boolean => pro.id !== id),
    );
  };
  return (
    <>
      <Navbar cart={cart} handleRemoveProduct={handleRemoveProduct} />
      <main className="container">
        <ProductCard handleAddProduct={handleAddProduct} />
      </main>
    </>
  );
}

export default App;
