import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';

// Configuración de certificados
const ROOT = path.resolve(path.dirname("."), '../fabric-samples/test-network');
const BASE = path.join(ROOT, "/organizations/peerOrganizations/org1.example.com");
const CA_CERT_PATH = path.join(BASE, "/ca/ca.org1.example.com-cert.pem");

// Configuración de certificados y permisos
const CERTIFICATE_CONFIG = [
  {
    path: '../fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/Admin@org1.example.com/msp/signcerts/cert.pem',
    permissions: ['admin', 'producer', 'factory', 'distributor', 'retailer'],
    name: 'Admin@org1.example.com'
  },
  {
    path: '../fabric-samples/test-network/organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp/signcerts/cert.pem',
    permissions: ['producer', 'factory', 'distributor', 'retailer'],
    name: 'User1@org1.example.com'
  }
];

// Certificados conocidos y sus permisos (se cargarán dinámicamente)
let CERTIFICATE_PERMISSIONS: { [key: string]: string[] } = {
  'default': ['read']
};

export interface CertificateInfo {
  cn: string;
  mspId: string;
  isValid: boolean;
  permissions: string[];
}

export class CertificateService {
  private caCertificate: string;

  constructor() {
    try {
      this.caCertificate = fs.readFileSync(CA_CERT_PATH, 'utf8');
      console.log('✅ Certificado CA cargado exitosamente');
      this.loadCertificates();
    } catch (error) {
      console.error('❌ Error cargando certificado CA:', error);
      throw new Error('No se pudo cargar el certificado CA');
    }
  }

  /**
   * Carga los certificados desde los archivos
   */
  private loadCertificates(): void {
    try {
      CERTIFICATE_CONFIG.forEach(config => {
        try {
          const certPath = path.resolve(path.dirname("."), config.path);
          const certContent = fs.readFileSync(certPath, 'utf8');
          const normalizedCert = certContent.replace(/\n/g, '');
          
          CERTIFICATE_PERMISSIONS[normalizedCert] = config.permissions;
          
          console.log(`✅ Certificado cargado: ${config.name} con permisos: ${config.permissions.join(', ')}`);
        } catch (error) {
          console.warn(`⚠️ No se pudo cargar el certificado: ${config.path} - ${error}`);
        }
      });
      
      console.log(`✅ Total de certificados cargados: ${Object.keys(CERTIFICATE_PERMISSIONS).length - 1}`);
    } catch (error) {
      console.error('❌ Error cargando certificados:', error);
    }
  }

  /**
   * Valida un certificado X.509
   */
  public validateCertificate(clientCert: string): boolean {
    try {
      // Verificar formato PEM
      if (!clientCert.includes('-----BEGIN CERTIFICATE-----')) {
        console.error('❌ Formato de certificado inválido');
        return false;
      }

      // Verificar que el certificado no esté vacío
      if (clientCert.trim().length === 0) {
        console.error('❌ Certificado vacío');
        return false;
      }

      // Verificación básica de estructura
      const lines = clientCert.split('\n');
      const hasBegin = lines.some(line => line.includes('-----BEGIN CERTIFICATE-----'));
      const hasEnd = lines.some(line => line.includes('-----END CERTIFICATE-----'));
      
      if (!hasBegin || !hasEnd) {
        console.error('❌ Estructura de certificado inválida');
        return false;
      }

      console.log('✅ Certificado válido');
      return true;
    } catch (error) {
      console.error('❌ Error validando certificado:', error);
      return false;
    }
  }

  /**
   * Extrae información del certificado
   */
  public extractCertificateInfo(certPem: string): CertificateInfo | null {
    try {
      // Validar certificado
      if (!this.validateCertificate(certPem)) {
        return null;
      }

      // Normalizar el certificado (remover saltos de línea para comparación)
      const normalizedCert = certPem.replace(/\n/g, '\\n');
      
      // Buscar el certificado en la lista de certificados conocidos
      const permissions = this.getPermissionsByCertificate(normalizedCert);
      const cn = this.getCertificateName(normalizedCert);
      
      // Debug: mostrar información extraída
      console.log('🔍 Certificado encontrado:', cn);
      console.log('🔍 Permisos:', permissions);

      const mspId = 'Org1MSP'; // Tu organización
      const isValid = true; // Ya validado arriba

      console.log('✅ Información del certificado extraída exitosamente');
      return {
        cn,
        mspId,
        isValid,
        permissions
      };
    } catch (error) {
      console.error('❌ Error extrayendo información del certificado:', error);
      return null;
    }
  }

  /**
   * Obtiene permisos basados en el certificado
   */
  private getPermissionsByCertificate(certPem: string): string[] {
    return CERTIFICATE_PERMISSIONS[certPem] || CERTIFICATE_PERMISSIONS['default'];
  }

  /**
   * Obtiene el nombre del certificado
   */
  private getCertificateName(certPem: string): string {
    // Buscar el certificado en la configuración
    const certConfig = CERTIFICATE_CONFIG.find(config => {
      try {
        const certPath = path.resolve(path.dirname("."), config.path);
        const certContent = fs.readFileSync(certPath, 'utf8');
        const normalizedCert = certContent.replace(/\n/g, '');
        return normalizedCert === certPem;
      } catch (error) {
        return false;
      }
    });
    
    return certConfig ? certConfig.name : 'Unknown';
  }

  /**
   * Verifica si un usuario tiene un permiso específico
   */
  public hasPermission(certPem: string, requiredPermission: string): boolean {
    const normalizedCert = certPem.replace(/\n/g, '\\n');
    const permissions = this.getPermissionsByCertificate(normalizedCert);
    return permissions.includes(requiredPermission);
  }

  /**
   * Verifica si un usuario tiene al menos uno de los permisos requeridos
   */
  public hasAnyPermission(certPem: string, requiredPermissions: string[]): boolean {
    const normalizedCert = certPem.replace(/\n/g, '\\n');
    const permissions = this.getPermissionsByCertificate(normalizedCert);
    return requiredPermissions.some(permission => permissions.includes(permission));
  }

  /**
   * Obtiene todos los permisos de un usuario
   */
  public getUserPermissions(certPem: string): string[] {
    const normalizedCert = certPem.replace(/\n/g, '\\n');
    return this.getPermissionsByCertificate(normalizedCert);
  }

  /**
   * Lista todos los certificados disponibles
   */
  public getAvailableCertificates(): string[] {
    return Object.keys(CERTIFICATE_PERMISSIONS).filter(key => key !== 'default');
  }

  /**
   * Obtiene información completa del certificado
   */
  public getCertificateDetails(certPem: string): {
    isValid: boolean;
    info: CertificateInfo | null;
    error?: string;
  } {
    try {
      const isValid = this.validateCertificate(certPem);
      const info = this.extractCertificateInfo(certPem);

      console.log('✅ Información del certificado extraída exitosamente');
      return {
        isValid,
        info,
        error: isValid ? undefined : 'Certificado inválido'
      };
    } catch (error) {
      return {
        isValid: false,
        info: null,
        error: error instanceof Error ? error.message : 'Error desconocido'
      };
    }
  }
}

// Instancia singleton del servicio
export const certificateService = new CertificateService(); 