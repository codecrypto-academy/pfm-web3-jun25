# PFM Web 3.0 - Hyperledger Fabric / Jul25

## Installation 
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

We will find two main values in the last output lines of the before command and we have to use these values to setup two session variables, like on this example:

```
export CHAINCODE_SERVER_ADDRESS=0.0.0.0:9999 && \
export CHAINCODE_ID=basicts_1.0:07ec5d0a10a98a321d5daf3f658c7019fe3dca5f4601d1105f3b75f120c481bd
```

Deploying the `chaincode`, locate inside the correct forlder: `./chaincode` and use: 

```
npm start
```



