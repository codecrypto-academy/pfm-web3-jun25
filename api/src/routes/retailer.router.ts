import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Inicializar ledger de minoristas
router.post('/init-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Ledger de minoristas inicializado');
    res.json({
      success: true,
      message: 'Ledger de minoristas inicializado',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de minoristas',
      error: errorMsg
    });
  }
});

// Crear nuevo minorista
router.post('/create-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "createRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Minorista ${req.body.wallet} creado`);
    res.json({
      success: true,
      message: `Minorista ${req.body.wallet} creado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear el minorista',
      error: errorMsg
    });
  }
});

// Obtener minorista por wallet
router.post('/get-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "getRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet
    );
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Minorista encontrado',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el minorista',
      error: errorMsg
    });
  }
});

// Obtener todos los minoristas
router.post('/get-all-retailers', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "getAllRetailers",
      req.body.signer,
      req.body.message,
      req.body.signature
    );
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todos los minoristas obtenidos',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los minoristas',
      error: errorMsg
    });
  }
});

// Actualizar minorista
router.put('/update-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "updateRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet,
      req.body.name,
      req.body.address,
      req.body.phone,
      req.body.email
    );
    console.log(`Minorista ${req.body.wallet} actualizado`);
    res.json({
      success: true,
      message: `Minorista ${req.body.wallet} actualizado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el minorista',
      error: errorMsg
    });
  }
});

// Eliminar minorista
router.delete('/delete-retailer', async (req, res) => {
  try {
    const RetailerContract = await getContract("RetailerContract");
    const result = await RetailerContract.submitTransaction(
      "deleteRetailer",
      req.body.signer,
      req.body.message,
      req.body.signature,
      req.body.wallet
    );
    console.log(`Minorista ${req.body.wallet} eliminado`);
    res.json({
      success: true,
      message: `Minorista ${req.body.wallet} eliminado`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el minorista',
      error: errorMsg
    });
  }
});

export default router; 