import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de transferencias a minoristas
router.post('/init-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de transferencias a minoristas inicializado');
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

// Crear nueva transferencia a minorista
router.post('/create-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "createTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia de ${req.body.distributorWallet} a ${req.body.retailerWallet} creada`);
    res.send(`Transferencia de ${req.body.distributorWallet} a ${req.body.retailerWallet} creada`);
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

// Obtener transferencia específica
router.post('/get-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp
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

// Obtener todas las transferencias
router.post('/get-all-transfers-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getAllTransfers",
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

// Obtener transferencias por distribuidor
router.post('/get-transfers-by-distributor-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfersByDistributor",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet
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

// Obtener transferencias por minorista
router.post('/get-transfers-by-retailer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfersByRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.retailerWallet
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

// Actualizar transferencia
router.put('/update-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "updateTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia actualizada`);
    res.send('Transferencia actualizada');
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

// Eliminar transferencia
router.delete('/delete-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "deleteTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp
    );
    console.log(`Transferencia eliminada`);
    res.send('Transferencia eliminada');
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