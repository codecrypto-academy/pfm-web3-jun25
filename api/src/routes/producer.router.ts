import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Create mock producers
router.post('/init-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("InitLedger");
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
    const result = await ProducerContract.submitTransaction("createProducer", req.body.wallet, req.body.adminWallet, req.body.name, req.body.address, req.body.phone, req.body.email, req.body.certification ? JSON.stringify(req.body.certification) : "");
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

// Get producer
router.get('/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getProducer", req.params.idProducer);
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

// Delete producer
router.delete('/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("deleteProducer", req.params.idProducer);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

export default router;