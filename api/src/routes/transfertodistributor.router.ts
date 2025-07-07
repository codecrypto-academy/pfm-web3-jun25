import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de transferencias a distribuidores
router.post('/init-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de transferencias a distribuidores inicializado');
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

// Crear nueva transferencia a distribuidor
router.post('/create-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "createTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
      req.body.productId,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia de ${req.body.factoryWallet} a ${req.body.distributorWallet} creada`);
    res.send(`Transferencia de ${req.body.factoryWallet} a ${req.body.distributorWallet} creada`);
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
router.post('/get-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "getTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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
router.post('/get-all-transfers-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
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

// Obtener transferencias por fábrica
router.post('/get-transfers-by-factory-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "getTransfersByFactory",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet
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
router.post('/get-transfers-by-distributor-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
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

// Actualizar transferencia
router.put('/update-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "updateTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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
router.delete('/delete-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "deleteTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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