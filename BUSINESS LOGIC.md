# Lógica de Negocio

## Infraestructura lógica

Los elementos que componen la infraestructura lógica son: 

### Súper Máster

Hay un wallet que es el _súper maestro_ y que se usa para inicializar el sistema. Es un wallet que tiene permiso para todo por encima de los propios Administradores.

### Admins

Los Administradores son los que pueden dar de alta a los Productores, a las Fábricas, a los Distribuidores y a los Minoristas. 
También podrán realizar todas las operaciones disponibles menos lo referente a consultar, modificar o eliminar datos que no sean de sí mismos. 

### Productores

Los Productores registrarán las entradas de Materias Primas en las Fábricas. Dichas Transferencias a Fábrica serán registradas con su respectiva cantidad, unidad y fecha y hora.

### Fábricas

Las Fábricas registrarán la Producción Obtendia a partir de las Materias Primas transferidas por los Productores. Además podrán transferir parte de dicha Producción Obtenida a los Distribuidores.

### Distribuidores

Recibirán transferencias de Producción Obtenida por parte de las Fábricas y podrán realizar transferencias a los Minoristas en base da lo que posean tras recibirlo de dichas Fábricas.

### Minoristas

Recibirán transferencias de Producción Obtenida por parte de los Distribuidores y serán los que vendan al Cliente Final con lo que podrán registrar las ventas.