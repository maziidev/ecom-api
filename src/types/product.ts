export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export type ProductInput = Omit<Product, 'id'>;

// const myProduct: Product = {
//   id: '1234',
//   name: 'Earbuds',
//   price: 23,
//   stock: 12,
// };

// const newProductData: ProductInput = {
//   name: 'iPhone xr',
//   price: 23,
//   stock: 12,
// };

// function calculateTotalValue(product: Product): number {
//   return product.price * product.stock;
// }

// const total = calculateTotalValue(myProduct);
// console.log(total);
