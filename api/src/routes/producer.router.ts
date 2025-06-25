import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init producer ledger
router.post('/init-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Producer ledger initialized');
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

// Create producer
router.post('/create-producer', async (req, res) => {
  // Falta la firma con ethers y pasarla como parametro
  // 
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("createProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email, req.body.certifications ? req.body.certifications : "");
    console.log(`Producer ${req.body.wallet} created`);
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

// Get producer by wallet
router.post('/get-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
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

// Get all producers
router.post('/get-all-producers', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getAllProducers", req.body.signer, req.body.message, req.body.signature);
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

// Update producer
router.put('/update-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("updateProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email, req.body.certifications ? req.body.certifications : "");
    console.log(`Producer ${req.body.wallet} updated`);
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

// Delete producer
router.delete('/delete-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("deleteProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    console.log(`Producer ${req.body.wallet} deleted`);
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