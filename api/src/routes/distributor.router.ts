import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de distribuidores
router.post('/init-distributor', async (req, res) => {
  try {
    const DistributorContract = await getContract("DistributorContract");
    const result = await DistributorContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de distribuidores inicializado');
    res.json({
      success: true,
      message: 'Ledger de distribuidores inicializado',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de distribuidores',
      error: errorMsg
    });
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
    res.json({
      success: true,
      message: `Distribuidor ${req.body.wallet} creado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear el distribuidor',
      error: errorMsg
    });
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
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Distribuidor encontrado',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el distribuidor',
      error: errorMsg
    });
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
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todos los distribuidores obtenidos',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los distribuidores',
      error: errorMsg
    });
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
    res.json({
      success: true,
      message: `Distribuidor ${req.body.wallet} actualizado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el distribuidor',
      error: errorMsg
    });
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
    res.json({
      success: true,
      message: `Distribuidor ${req.body.wallet} eliminado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el distribuidor',
      error: errorMsg
    });
  }
});

export default router; 