import express from 'express';
import { getContract } from "../services/hlf";
const router = express.Router();

// Create mock producers
router.post('/create-producers', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    
    const agricultores = [
      {
        wallet: "0x1234567890",
        nombre: "Agricultor 1",
        direccion: "La direccion del agricultor 1",
        telefono: "123 123 123",
        email: "agricultor1@gmail.com",
        certificaciones: { 
          cert1: "Certificacion 1 1", 
          cert2: "Certificacion 1 2"
        }
      },
      {
        wallet: "0x23234567890",
        nombre: "Agricultor 2",
        direccion: "La direccion del agricultor 2",
        telefono: "321 321 321",
        email: "agricultor2@gmail.com",
        certificaciones: { 
          cert1: "Certificacion 2 1", 
          cert2: "Certificacion 2 2"
        }
      },
      {
        wallet: "0x3434567890",
        nombre: "Agricultor 3",
        direccion: "La direccion del agricultor 3",
        telefono: "123 123 123",
        email: "agricultor3@gmail.com",
        certificaciones: { 
          cert1: "Certificacion 3 1", 
          cert2: "Certificacion 3 2"
        }
      },
      {
        wallet: "0x454567890",
        nombre: "Agricultor 4",
        direccion: "La direccion del agricultor 4",
        telefono: "123 123 123",
        email: "agricultor4@gmail.com",
        certificaciones: { 
          cert1: "Certificacion 4 1", 
          cert2: "Certificacion 4 2"
        }
      }
    ]
  
    for (const agricultor of agricultores) {
      console.log('Creating producer', agricultor.wallet);
  
      const result = await ProducerContract.submitTransaction("createProducer", agricultor.wallet, agricultor.nombre, agricultor.direccion, agricultor.telefono, agricultor.email, JSON.stringify(agricultor.certificaciones));
      res.send(Buffer.from(result).toString('utf-8'));
      
      console.log(Buffer.from(result).toString('utf-8'));    
    }
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Get producer
router.get('/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getProducer", req.params.idProducer);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Delete producer
router.delete('/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("deleteProducer", req.params.idProducer);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

export default router;