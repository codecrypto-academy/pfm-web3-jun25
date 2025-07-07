import { Context, Contract, Info, Transaction } from 'fabric-contract-api';
import { ClientIdentity } from 'fabric-shim';
import { Product } from './models/models';
import { signedByAdmin } from './services/signing.service';

@Info({ title: 'ProductContract', description: 'Contrato inteligente para la gestión de los productos' })
export class ProductContract extends Contract {

  constructor() {
    super('ProductContract');
  }

  // Formatear el key para el producto
  private getProductKey(productId: string): string {
    return `product:${productId}`;
  }

  /**
   * Inicializa el ledger. Se ejecuta una sola vez cuando se despliega el chaincode.
   */
  @Transaction()
  public async InitLedger(ctx: Context, signer: string, message: string, signature: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const timestamp = ctx.stub.getTxTimestamp().seconds.toNumber();
    const products: Product[] = [
      {
        signer: signer,
        factoryWallet: "0x4567890123456789012345678901234567890123",
        producerWallet: "0x1234567890123456789012345678901234567890",
        productId: "PROD-001",
        name: "Producto 1",
        description: "Descripción del producto 1",
        quantity: 50,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        factoryWallet: "0x5678901234567890123456789012345678901234",
        producerWallet: "0x2345678901234567890123456789012345678901",
        productId: "PROD-002",
        name: "Producto 2",
        description: "Descripción del producto 2",
        quantity: 75,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      },
      {
        signer: signer,
        factoryWallet: "0x6789012345678901234567890123456789012345",
        producerWallet: "0x3456789012345678901234567890123456789012",
        productId: "PROD-003",
        name: "Producto 3",
        description: "Descripción del producto 3",
        quantity: 100,
        unit: "kg",
        creationDate: new Date(timestamp * 1000).toISOString(),
        updatedAt: new Date(timestamp * 1000).toISOString(),
      }
    ]

    for (const product of products) {
      await ctx.stub.putState(this.getProductKey(product.productId), Buffer.from(JSON.stringify(product)));
    }

    console.log('El ledger de productos ha sido inicializado.');
  }

  // --- Funciones para el Producto ---

  /**
   * Registra un nuevo producto en el sistema.
   * Solo puede ser invocada por un Administrador o la Fábrica.
   * @param ctx El contexto de la transacción.
   * @param signer La wallet del administrador o fábrica.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param factoryWallet La wallet de la fábrica.
   * @param producerWallet La wallet del productor.
   * @param productId El ID del producto.
   * @param name El nombre del producto.
   * @param description La descripción del producto.
   * @param quantity La cantidad del producto.
   * @param unit La unidad de medida.
   */
  @Transaction()
  public async createProduct(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    factoryWallet: string,
    producerWallet: string,
    productId: string,
    name: string,
    description: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === factoryWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const productJSON = await ctx.stub.getState(this.getProductKey(productId));
    if (productJSON.length > 0) {
      throw new Error(`El producto con ID '${productId}' ya existe.`);
    }

    const newProduct: Product = {
      signer: signer,
      factoryWallet: factoryWallet,
      producerWallet: producerWallet,
      productId: productId,
      name: name,
      description: description,
      quantity: parseFloat(quantity),
      unit: unit,
      creationDate: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
      updatedAt: new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString(),
    };

    await ctx.stub.putState(this.getProductKey(productId), Buffer.from(JSON.stringify(newProduct)));
    console.log(`Producto '${productId}' registrado por '${signer}'.`);
  }

