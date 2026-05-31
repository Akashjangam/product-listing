import Product from "./components/Product";
import "./App.css";

function App() {
  // Product Data
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: 55000,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
      stock: true,
    },
    {
      id: 2,
      name: "Smartphone",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
      stock: false,
    },
    {
      id: 3,
      name: "Headphones",
      price: 3500,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      stock: true,
    },
  ];

  return (
    <div className="container">
      <h1>Product Listing</h1>

      {/* Display Products */}
      <div className="product-grid">
        {products.map((product) => (
          <Product
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            stock={product.stock}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
