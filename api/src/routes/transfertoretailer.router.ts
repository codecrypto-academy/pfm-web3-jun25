import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de transferencias a minoristas
router.post('/init-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de transferencias a minoristas inicializado');
    res.json({
      success: true,
      message: 'Ledger de transferencias a minoristas inicializado',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de transferencias a minoristas',
      error: errorMsg
    });
  }
});

// Crear nueva transferencia a minorista
router.post('/create-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "createTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia de ${req.body.distributorWallet} a ${req.body.retailerWallet} creada`);
    res.json({
      success: true,
      message: `Transferencia de ${req.body.distributorWallet} a ${req.body.retailerWallet} creada`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear la transferencia a minorista',
      error: errorMsg
    });
  }
});

// Obtener transferencia específica
router.post('/get-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp
    );
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Transferencia encontrada',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener la transferencia',
      error: errorMsg
    });
  }
});

// Obtener todas las transferencias
router.post('/get-all-transfers-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getAllTransfers",
      req.body.signer,
      req.body.message,
      req.body.signature
    );
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todas las transferencias a minoristas obtenidas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las transferencias a minoristas',
      error: errorMsg
    });
  }
});

// Obtener transferencias por distribuidor
router.post('/get-transfers-by-distributor-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfersByDistributor",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet
    );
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
      message: 'Error al obtener las transferencias',
      error: errorMsg
    });
  }
});

// Obtener transferencias por minorista
router.post('/get-transfers-by-retailer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "getTransfersByRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.retailerWallet
    );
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
      message: 'Error al obtener las transferencias',
      error: errorMsg
    });
  }
});

// Actualizar transferencia
router.put('/update-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "updateTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia actualizada`);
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

// Eliminar transferencia
router.delete('/delete-transfer-to-retailer', async (req, res) => {
  try {
    const TransferToRetailerContract = await getContract("TransferToRetailerContract");
    const result = await TransferToRetailerContract.submitTransaction(
      "deleteTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.distributorWallet,
      req.body.retailerWallet,
      req.body.productId,
      req.body.timestamp
    );
    console.log(`Transferencia eliminada`);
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