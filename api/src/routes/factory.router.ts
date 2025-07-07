import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init factory ledger
router.post('/init-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Factory ledger initialized');
    res.json({
      success: true,
      message: 'Factory ledger initialized',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de fábricas',
      error: errorMsg
    });
  }
});

// Create factory
router.post('/create-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("createFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email);
    console.log(`Factory ${req.body.wallet} created`);
    res.json({
      success: true,
      message: `Factory ${req.body.wallet} created`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear la fábrica',
      error: errorMsg
    });
  }
});

// Get factory by wallet
router.post('/get-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("getFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Fábrica encontrada',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener la fábrica',
      error: errorMsg
    });
  }
});

// Get all factories
router.post('/get-all-factories', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("getAllFactories", req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todas las fábricas obtenidas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las fábricas',
      error: errorMsg
    });
  }
});

// Update factory
router.put('/update-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("updateFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email);
    console.log(`Factory ${req.body.wallet} updated`);
    res.json({
      success: true,
      message: `Factory ${req.body.wallet} updated`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la fábrica',
      error: errorMsg
    });
  }
});

// Delete factory
router.delete('/delete-factory', async (req, res) => {
  try {
    const FactoryContract = await getContract("FactoryContract");
    const result = await FactoryContract.submitTransaction("deleteFactory", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    console.log(`Factory ${req.body.wallet} deleted`);
    res.json({
      success: true,
      message: `Factory ${req.body.wallet} deleted`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la fábrica',
      error: errorMsg
    });
  }
});

export default router;
