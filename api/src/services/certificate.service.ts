import * as fs from 'fs';
import * as path from 'path';
import * as crypto from 'crypto';

// Configuración de certificados
const ROOT = path.resolve(path.dirname("."), '../fabric-samples/test-network');
const BASE = path.join(ROOT, "/organizations/peerOrganizations/org1.example.com");
const CA_CERT_PATH = path.join(BASE, "/ca/ca.org1.example.com-cert.pem");

// Roles y permisos
const ROLE_PERMISSIONS: { [key: string]: string[] } = {
  'Admin@org1.example.com': ['admin', 'producer', 'factory', 'distributor', 'retailer'],
  'User1@org1.example.com': ['producer', 'factory', 'distributor', 'retailer'],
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
    } catch (error) {
      console.error('❌ Error cargando certificado CA:', error);
      throw new Error('No se pudo cargar el certificado CA');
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

      // Extraer CN del certificado usando regex
      const cnMatch = certPem.match(/CN=([^,\n]+)/);
      const cn = cnMatch ? cnMatch[1].trim() : 'Unknown';

      const mspId = 'Org1MSP'; // Tu organización
      const isValid = true; // Ya validado arriba
      const permissions = this.getPermissions(cn);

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
   * Obtiene permisos basados en el rol
   */
  private getPermissions(cn: string): string[] {
    return ROLE_PERMISSIONS[cn] || ROLE_PERMISSIONS['default'];
  }

  /**
   * Verifica si un usuario tiene un permiso específico
   */
  public hasPermission(cn: string, requiredPermission: string): boolean {
    const permissions = this.getPermissions(cn);
    return permissions.includes(requiredPermission);
  }

  /**
   * Verifica si un usuario tiene al menos uno de los permisos requeridos
   */
  public hasAnyPermission(cn: string, requiredPermissions: string[]): boolean {
    const permissions = this.getPermissions(cn);
    return requiredPermissions.some(permission => permissions.includes(permission));
  }

  /**
   * Obtiene todos los permisos de un usuario
   */
  public getUserPermissions(cn: string): string[] {
    return this.getPermissions(cn);
  }

  /**
   * Lista todos los roles disponibles
   */
  public getAvailableRoles(): string[] {
    return Object.keys(ROLE_PERMISSIONS);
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