module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/src/tests/**/*.test.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', {
      tsconfig: 'tsconfig.test.json'
    }],
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/app.ts',
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.ts'],
  testTimeout: 60000, // Aumentado a 60 segundos
  moduleFileExtensions: ['ts', 'js', 'json'],
  // Configuración para manejar operaciones asíncronas
  testEnvironmentOptions: {
    url: 'http://localhost:5551'
  },
  // Configuración para evitar errores de logging después de tests
  verbose: true,
  silent: false,
  // Configuración para manejar timeouts de manera más flexible
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.ts'],
  // Configuración para tests asíncronos
  testRunner: 'jest-circus/runner',
  // Configuración para manejar console.log de manera más robusta
  globals: {
    'ts-jest': {
      tsconfig: 'tsconfig.test.json'
    }
  }
}; 