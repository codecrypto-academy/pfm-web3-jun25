# PFM Web 3.0 - Hyperledger Fabric / Jul25

## Hyperledger Installation 
Downloading HLF Samples using the `install-fabric` bash tool:

```
curl -sSLO https://raw.githubusercontent.com/hyperledger/fabric/main/scripts/install-fabric.sh && chmod +x install-fabric.sh
```

## Creating the Hyperledger infrastucture:

Optional: Remove and execute clear installation for `fabric-samples`: 

```bash
 rm -rf fabric-samples
 ./install-fabric.sh docker samples binary
```

1. Create the `test-network` using the script: 

```bash
 cd fabric-samples/test-network
 ./network.sh down
 ./network.sh up createChannel -ca -c mychannel
```

2. Only one time after `fabric-samples` were intalled. Edit the `deployCCAAS.sh` and add the properly `address`: 

```bash
 sudo nvim ./scripts/deployCCAAS.sh
```

```bash
cat > "$tempdir/src/connection.json" <<CONN_EOF
{
  "address": "host.docker.internal:9998",
  "dial_timeout": "10s",
  "tls_required": false
}
CONN_EOF
```

3. Deploy the `Typescript` example project as a chaincode as a service pointing to the `host.docker.internal:9998` we setup on Step 2:

```bash
 ./network.sh deployCCAAS \
   -ccn basicts \
   -ccp ../asset-transfer-basic/chaincode-typescript \
   -ccl typescript
```

4. Copy or save the `CHAINCODE_ID` for next steps. 


## Starting the chaincode service:

### Setting up the environtment: 

> Tip: You can use a new `bash`

1. One time for each `bash` session. Edit known `hosts` and add `127.0.0.1 host.docker.internal`: 

```bash
 sudo nvim /etc/hosts
```

2. One time for each HLF infrastructure launching. Setup the `ENV` variables: 

```bash
 export CHAINCODE_ID=basicts_1.0:3c14...5437
 export CHAINCODE_SERVER_ADDRESS=host.docker.internal:9998
 echo $CHAINCODE_ID
 echo $CHAINCODE_SERVER_ADDRESS
```

### Starting the chaincode service:

1. Go to the `chaincode` folder, and launch it, it will use the previous `ENV` variables: 

```bash
 npm start
```





--- 
--- 
---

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
./network.sh down && \
./network.sh up createChannel -c mychannel &&  \
./network.sh deployCCAAS -ccn basicts -ccp ../asset-transfer-basic/chaincode-typescript
```

Each time you create a new `test-network` you will find some important values in the last part of the output lines, these valueas are `CHAINCODE_ID` and `CHAINCODE_SERVER_ADDRESS` (of the `chaincode` we have just deployed). 

You have to use the `CHAINCODE_ID` to setup new `chaincodes` you want to add and if you're going to create a Typescript project with the new chaincode and run it on the same machine where you are running Docker then you have to use a CHAINCODE_SERVER_ADDRESS that connects with the `peers` running inside `Docker`. 
To do this you have to add this line to the `/etc/hosts` file:

```
127.0.0.1 host.docker.internal
```

This actions will connect 127.0.0.1 or localhost to the `Docker` internal network. 

Now we can use this environment variables to launch the new `chaincode` we have just develop with `Typescript`: 

```
export CHAINCODE_SERVER_ADDRESS=host.docker.internal:9998 && \
export CHAINCODE_ID=basicts_1.0:07ec5d0a10a98a321d5daf3f658c7019fe3dca5f4601d1105f3b75f120c481bd
```

We use the port number `9998` because when we launch the commando to start the HLF network we deployed a chaincode located on `../asset-transfer-basic/chaincode-typescriptj` using the port `9999`. So if we need to have more chaincode running on this or other machines we have to use other ports like `9997`, etc.  

## Creating and deploying a chaincode

Use `Typescript` to create and deploy a chaincode. Inside the `chaincode` folder you will find a project with the contracts. 

To deploy the `chaincode`, locate inside the correct forlder: `./chaincode` and use: 

```
npm start
```



```
./network.sh up

```