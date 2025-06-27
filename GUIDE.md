# PFM Web 3.0 - Hyperledger Fabric

## 1. Start the network

Use the script `start-pfm.sh` to start the network and deploy the CCAAS:

```bash
. .\start-pfm.sh
```

This script will perform the following tasks:

- Clear previous CCAAS and HLF network containers
- Start a new HLF `test-network` for CCAAS deployment
- Check if exists and if not register the tunnel `127.0.0.1 host.docker.internal`  inside `/etc/hosts`
- Deploy the CCAAS located in `../asset-transfer-basic/chaincode-typescript` and pointing to `host.docker.internal:9998`
- Find inside the Docker logs and export the ENV variables `CHAINCODE_ID` and `CHAINCODE_SERVER_ADDRESS`
- Clean up the CCAAS containers because they are not needed after we setup the CCAAS pointing outside Docker to our Typescript project


> **CAUTION**: Don't forget to use the source (`.` or `source`) to make the ENV variables persistent out of the script file execution, if you don't use it then remember set up manually this two variables before launching the chaincode service

## 2. Starting the chaincode service

Once you have started the HLF network and deployed the chaincode as a sevice setting up it to work with the `host.docker.internal:9998` you only have to start the chaincode project: 

```bash 
cd chaincode
npm start
```

> **IMPORTANT**: This structure it`s recommended for development but not for production. So when you finish to develop you have to deploy the chaincode inside a container with the rest of the network

## 3. Starting the API

Now you have the network and the chaincode service running so let's start the API to use this chaincode service functions (smart contracts), the API does not use ENV variables so you can start it in a new bash or wherever you want: 

```bash
cd api
npm start
```

### 3.1 About the API

### 3.2 Good to know

There is a _super master_ wallet, that belongs to me. This wallet address is: `0x23997E1562faB0815C9Bb15f06D48fD7079273D0` and it's used to init each ledger and add some mock data.

### 3.x API Mock data

When we use the `InitLedger` function of each contract inside the chaincode some mock data is generated. 

This is the data: 

#### Mock Admins: 

```json
[
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "wallet": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Administrador 1",
    "email": "admin1@example.com",
    "creationDate": "2025-06-26T15:43:12.000Z",
    "updatedAt": "2025-06-26T15:43:12.000Z"
  },
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "wallet": "0x23997E1562faB0815C9Bb15f06D48fD7079273D1",
    "name": "Administrador 2",
    "email": "admin2@example.com",
    "creationDate": "2025-06-26T15:43:12.000Z",
    "updatedAt": "2025-06-26T15:43:12.000Z"
  },
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "wallet": "0x23997E1562faB0815C9Bb15f06D48fD7079273D2",
    "name": "Administrador 3",
    "email": "admin3@example.com",
    "creationDate": "2025-06-26T15:43:12.000Z",
    "updatedAt": "2025-06-26T15:43:12.000Z"
  }
]
```

#### Mock Producers: 

```json
[
  {
    "wallet": "0x1234567890123456789012345678901234567890",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Productor 1",
    "address": "Dirección 1",
    "phone": "1234567890",
    "email": "productor1@example.com",
    "certifications": "{\"Nombre Certificación 1\":\"Valor Certificación 1\",\"Nombre Certificación 2\":\"Valor Certificación 2\",\"Nombre Certificación 3\":\"Valor Certificación 3\"}",
    "creationDate": "2025-06-26T15:47:12.000Z",
    "updatedAt": "2025-06-26T15:47:12.000Z"
  },
  {
    "wallet": "0x2345678901234567890123456789012345678901",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Productor 2",
    "address": "Dirección 2",
    "phone": "1234567890",
    "email": "productor2@example.com",
    "certifications": "{\"Nombre Certificación 1\":\"Valor Certificación 1\",\"Nombre Certificación 2\":\"Valor Certificación 2\",\"Nombre Certificación 3\":\"Valor Certificación 3\"}",
    "creationDate": "2025-06-26T15:47:12.000Z",
    "updatedAt": "2025-06-26T15:47:12.000Z"
  },
  {
    "wallet": "0x3456789012345678901234567890123456789012",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Productor 3",
    "address": "Dirección 3",
    "phone": "1234567890",
    "email": "productor3@example.com",
    "certifications": "{\"Nombre Certificación 1\":\"Valor Certificación 1\",\"Nombre Certificación 2\":\"Valor Certificación 2\",\"Nombre Certificación 3\":\"Valor Certificación 3\"}",
    "creationDate": "2025-06-26T15:47:12.000Z",
    "updatedAt": "2025-06-26T15:47:12.000Z"
  }
]
```

#### Mock Factories: 

```json 
[
  {
    "wallet": "0x4567890123456789012345678901234567890123",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Fábrica 1",
    "address": "Dirección Fábrica 1",
    "phone": "1234567890",
    "email": "fabrica1@example.com",
    "creationDate": "2025-06-26T15:49:21.000Z",
    "updatedAt": "2025-06-26T15:49:21.000Z"
  },
  {
    "wallet": "0x5678901234567890123456789012345678901234",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Fábrica 2",
    "address": "Dirección Fábrica 2",
    "phone": "1234567890",
    "email": "fabrica2@example.com",
    "creationDate": "2025-06-26T15:49:21.000Z",
    "updatedAt": "2025-06-26T15:49:21.000Z"
  },
  {
    "wallet": "0x6789012345678901234567890123456789012345",
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "name": "Fábrica 3",
    "address": "Dirección Fábrica 3",
    "phone": "1234567890",
    "email": "fabrica3@example.com",
    "creationDate": "2025-06-26T15:49:21.000Z",
    "updatedAt": "2025-06-26T15:49:21.000Z"
  }
]
```

#### Mock Factory Transfers: 

```json 
[
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "producerWallet": "0x1234567890123456789012345678901234567890",
    "factoryWallet": "0x4567890123456789012345678901234567890123",
    "quantity": 100,
    "unit": "kg",
    "creationDate": "2025-06-26T15:50:19.000Z",
    "updatedAt": "2025-06-26T15:50:19.000Z"
  },
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "producerWallet": "0x2345678901234567890123456789012345678901",
    "factoryWallet": "0x5678901234567890123456789012345678901234",
    "quantity": 150,
    "unit": "kg",
    "creationDate": "2025-06-26T15:50:19.000Z",
    "updatedAt": "2025-06-26T15:50:19.000Z"
  },
  {
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "producerWallet": "0x3456789012345678901234567890123456789012",
    "factoryWallet": "0x6789012345678901234567890123456789012345",
    "quantity": 200,
    "unit": "kg",
    "creationDate": "2025-06-26T15:50:19.000Z",
    "updatedAt": "2025-06-26T15:50:19.000Z"
  }
]
```

## 4. Starting the web application


