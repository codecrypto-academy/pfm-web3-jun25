import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init transfer to factory ledger
router.post('/init-transfer-to-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Transfer to factory ledger initialized');
    res.json({
      success: true,
      message: 'Transfer to factory ledger initialized',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de transferencias a fábrica',
      error: errorMsg
    });
  }
});

// Create transfer
router.post('/create-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("createTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.quantity.toString(), req.body.unit);
    console.log(`Transfer from ${req.body.producerWallet} to ${req.body.factoryWallet} created`);
    res.json({
      success: true,
      message: `Transfer from ${req.body.producerWallet} to ${req.body.factoryWallet} created`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear la transferencia',
      error: errorMsg
    });
  }
});

// Get transfer by producer and factory
router.post('/get-transfer-by-producer-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducerAndFactory", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Transferencias encontradas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener transferencias',
      error: errorMsg
    });
  }
});

// Get transfer by producer and factory and day
router.post('/get-transfer-by-producer-factory-day', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducerFactoryAndDay", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.day);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Transferencias encontradas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener transferencias',
      error: errorMsg
    });
  }
});

// Get transfers by producer
router.post('/get-transfers-by-producer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByProducer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Transferencias encontradas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener transferencias',
      error: errorMsg
    });
  }
});

// Get transfers by factory
router.post('/get-transfers-by-factory', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getTransfersByFactory", req.body.signer, req.body.message, req.body.signature, req.body.factoryWallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Transferencias encontradas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener transferencias',
      error: errorMsg
    });
  }
});

// Get all transfers
router.post('/get-all-transfers', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("getAllTransfers", req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todas las transferencias obtenidas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las transferencias',
      error: errorMsg
    });
  }
});

// Update transfer
router.put('/update-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("updateTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.timestamp, req.body.quantity.toString(), req.body.unit);
    console.log(`Transfer updated`);
    res.json({
      success: true,
      message: 'Transferencia actualizada',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar la transferencia',
      error: errorMsg
    });
  }
});

// Delete transfer
router.delete('/delete-transfer', async (req, res) => {
  try {
    const TransferToFactoryContract = await getContract("TransferToFactoryContract");
    const result = await TransferToFactoryContract.submitTransaction("deleteTransfer", req.body.signer, req.body.message, req.body.signature, req.body.producerWallet, req.body.factoryWallet, req.body.timestamp);
    console.log(`Transfer deleted`);
    res.json({
      success: true,
      message: 'Transferencia eliminada',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar la transferencia',
      error: errorMsg
    });
  }
});

export default router; 