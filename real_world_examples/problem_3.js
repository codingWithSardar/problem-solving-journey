const products = [
  { id: 101, name: "T-Shirt", price: 1500, category: "Men" },
  { id: 102, name: "Jeans", price: 3500, category: "Men" },
  { id: 103, name: "Hoodie", price: 4000, category: "Women" },
  { id: 104, name: "Jacket", price: 5500, category: "Men" },
  { id: 105, name: "Shoes", price: 6000, category: "Men" }
];



function findProduct (products , productId){

    const product = products.find((product) => product.id   === productId) ;

    return product ;

}

console.log(findProduct(products , 103))