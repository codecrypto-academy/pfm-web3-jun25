import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Init producer ledger
router.post('/init-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("InitLedger", req.body.signer, req.body.message, req.body.signature);
    console.log('Producer ledger initialized');
    res.json({
      success: true,
      message: 'Producer ledger initialized',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al inicializar el ledger de productores',
      error: errorMsg
    });
  }
});

// Create producer
router.post('/create-producer', async (req, res) => {
  // Falta la firma con ethers y pasarla como parametro
  // 
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("createProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email, req.body.certifications ? req.body.certifications : "");
    console.log(`Producer ${req.body.wallet} created`);
    res.json({
      success: true,
      message: `Producer ${req.body.wallet} created`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al crear el productor',
      error: errorMsg
    });
  }
});

// Get producer by wallet
router.post('/get-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Productor encontrado',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener el productor',
      error: errorMsg
    });
  }
});

// Get all producers
router.post('/get-all-producers', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getAllProducers", req.body.signer, req.body.message, req.body.signature);
    const data = Buffer.from(result).toString('utf-8');
    console.log(data);
    res.json({
      success: true,
      message: 'Todos los productores obtenidos',
      data
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al obtener los productores',
      error: errorMsg
    });
  }
});

// Update producer
router.put('/update-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("updateProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet, req.body.name, req.body.address, req.body.phone, req.body.email, req.body.certifications ? req.body.certifications : "");
    console.log(`Producer ${req.body.wallet} updated`);
    res.json({
      success: true,
      message: `Producer ${req.body.wallet} updated`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al actualizar el productor',
      error: errorMsg
    });
  }
});

// Delete producer
router.delete('/delete-producer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("deleteProducer", req.body.signer, req.body.message, req.body.signature, req.body.wallet);
    console.log(`Producer ${req.body.wallet} deleted`);
    res.json({
      success: true,
      message: `Producer ${req.body.wallet} deleted`,
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    const errorMsg = error.details ? error.details[0].message : error.message;
    console.log(errorMsg);
    res.status(500).json({
      success: false,
      message: 'Error al eliminar el productor',
      error: errorMsg
    });
  }
});

export default router;