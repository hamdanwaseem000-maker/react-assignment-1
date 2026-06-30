import React from "react";

function App() {
  let products = [
    {id: 101,
     name: "Apple iPhone",
     price: 50000 },

    {id: 102,
     name: "Samsung Galaxy",
     price: 70000 },

    {id: 103,
     name: "Asus Laptop",
     price: 40000 },

    {id: 104,
     name: "Dell Laptop",
     price: 80000 },

    {id: 105,
     name: "HP Laptop",
     price: 35000 },

    {id: 106,
    name: "Acer Monitor",
    price: 45000 },
  ];

  // 1. Low to High
  const lowToHigh = [...products].sort((a, b) => a.price - b.price);

  // 2. Price > 45000 High to Low 
  const greaterThan45000 = [...products]
    .filter((item) => item.price > 45000)
    .sort((a, b) => b.price - a.price);

  // 3. Increase price by 10%
  const increasePrice = products.map((item) => ({
    ...item,
    price: Math.round(item.price * 1.1),
  }));

  // 4. Name starts with A
  const startsWithA = products.filter((item) =>
    item.name.toLowerCase().startsWith("a")
  );

  // 5. Top 3 expensive
  const top3 = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // 6. Average price
  const average =
    products.reduce((sum, item) => sum + item.price, 0) / products.length;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>PRODUCTS</h1>

      <hr />

      <h2>1. Products Sorted by Price (Low to High)</h2>
      {lowToHigh.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price}
        </div>
      ))}

      <hr />

      <h2>2. Products Price {" > "}45000 (High to Low)</h2>
      {greaterThan45000.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price}
        </div>
      ))}

      <hr />

      <h2>3. Products after 10% Price Increase</h2>
      {increasePrice.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price}
        </div>
      ))}

      <hr />

      <h2>4. Products Starting with A</h2>
      {startsWithA.length > 0 ? (
        startsWithA.map((item) => (
          <div key={item.id}>
            {item.name} - ${item.price}
          </div>
        ))
      ) : (
        <p>No Product Found</p>
      )}

      <hr />

      <h2>5. Top 3 Most Expensive Products</h2>
      {top3.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price}
        </div>
      ))}

      <hr />

      <h2>6. Above Average / Below Average</h2>
      {products.map((item) => (
        <div key={item.id}>
          {item.name} - ${item.price} -{" "}
          <b>{item.price >= average ? "Above Average" : "Below Average"}</b>
        </div>
      ))}
    </div>
  );
}

export default App;