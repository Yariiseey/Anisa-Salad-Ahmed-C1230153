import Header from "./component/Header";
import FlowerList from "./component/flowerList";
import Tocart from "./component/ToCart";
import { useState } from "react";

function App() {
  const [cart, setCart] = useState([]);

  // Add To Cart
  const addToCart = (food) => {
    const existingItem = 
    cart.find(
      (item) => 
        item.id === food.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...food,
          quantity: 1,
        },
      ]);
    }
  };

  // +
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // -
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove
  const removeItem = (id) => {
    setCart(
      cart.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">

        <Header />

        <div className="grid md:grid-cols-4 gap-6">

          <div className="md:col-span-3">
            <FlowerList addToCart={addToCart} />
          </div>

          <Tocart
            cart={cart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            removeItem={removeItem}
          />

        </div>

      </div>
    </div>
  );
}

export default App;