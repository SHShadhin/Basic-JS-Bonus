const products = [
  { id: 1, name: "Samsung Phone", price: 25000 },
  { id: 2, name: "Max iphone", price: 125000 },
  { id: 3, name: "Sony phone", price: 25000 },
  { id: 4, name: "One pHone", price: 25000 },
  { id: 5, name: "Lenovo laptop", price: 125000 },
  { id: 6, name: "Macbook laptop pro", price: 225000 },
  { id: 7, name: "Oppo reno phone", price: 25000 },
  { id: 8, name: "Doyel Laptop", price: 25000 },
];



function findMatchProducts(products, search) {
    let matchedProducts = []; 

  for (let product of products) {
    if(product.name.toLowerCase().includes(search.toLowerCase())) {
        matchedProducts.push(product);
    }
  }
  return matchedProducts;
}

const output = findMatchProducts(products, 'phone')
console.log(output);

