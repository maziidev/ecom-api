import { Request, Response } from 'express';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from '../services/product.service.js';

export async function handleCreateProduct(req: Request, res: Response) {
  const { name, price, stock } = req.body;

  if (!name || typeof price !== 'number' || typeof stock !== 'number') {
    res.status(400).json({
      error: 'invalid product-data',
    });
    return;
  }

  const product = await createProduct({ name, price, stock });
  res.status(201).json(product);
}

export async function handleGetAllProduct(req: Request, res: Response) {
  const data = await getAllProducts();
  res.json(data);
}

export async function handleGetProductById(req: Request, res: Response) {
  const productId = req.params.id as string;
  const data = await getProductById(productId);
  if (!data) {
    res.status(404).json({
      error: 'data is undefined - nothing was found',
    });
    return;
  }
  res.json(data);
}

export async function handleUpdateProduct(req: Request, res: Response) {
  const productId = req.params.id as string;

  try {
    const updated = await updateProduct(productId, req.body);
    res.json(updated);
  } catch (error) {
    res.status(404).json({
      error: 'Product not found',
    });
  }
}

export async function handleDeleteProduct(req: Request, res: Response) {
  const productId = req.params.id as string;
  try {
    await deleteProduct(productId);
    res.status(204).send();
  } catch (error) {
    res.status(404).json({
      error: 'Product not found',
    });
  }
}
