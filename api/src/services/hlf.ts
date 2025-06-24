import * as grpc from '@grpc/grpc-js';
import { signers, connect } from '@hyperledger/fabric-gateway';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';

const ROOT = path.resolve(path.dirname("."), '../fabric-samples/test-network');
const BASE = path.join(ROOT, "/organizations/peerOrganizations/org1.example.com");
const CERT_USER = fs.readFileSync(path.join(BASE, "/users/User1@org1.example.com/msp/signcerts/cert.pem")).toString();
const keyDir = `${BASE}/users/User1@org1.example.com/msp/keystore`;
const keyFiles = fs.readdirSync(keyDir);
const keyFilePath = path.join(keyDir, keyFiles[0]);
const KEY_USER = fs.readFileSync(keyFilePath).toString()
const CHANNEL = "mychannel";
const CHAINCODE = "basicts";
const MSP_ID = "Org1MSP";
const peerEndpoint = "localhost:7051";
const peerHostAlias = "peer0.org1.example.com";
const tlsCertPath = fs.readFileSync(path.join(BASE, "/peers/peer0.org1.example.com/tls/ca.crt")).toString();

export const getData = () => {
  const data = {
    ROOT,
    BASE,
    CERT_USER,
    KEY_USER,
    CHANNEL,
    CHAINCODE,
    MSP_ID,
    peerEndpoint,
    peerHostAlias,
    tlsCertPath,
  }

  return data;
}

async function newGRPcConnection() {
  const credentials = grpc.credentials.createSsl(Buffer.from(tlsCertPath));
  return new grpc.Client(peerEndpoint, credentials, {
    'grpc.ssl_target_name_override': peerHostAlias,
  });
}

export const getContract = async (contractName: string) => {
  let client: null | grpc.Client = null;

  try {
    client = await newGRPcConnection();
    console.log("Connected to Fabric");
  } catch (error) {
    console.log("Error connecting to Fabric", error);
    throw error;
  }

  const identity = {
    mspId: MSP_ID,
    credentials: Buffer.from(CERT_USER),
  };

  const privateKey = crypto.createPrivateKey(KEY_USER);
  const signer = signers.newPrivateKeySigner(privateKey);

  try {
    const gateway = connect({ 
      client,
      identity,
      signer
    });

    const network = gateway.getNetwork(CHANNEL);
    const contract = network.getContract(CHAINCODE, contractName);

    gateway.close();
    client.close();
    console.log("Disconnected from Fabric");

    return contract;
  } catch (error) {
    console.log("Error connecting to Fabric", error);
    throw error;
  }
}