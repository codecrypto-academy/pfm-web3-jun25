import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init transfer to factory ledger
router.post('/init-transfer-to-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Transfer to factory ledger initialized');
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

// Create transfer
router.post('/create-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("createTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.quantity.toString(), req.body.unit);
    console.log(`Transfer from ${req.body.producerWallet} to ${req.body.factoryWallet} created`);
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

// Get transfer by producer and factory
router.post('/get-transfer-by-producer-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducerAndFactory", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet);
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

// Get transfer by producer and factory and day
router.post('/get-transfer-by-producer-factory-day', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducerFactoryAndDay", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.day);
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

// Get transfers by producer
router.post('/get-transfers-by-producer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet);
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

// Get transfers by factory
router.post('/get-transfers-by-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByFactory", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet);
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

// Get all transfers
router.post('/get-all-transfers', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getAllTransfers", req.body.signer, req.body.message, req.body.signature);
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


// Update transfer
router.put('/update-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("updateTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.timestamp, req.body.quantity.toString(), req.body.unit);
    console.log(`Transfer updated`);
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

// Delete transfer
router.delete('/delete-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("deleteTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.timestamp);
    console.log(`Transfer deleted`);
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