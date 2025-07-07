import express from 'express';
import { getContract } from "../services/hlf.service";
const router = express.Router();

// Ping the contract
router.get('/ping', async (req, res) => {
  try {
    const pingContract = await getContract("PingContract");
    const result = await pingContract.submitTransaction("ping");
    res.json({
      success: true,
      message: 'Ping exitoso',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error en ping',
      error: error.message
    });
  }
});

// Ping the contract with a name
router.get('/ping/:name', async (req, res) => {
  try {
    const pingContract = await getContract("PingContract");
    const result = await pingContract.submitTransaction("pingHola", req.params.name);
    res.json({
      success: true,
      message: 'Ping con nombre exitoso',
      data: Buffer.from(result).toString('utf-8')
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error en ping con nombre',
      error: error.message
    });
  }
});

export default router;