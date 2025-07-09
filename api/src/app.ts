import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import pingRouter from './routes/ping.router';
import producerRouter from './routes/producer.router';
import adminRouter from './routes/admin.router';
import factoryRouter from './routes/factory.router';
import transferToFactoryRouter from './routes/transfertofactory.router';
import productRouter from './routes/product.router';
import transferToDistributorRouter from './routes/transfertodistributor.router';
import distributorRouter from './routes/distributor.router';
import retailerRouter from './routes/retailer.router';
import transferToRetailerRouter from './routes/transfertoretailer.router';
import { signMessage } from './services/signing.service';
import { authMiddleware } from './middleware/auth.middleware';
import authRouter from './routes/auth.router';

const PORT = process.env.PORT || 5551;

const app = express();

app.use(cors());
app.use(bodyParser.json());

const init = async () => {
  // const pingContract = await getContract("PingContract");
  // console.log(pingContract.getContractName());
  // const result = await pingContract.submitTransaction("ping");
  // console.log(Buffer.from(result).toString('utf-8'));

  const message = "This is a mock signature for API testing";
  const signature = await signMessage(message, "0x2345678901abcdef2345678901abcdef2345678901abcdef2345678901abcdef");
  console.log(signature);
}

// Rutas públicas (sin autenticación)
app.use('', pingRouter);
app.use('/supply-chain/auth', authRouter);

// Rutas protegidas con autenticación por certificados
app.use('/supply-chain/admin', adminRouter);
app.use('/supply-chain/producer', producerRouter);
app.use('/supply-chain/factory', factoryRouter);
app.use('/supply-chain/transfer-to-factory', transferToFactoryRouter);
app.use('/supply-chain/product', productRouter);
app.use('/supply-chain/transfer-to-distributor', transferToDistributorRouter);
app.use('/supply-chain/distributor', distributorRouter);
app.use('/supply-chain/retailer', retailerRouter);
app.use('/supply-chain/transfer-to-retailer', transferToRetailerRouter);

app.get('/', (req, res) => {
    res.send('PFM Web 3.0 - Hyperledger Fabric');
});

app.listen(PORT, () => {
  // console.log(getData());
  // init();
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;