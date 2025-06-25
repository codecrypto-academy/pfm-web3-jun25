#!/bin/bash

echo "Script started"

# Start the network
echo "  Cleaning up the system"
./clear-cc-containers.sh
cd ./fabric-samples/test-network
./network.sh down &> /dev/null
echo "  Waiting for the network to be down"
sleep 3

echo "  Starting the network"
./network.sh up createChannel -ca -c mychannel &> /dev/null
echo "  Waiting for the network to be up"
sleep 3

# Setting up the tunnel host variable
echo "  Checking and setting up the tunnel host variable"
# Comprobar si la entrada ya existe en /etc/hosts
if ! grep -q "127.0.0.1 host.docker.internal" /etc/hosts; then
  echo "127.0.0.1 host.docker.internal" | sudo tee -a /etc/hosts
  echo "  '127.0.0.1 host.docker.internal' added to /etc/hosts"
else
  echo "  '127.0.0.1 host.docker.internal' already exists in /etc/hosts, skipping addition."
fi
echo "  Waiting for the tunnel host variable to be set"
sleep 1

# Deploy the chaincode
echo "  Deploying the chaincode"
./network.sh deployCCAAS \
   -ccn basicts \
   -ccp ../asset-transfer-basic/chaincode-typescript \
   -ccl typescript &> /dev/null
echo "  Waiting for the chaincode to be deployed"
sleep 3
cd ../..

# Extracting the CHAINCODE_ID
export CHAINCODE_ID=$(docker logs peer0.org1.example.com 2>&1 | grep "Successfully installed chaincode with package ID" | awk -F"'" '{print $2}')
export CHAINCODE_SERVER_ADDRESS="host.docker.internal:9998"

echo "  --------------------------------"
echo "  CHAINCODE_ID: $CHAINCODE_ID"
echo "  CHAINCODE_SERVER_ADDRESS: $CHAINCODE_SERVER_ADDRESS"
echo "  Ready to use with the chaincode service"
echo "  --------------------------------"
echo "  Remember to set the CHAINCODE_ID and CHAINCODE_SERVER_ADDRESS manually if you use other bash session in order to run the chaincode service"
echo "  --------------------------------"
sleep 1

echo "  Cleaning up the chaincode containers"
./clear-cc-containers.sh
echo "  Waiting for the chaincode containers to be cleaned up"
sleep 1

echo "Script completed"