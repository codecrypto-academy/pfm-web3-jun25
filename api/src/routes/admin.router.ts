import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init admin ledger
router.post('/init-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Admin ledger initialized');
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

// Create admin
router.post('/create-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("createAdministrator", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.email);
    console.log(`Admin ${req.body.wallet} created`);
    res.send(`Admin ${req.body.wallet} created`);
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

// Get admin by wallet
router.post('/get-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAdministrator", req.body.wallet, req.body.signer, req.body.message, req.body.signature);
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

// Get all admins
router.post('/get-all-admins', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAllAdministrators", req.body.signer, req.body.message, req.body.signature);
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

// Update admin by wallet
router.put('/update-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("updateAdministrator", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.email);
    console.log(`Admin ${req.body.wallet} updated`);
    res.send(`Admin ${req.body.wallet} updated`);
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

// Delete admin
router.delete('/admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("deleteAdministrator", req.body.wallet, req.body.signer, req.body.message, req.body.signature);
    console.log(`Admin ${req.body.wallet} deleted`);
    res.send('Admin deleted');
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