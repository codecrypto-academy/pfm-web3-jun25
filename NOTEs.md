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

- Podemos consultar los


#### Distributor


#### Retail