  /**
   * Consulta un producto específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o fábrica.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param productId El ID del producto a consultar.
   */
  @Transaction()
  public async getProduct(ctx: Context, signer: string, message: string, signature: string, productId: string): Promise<string> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    try {
      const productAsBytes = await ctx.stub.getState(this.getProductKey(productId));
      if (!productAsBytes || productAsBytes.length === 0) {
        throw new Error(`El producto con ID '${productId}' no existe.`);
      }
      return productAsBytes.toString();
    } catch (error) {
      throw new Error(`Error al consultar el producto con ID '${productId}': ${error}`);
    }
  }

  /**
   * Obtiene todos los productos registrados.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @returns Un array de productos.
   */
  @Transaction()
  public async getAllProducts(ctx: Context, signer: string, message: string, signature: string): Promise<Product[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'product:';
    const endKey = 'product:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Product[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const productString = Buffer.from(result.value.value.toString()).toString('utf8');
      let product: Product;
      try {
        product = JSON.parse(productString);
        allResults.push(product);
      } catch (error) {
        console.log(`Error parsing product: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Obtiene todos los productos de una fábrica específica.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o fábrica.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param factoryWallet La wallet de la fábrica.
   * @returns Un array de productos de la fábrica.
   */
  @Transaction()
  public async getProductsByFactory(ctx: Context, signer: string, message: string, signature: string, factoryWallet: string): Promise<Product[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === factoryWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'product:';
    const endKey = 'product:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Product[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const productString = Buffer.from(result.value.value.toString()).toString('utf8');
      let product: Product;
      try {
        product = JSON.parse(productString);
        if (product.factoryWallet.toLowerCase() === factoryWallet.toLowerCase()) {
          allResults.push(product);
        }
      } catch (error) {
        console.log(`Error parsing product: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Obtiene todos los productos de un productor específico.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o productor.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param producerWallet La wallet del productor.
   * @returns Un array de productos del productor.
   */
  @Transaction()
  public async getProductsByProducer(ctx: Context, signer: string, message: string, signature: string, producerWallet: string): Promise<Product[]> {
    if (!(await signedByAdmin(ctx, signer, message, signature)) && !(signer.toLowerCase() === producerWallet.toLowerCase())) {
      throw new Error('Operación no autorizada');
    }

    const startKey = 'product:';
    const endKey = 'product:~';

    const resultsIterator = await ctx.stub.getStateByRange(startKey, endKey);
    const allResults: Product[] = [];
    let result = await resultsIterator.next();
    while (!result.done) {
      const productString = Buffer.from(result.value.value.toString()).toString('utf8');
      let product: Product;
      try {
        product = JSON.parse(productString);
        if (product.producerWallet.toLowerCase() === producerWallet.toLowerCase()) {
          allResults.push(product);
        }
      } catch (error) {
        console.log(`Error parsing product: ${error}`);
      }
      result = await resultsIterator.next();
    }

    await resultsIterator.close();
    return allResults;
  }

  /**
   * Actualiza la información de un producto existente.
   * Solo puede ser invocada por un Administrador o la Fábrica original.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador o fábrica.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param productId El ID del producto a actualizar.
   * @param name El nuevo nombre del producto.
   * @param description La nueva descripción del producto.
   * @param quantity La nueva cantidad del producto.
   * @param unit La nueva unidad de medida.
   */
  @Transaction()
  public async updateProduct(
    ctx: Context,
    signer: string,
    message: string,
    signature: string,
    productId: string,
    name: string,
    description: string,
    quantity: string,
    unit: string,
  ): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const productAsBytes = await ctx.stub.getState(this.getProductKey(productId));
    if (!productAsBytes || productAsBytes.length === 0) {
      throw new Error(`El producto con ID '${productId}' no existe.`);
    }

    const product: Product = JSON.parse(productAsBytes.toString());

    product.name = name;
    product.description = description;
    product.quantity = parseFloat(quantity);
    product.unit = unit;
    product.updatedAt = new Date(ctx.stub.getTxTimestamp().seconds.toNumber() * 1000).toISOString();

    await ctx.stub.putState(this.getProductKey(productId), Buffer.from(JSON.stringify(product)));
    console.log(`Producto '${productId}' actualizado por '${signer}'.`);
  }

  /**
   * Elimina un producto existente.
   * Solo puede ser invocada por un Administrador.
   * @param ctx El contexto de la transacción.
   * @param signer El signer del administrador.
   * @param message El mensaje de la transacción.
   * @param signature La firma de la transacción.
   * @param productId El ID del producto a eliminar.
   */
  @Transaction()
  public async deleteProduct(ctx: Context, signer: string, message: string, signature: string, productId: string): Promise<void> {
    if (!(await signedByAdmin(ctx, signer, message, signature))) {
      throw new Error('Operación no autorizada');
    }

    const productAsBytes = await ctx.stub.getState(this.getProductKey(productId));
    if (!productAsBytes || productAsBytes.length === 0) {
      throw new Error(`El producto con ID '${productId}' no existe.`);
    }

    await ctx.stub.deleteState(this.getProductKey(productId));
    console.log(`Producto '${productId}' eliminado por '${signer}'.`);
  }

} 