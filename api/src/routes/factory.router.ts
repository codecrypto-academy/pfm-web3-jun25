import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init factory ledger
router.post('/init-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Factory ledger initialized');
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

// Create factory
router.post('/create-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("createFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email);
    console.log(`Factory ${req.body.wallet} created`);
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

// Get factory by wallet
router.post('/get-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("getFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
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

// Get all factories
router.post('/get-all-factories', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("getAllFactories", req.body.signer, req.body.message, req.body.signature);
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

// Update factory
router.put('/update-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("updateFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email);
    console.log(`Factory ${req.body.wallet} updated`);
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

// Delete factory
router.delete('/delete-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("deleteFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    console.log(`Factory ${req.body.wallet} deleted`);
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
