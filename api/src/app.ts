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
import { authMiddleware } from './middleware/auth.middleware';
import authRouter from './routes/auth.router';

const PORT = process.env.PORT || 5551;

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Rutas públicas (sin autenticación)
app.use('/supply-chain/auth', authRouter);

// Rutas protegidas con autenticación por certificados
app.use('/supply-chain/admin', authMiddleware.authenticate, authMiddleware.requireAdmin, adminRouter);
app.use('/supply-chain/producer', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'producer']), producerRouter);
app.use('/supply-chain/factory', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'factory']), factoryRouter);
app.use('/supply-chain/transfer-to-factory', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'producer']), transferToFactoryRouter);
app.use('/supply-chain/product', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'producer', 'factory', 'distributor', 'retailer']), productRouter);
app.use('/supply-chain/transfer-to-distributor', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'factory']), transferToDistributorRouter);
app.use('/supply-chain/distributor', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'distributor']), distributorRouter);
app.use('/supply-chain/retailer', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'retailer']), retailerRouter);
app.use('/supply-chain/transfer-to-retailer', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'distributor']), transferToRetailerRouter);

app.get('/', (req, res) => {
    res.send('PFM Web 3.0 - Hyperledger Fabric');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;