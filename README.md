# PFM Web 3.0 - Hyperledger Fabric / Jul25

## Hyperledger Installation 
Downloading HLF Samples using the `install-fabric` bash tool:

```
curl -sSLO https://raw.githubusercontent.com/hyperledger/fabric/main/scripts/install-fabric.sh && chmod +x install-fabric.sh
```

Creating and starting an empty `test-network`: 

```
cd fabric-samples/test-network
./network up
```

Stoping and destroying the `test-network`: 

```
./network down
```

Creating and starting a `test-network` with a channel and deploying a chaincode: 

```
./network.sh up createChannel -c mychannel &&  \
./network.sh deployCCAAS -ccn basicts -ccp ../asset-transfer-basic/chaincode-typescript
```

Each time you create a new `test-network` you will find two important values in the last part of the output lines, these valueas are CHAINCODE_SERVER_ADDRESS and CHAINCODE_ID. You have to use them to setup two session variables, like on this example:

```
export CHAINCODE_SERVER_ADDRESS=0.0.0.0:9999 && \
export CHAINCODE_ID=basicts_1.0:07ec5d0a10a98a321d5daf3f658c7019fe3dca5f4601d1105f3b75f120c481bd
```

## Creating and deploying a chaincode

Use `Typescript` to create and deploy a chaincode. Inside the `chaincode` folder you will find a project with the contracts. 

To deploy the `chaincode`, locate inside the correct forlder: `./chaincode` and use: 

```
npm start
```




