import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de distribuidores
router.post('/init-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de distribuidores inicializado');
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

// Crear nuevo distribuidor
router.post('/create-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction(
      "createDistributor",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Distribuidor ${req.body.wallet} creado`);
    res.send(`Distribuidor ${req.body.wallet} creado`);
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

// Obtener distribuidor por wallet
router.post('/get-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction(
      "getDistributor",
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

// Obtener todos los distribuidores
router.post('/get-all-distributors', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction(
      "getAllDistributors",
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

// Actualizar distribuidor
router.put('/update-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction(
      "updateDistributor",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Distribuidor ${req.body.wallet} actualizado`);
    res.send(`Distribuidor ${req.body.wallet} actualizado`);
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

// Eliminar distribuidor
router.delete('/delete-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction(
      "deleteDistributor",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet
    );
    console.log(`Distribuidor ${req.body.wallet} eliminado`);
    res.send('Distribuidor eliminado');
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