// Test básico para verificar que Jest funciona
describe('🧪 Test Básico del Sistema', () => {
  test('Verificar que Jest funciona correctamente', () => {
    expect(1 + 1).toBe(2);
    console.log('✅ Jest está funcionando correctamente');
  });

  test('Verificar que las funciones básicas funcionan', () => {
    const testData = {
      signer: "0x23997E1562faB0815C9Bb15f06D48fD7079273D0",
      message: "This is a mock signature for API testing",
      signature: "0x5bbc257cf30e3c7ab7718a921c731b9866ec8325b412181eb0055394d21a861a16ae210100a91be754c78eff167a2bda800f3127155e4958e5e385a58213b6fa1b"
    };

    expect(testData.signer).toBe("0x23997E1562faB0815C9Bb15f06D48fD7079273D0");
    expect(testData.message).toBe("This is a mock signature for API testing");
    expect(testData.signature).toContain("0x");
    
    console.log('✅ Datos de prueba configurados correctamente');
  });
}); 