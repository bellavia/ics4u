interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

let products: Product[] = [
  { id: 1, name: "Wireless Mouse", price: 25, inStock: true },
  { id: 2, name: "Keyboard", price: 45.5, inStock: false },
  { id: 3, name: "Monitor", price: 180, inStock: true },
  { id: 4, name: "USB Cable", price: 8.99, inStock: true },
  { id: 5, name: "Webcam", price: 60, inStock: false },
];

// Names of products in stock
let inStockNames: string[] = products
  .filter((p) => p.inStock)
  .map((p) => p.name);
console.log("\nIn stock: " + inStockNames.join(", "));

// Find by id
let id: number = Number(prompt("\nEnter a product id: "));
let found: Product | undefined = products.find((p) => p.id === id);

if (found) {
  console.log("Found: " + found.name);
} else {
  console.log("Not found");
}

export {};
