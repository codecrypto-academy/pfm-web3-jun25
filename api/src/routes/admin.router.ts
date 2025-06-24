import express from 'express';
import { getContract } from "../services/hlf";
const router = express.Router();

// Init admin ledger
router.post('/init-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("InitLedger");
    console.log('Admin ledger initialized');
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Create admin
router.post('/create-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("createAdministrator", req.body.wallet);
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(`Admin ${req.body.wallet} created`);
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Get admin by wallet
router.get('/admin/:wallet', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAdministrator", req.params.wallet);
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
router.get('/admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAllAdministrators");
    console.log(Buffer.from(result).toString('utf-8'));
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Delete admin
router.delete('/admin/:wallet', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("deleteAdministrator", req.params.wallet);
    console.log(`Admin ${req.params.wallet} deleted`);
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