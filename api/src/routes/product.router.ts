import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init product ledger
router.post('/init-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Product ledger initialized');
    res.json({
      success: true,
      message: 'Product ledger initialized',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de productos',
      error: errorMsg
    });
  }
});

// Create product
router.post('/create-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("createProduct", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet, req.body.producerWallet, req.body.productId, req.body.name, req.body.description, req.body.quantity.toString(), req.body.unit);
    console.log(`Product ${req.body.productId} created`);
    res.json({
      success: true,
      message: `Product ${req.body.productId} created`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear el producto',
      error: errorMsg
    });
  }
});

// Get product by ID
router.post('/get-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Producto encontrado',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el producto',
      error: errorMsg
    });
  }
});

// Get all products
router.post('/get-all-products', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getAllProducts", req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todos los productos obtenidos',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los productos',
      error: errorMsg
    });
  }
});

// Get products by factory
router.post('/get-products-by-factory', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProductsByFactory", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Productos encontrados',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los productos',
      error: errorMsg
    });
  }
});

// Get products by producer
router.post('/get-products-by-producer', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProductsByProducer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Productos encontrados',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los productos',
      error: errorMsg
    });
  }
});

// Update product
router.put('/update-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("updateProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId, req.body.name, req.body.description, req.body.quantity.toString(), req.body.unit);
    console.log(`Product ${req.body.productId} updated`);
    res.json({
      success: true,
      message: `Product ${req.body.productId} updated`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el producto',
      error: errorMsg
    });
  }
});

// Delete product
router.delete('/delete-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("deleteProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId);
    console.log(`Product ${req.body.productId} deleted`);
    res.json({
      success: true,
      message: `Product ${req.body.productId} deleted`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el producto',
      error: errorMsg
    });
  }
});

export default router; 