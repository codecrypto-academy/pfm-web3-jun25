import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init admin ledger
router.post('/init-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Admin ledger initialized');
    res.json({
      success: true,
      message: 'Admin ledger initialized',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de administradores',
      error: errorMsg
    });
  }
});

// Create admin
router.post('/create-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("createAdministrator", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.email);
    console.log(`Admin ${req.body.wallet} created`);
    res.json({
      success: true,
      message: `Admin ${req.body.wallet} created`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear el administrador',
      error: errorMsg
    });
  }
});

// Get admin by wallet
router.post('/get-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAdministrator", req.body.wallet, req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Administrador encontrado',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el administrador',
      error: errorMsg
    });
  }
});

// Get all admins
router.post('/get-all-admins', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("getAllAdministrators", req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todos los administradores obtenidos',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los administradores',
      error: errorMsg
    });
  }
});

// Update admin by wallet
router.put('/update-admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("updateAdministrator", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.email);
    console.log(`Admin ${req.body.wallet} updated`);
    res.json({
      success: true,
      message: `Admin ${req.body.wallet} updated`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el administrador',
      error: errorMsg
    });
  }
});

// Delete admin
router.delete('/admin', async (req, res) => {
  try {
    const AdminContract = await getContract("AdminContract");
    const result = await AdminContract.submitTransaction("deleteAdministrator", req.body.wallet, req.body.signer, req.body.message, req.body.signature);
    console.log(`Admin ${req.body.wallet} deleted`);
    res.json({
      success: true,
      message: `Admin ${req.body.wallet} deleted`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el administrador',
      error: errorMsg
    });
  }
});

export default router;