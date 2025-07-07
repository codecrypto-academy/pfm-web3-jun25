import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de minoristas
router.post('/init-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de minoristas inicializado');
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

// Crear nuevo minorista
router.post('/create-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "createRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Minorista ${req.body.wallet} creado`);
    res.send(`Minorista ${req.body.wallet} creado`);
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

// Obtener minorista por wallet
router.post('/get-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "getRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet
    );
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

// Obtener todos los minoristas
router.post('/get-all-retailers', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "getAllRetailers",
      req.body.signer,
      req.body.message,
      req.body.signature
    );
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

// Actualizar minorista
router.put('/update-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "updateRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Minorista ${req.body.wallet} actualizado`);
    res.send(`Minorista ${req.body.wallet} actualizado`);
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

// Eliminar minorista
router.delete('/delete-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "deleteRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet
    );
    console.log(`Minorista ${req.body.wallet} eliminado`);
    res.send('Minorista eliminado');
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