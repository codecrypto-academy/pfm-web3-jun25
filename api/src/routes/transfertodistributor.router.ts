import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de transferencias a distribuidores
router.post('/init-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de transferencias a distribuidores inicializado');
    res.json({
      success: true,
      message: 'Ledger de transferencias a distribuidores inicializado',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de transferencias a distribuidores',
      error: errorMsg
    });
  }
});

// Crear nueva transferencia a distribuidor
router.post('/create-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "createTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
      req.body.productId,
      req.body.quantity.toString(),
      req.body.unit
    );
    console.log(`Transferencia de ${req.body.factoryWallet} a ${req.body.distributorWallet} creada`);
    res.json({
      success: true,
      message: `Transferencia de ${req.body.factoryWallet} a ${req.body.distributorWallet} creada`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear la transferencia a distribuidor',
      error: errorMsg
    });
  }
});

// Obtener transferencia específica
router.post('/get-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "getTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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
router.post('/get-all-transfers-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "getAllTransfers",
      req.body.signer,
      req.body.message,
      req.body.signature
    );
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todas las transferencias a distribuidores obtenidas',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener las transferencias a distribuidores',
      error: errorMsg
    });
  }
});

// Obtener transferencias por fábrica
router.post('/get-transfers-by-factory-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "getTransfersByFactory",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet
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

// Obtener transferencias por distribuidor
router.post('/get-transfers-by-distributor-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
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

// Actualizar transferencia
router.put('/update-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "updateTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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
router.delete('/delete-transfer-to-distributor', async (req, res) => {
  try {
    const TransferToDistributorContract = await getContract("TransferToDistributorContract");
    const result = await TransferToDistributorContract.submitTransaction(
      "deleteTransfer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.factoryWallet,
      req.body.distributorWallet,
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