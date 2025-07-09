# PFM Web 3.0 - Hyperledger Fabric / Jul25

## Hyperledger Installation 
Downloading HLF Samples using the `install-fabric` bash tool:

```
curl -sSLO https://raw.githubusercontent.com/hyperledger/fabric/main/scripts/install-fabric.sh && chmod +x install-fabric.sh
```

## Running

How to start the network: 

```bash
. ./start-hlf.sh
cd chaincode 
npm start
```

Using other console: 

```bash
cd api
npm start           # to start the API with CA Auth
npm run start:na    # to start the API without CA Auth
```

Then read the [SECURITY_GUIDE.md](./SECURITY_GUIDE.md)

## Finishing and cleaning

```bash
./stop-hlf.sh
```
