import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import producerRouter from './routes/producer.router';
import adminRouter from './routes/admin.router';
import factoryRouter from './routes/factory.router';
import transferToFactoryRouter from './routes/transfertofactory.router';
import productRouter from './routes/product.router';
import transferToDistributorRouter from './routes/transfertodistributor.router';
import distributorRouter from './routes/distributor.router';
import retailerRouter from './routes/retailer.router';
import transferToRetailerRouter from './routes/transfertoretailer.router';

const PORT = process.env.PORT || 5551;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Rutas públicas (sin autenticación)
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
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;