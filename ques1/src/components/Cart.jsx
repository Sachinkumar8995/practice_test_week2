import { useState } from "react";

export default function App() {
  const productsData = [
    { id: 1, name: "Mobile", price: 15000 },
    { id: 2, name: "Fridge", price: 10000 },
    { id: 3, name: "AC", price: 30000 },
  ];

  const [cart, setCart] = useState([]);

  // toggle add/remove
  const toggleCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart([...cart, product]);
    }
  };

  // total price
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center pt-16">
      <h1 className="text-2xl font-bold mb-6">Product List</h1>

      <table className="bg-white shadow-lg rounded-lg overflow-hidden w-[400px]">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 border">Product Name</th>
            <th className="p-3 border">Price</th>
            <th className="p-3 border">Action</th>
          </tr>
        </thead>

        <tbody>
          {productsData.map((product) => {
            const inCart = cart.some((item) => item.id === product.id);

            return (
              <tr key={product.id} className="text-center">
                <td className="p-3 border">{product.name}</td>
                <td className="p-3 border">{product.price}</td>
                <td className="p-3 border">
                  <button
                    onClick={() => toggleCart(product)}
                    className={`px-4 py-1 rounded text-white font-semibold transition 
                    ${
                      inCart
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {inCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Total */}
      <div className="mt-8 bg-gray-300 px-10 py-4 rounded-lg shadow-md text-xl font-semibold">
        Total Price: {total}
      </div>
    </div>
  );
}
