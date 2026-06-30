import { prisma } from '../db/prisma.js';
import { ProductInput } from '../types/product.js';

export async function createProduct(data: ProductInput) {
  return prisma.product.create({ data });
}

export async function getAllProducts() {
  return prisma.product.findMany();
}

export async function getProductById(id: string) {
  return prisma.product.findUnique({ where: { id } });
}

export async function updateProduct(id: string, data: Partial<ProductInput>) {
  return prisma.product.update({ where: { id }, data });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}
