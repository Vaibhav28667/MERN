const products = [
    { name: 'Laptop', price: 45000, category: 'Electronics', inStock: true },
    { name: 'Phone', price: 25000, category: 'Electronics', inStock: false },
    { name: 'Shirt', price: 800, category: 'Clothing', inStock: true },
    { name: 'Shoes', price: 2500, category: 'Clothing', inStock: true },
    { name: 'Watch', price: 5000, category: 'Accessories', inStock: false }
];
// (Map & Filter) - Using the products array above:
	// a) Use map() to create a new array with prices increased by 10 %
const increase = products.map((price) => price * 10);
console.log(increase);

    // b) Use filter() to get only products that are in stock
    const inStockproducts=('true')
	// c) Chain map and filter to get names of only Electronics products

