import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { ethers } from 'ethers';
import { getData, getContract } from './services/hlf';

const PORT = process.env.PORT || 5551;

const app = express();

app.use(cors());
app.use(bodyParser.json());

const init = async () => {
  const pingContract = await getContract("PingContract");
  // console.log(pingContract.getContractName());
  const result = await pingContract.submitTransaction("ping");
  console.log(Buffer.from(result).toString('utf-8'));
}

// Ping the contract
app.post('/ping', async (req, res) => {
  try {
    const pingContract = await getContract("PingContract");
    const result = await pingContract.submitTransaction("ping");
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Ping the contract with a name
app.post('/ping/:name', async (req, res) => {
  try {
    const pingContract = await getContract("PingContract");
    const result = await pingContract.submitTransaction("pingHola", req.params.name);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Init the supply chain
app.get('/supply-chain', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("InitLedger");
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Create mock producers
app.post('/supply-chain/create-producers', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    
    const agricultores = [
      {
        id: "1",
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
        id: "2",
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
        id: "3",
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
        id: "4",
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
      console.log('Creating producer', agricultor.id);
  
      const result = await ProducerContract.submitTransaction("createProducer", agricultor.id, agricultor.nombre, agricultor.direccion, agricultor.telefono, agricultor.email, JSON.stringify(agricultor.certificaciones));
      res.send(Buffer.from(result).toString('utf-8'));
      
      console.log(Buffer.from(result).toString('utf-8'));    
    }
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Get producer
app.get('/supply-chain/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("getProducer", req.params.idProducer);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

// Delete producer
app.delete('/supply-chain/producer/:idProducer', async (req, res) => {
  try {
    const ProducerContract = await getContract("ProducerContract");
    const result = await ProducerContract.submitTransaction("deleteProducer", req.params.idProducer);
    res.send(Buffer.from(result).toString('utf-8'));
  } catch (error: any) {
    res.status(500).send(error.message);
  }
});

app.get('/', (req, res) => {
    res.send('PFM Web 3.0 - Hyperledger Fabric');
});

app.listen(PORT, () => {
  // console.log(getData());
  // init();
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;