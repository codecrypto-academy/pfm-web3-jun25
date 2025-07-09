## Claves de registro de datos y operaciones: 

#### Admin: `admin:${wallet}`

- Podemos consultar un Admin por su `wallet`

#### Producer: `producer:${wallet}` 

- Podemos consultar un Producer por su `wallet`

#### Factory: `factory:${wallet}`

- Podemos consultar un Factory por su `wallet`

#### TransferToFactory: `trFactory:${producerWallet}:${factoryWallet}:${timestamp}`

- Podemos consultar las transferencias de un Producer independientemente de la Factory `trFactory:${producerWallet}:~`
- Podemos consultar las transferencias de un Factory independientemente de los Producers que las hayan hecho:  `trFactory:~:${factoryWallet}:~`
- Podemos consultar las transferencias en un determinado día<br/>
Hay que dar con la forma de que al consultar la fecha la cadena coincida en año, mes y día, no completamente ya que si no sería imposible conocer e introducir hasta el minuto y segundo exactos:  `trFactory:~:~:${timestamp_solo_fecha}~`

#### Product: `product:${factoryWallet}:${producerWallet}` 


#### Distributor


#### Retail



### Comprobación de la API Auth con curl: 

```bash
curl -v -X POST \
  http://localhost:5551/supply-chain/auth/test-auth \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/ca/ca.org1.example.com-cert.pem | tr -d '\n')"
```


```bash
curl -X POST http://localhost:5551/supply-chain/admin/get-all-admins \
  -H "Content-Type: application/json" \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/ca/ca.org1.example.com-cert.pem | tr -d '\n')" \
  -d '{
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "message": "This is a mock signature for API testing",
    "signature": "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
  }'
```

```bash
curl -v -X POST http://localhost:5551/supply-chain/admin/get-all-admins \
  -H "Content-Type: application/json" \
  -H "x-client-certificate: $(cat ./fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem | tr -d '\n')" \
  -d '{
    "signer": "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
    "message": "This is a mock signature for API testing",
    "signature": "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
  }'

```

Código para ejecutar la creación del chaincode id sin levantar contenedores: 

```bash
./network.sh deployCCAAS -ccn basic -ccp ../asset-transfer-basic/chaincode-javascript/ -ccl javascript
```


