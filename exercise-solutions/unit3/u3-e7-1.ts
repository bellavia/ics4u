interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

let product: Product = {
  id: 1,
  name: "Wireless Mouse",
  price: 25,
  inStock: true,
};

console.log(product.name + " costs $" + product.price.toFixed(2));

product.price = product.price * 0.9;
product.inStock = false;

console.log(JSON.stringify(product, null, 2));

export {};
