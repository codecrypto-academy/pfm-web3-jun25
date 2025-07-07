import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init product ledger
router.post('/init-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Product ledger initialized');
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Create product
router.post('/create-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("createProduct", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet, req.body.producerWallet, req.body.productId, req.body.name, req.body.description, req.body.quantity.toString(), req.body.unit);
    console.log(`Product ${req.body.productId} created`);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Get product by ID
router.post('/get-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId);
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Get all products
router.post('/get-all-products', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getAllProducts", req.body.signer, req.body.message, req.body.signature);
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Get products by factory
router.post('/get-products-by-factory', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProductsByFactory", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet);
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Get products by producer
router.post('/get-products-by-producer', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("getProductsByProducer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet);
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Update product
router.put('/update-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("updateProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId, req.body.name, req.body.description, req.body.quantity.toString(), req.body.unit);
    console.log(`Product ${req.body.productId} updated`);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

// Delete product
router.delete('/delete-product', async (req, res) => {
  try {
    const ProductContract = await getContract("ProductContract");
    const result = await ProductContract.submitTransaction("deleteProduct", req.body.signer, req.body.message, req.body.signature, req.body.productId);
    console.log(`Product ${req.body.productId} deleted`);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    if (error.details) {
      console.log(`${error.details[0].message}`);
      res.status(500).send(error.details[0].message);
    } else {
      console.log(`${error.message}`);
      res.status(500).send(error.message);
    }
  }
});

export default router; 