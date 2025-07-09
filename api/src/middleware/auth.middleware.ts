import { Request, Response, NextFunction } from 'express';
import * as fs from 'fs';
import * as path from 'path';
import { certificateService, CertificateInfo } from '../services/certificate.service';

// Certificados conocidos y sus permisos (solo para referencia, el servicio principal maneja esto)
const CERTIFICATE_PERMISSIONS: { [key: string]: string[] } = {
  'org1admin': ['admin', 'producer', 'factory', 'distributor', 'retailer'],
  'Admin@org1.example.com': ['admin', 'producer', 'factory', 'distributor', 'retailer'],
  'User1@org1.example.com': ['producer', 'factory', 'distributor', 'retailer'],
  'default': ['read']
};

interface AuthenticatedRequest extends Request {
  user?: {
    certificate: string;
    mspId: string;
    role: string;
    permissions: string[];
    certificateInfo: CertificateInfo;
  };
}

export class CertificateAuthMiddleware {
  /**
   * Middleware principal de autenticación
   */
  public authenticate = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      // Obtener certificado del header
      const clientCert = req.headers['x-client-certificate'] as string;
      
      if (!clientCert) {
        console.log('🔒 Certificado requerido');
        res.status(401).json({
          success: false,
          message: '🔒 Certificado requerido',
          error: 'Header x-client-certificate no proporcionado'
        });
        return;
      }

      // Validar certificado usando el servicio
      const certDetails = certificateService.getCertificateDetails(clientCert);
      
      if (!certDetails.isValid) {
        console.log('🔒 Certificado inválido');
        res.status(401).json({
          success: false,
          message: '🔒 Certificado inválido',
          error: certDetails.error || 'El certificado no es válido'
        });
        return;
      }

      if (!certDetails.info) {
        console.log('🔒 Error procesando certificado');
        res.status(401).json({
          success: false,
          message: '🔒 Error procesando certificado',
          error: 'No se pudo extraer información del certificado'
        });
        return;
      }

      // Asignar información al request
      req.user = {
        certificate: clientCert,
        mspId: certDetails.info.mspId,
        role: certDetails.info.cn,
        permissions: certDetails.info.permissions,
        certificateInfo: certDetails.info
      };

      console.log(`✅ Usuario autenticado: ${certDetails.info.cn} con permisos: ${req.user.permissions.join(', ')}`);
      next();

    } catch (error) {
      console.error('❌ Error en autenticación:', error);
      res.status(500).json({
        success: false,
        message: '🔒 Error interno de autenticación',
        error: 'Error procesando la autenticación'
      });
      return;
    }
  };

  /**
   * Middleware para verificar permisos específicos
   */
  public requirePermission = (requiredPermission: string) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
      if (!req.user) {
        console.log('🔒 Usuario no autenticado');
        res.status(401).json({
          success: false,
          message: '🔒 Usuario no autenticado',
          error: 'Se requiere autenticación previa'
        });
        return;
      }

      if (!req.user.permissions.includes(requiredPermission)) {
        console.log('🔒 Acceso denegado');
        res.status(403).json({
          success: false,
          message: '🚫 Acceso denegado',
          error: `Se requiere permiso: ${requiredPermission}`,
          userPermissions: req.user.permissions
        });
        return;
      }

      console.log(`✅ Permiso verificado: ${requiredPermission} para ${req.user.role}`);
      next();
    };
  };

  /**
   * Middleware para verificar múltiples permisos (OR)
   */
  public requireAnyPermission = (requiredPermissions: string[]) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
      if (!req.user) {
        console.log('🔒 Usuario no autenticado');
        res.status(401).json({
          success: false,
          message: '🔒 Usuario no autenticado',
          error: 'Se requiere autenticación previa'
        });
        return;
      }

      const hasPermission = requiredPermissions.some(permission => 
        req.user!.permissions.includes(permission)
      );

      if (!hasPermission) {
        console.log('🔒 Acceso denegado');
        res.status(403).json({
          success: false,
          message: '🚫 Acceso denegado',
          error: `Se requiere al menos uno de estos permisos: ${requiredPermissions.join(', ')}`,
          userPermissions: req.user.permissions
        });
        return;
      }

      console.log(`✅ Permiso verificado: ${requiredPermissions.join(' o ')} para ${req.user.role}`);
      next();
    };
  };

  /**
   * Middleware para verificar que el usuario es administrador
   */
  public requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      console.log('🔒 Usuario no autenticado');
      res.status(401).json({
        success: false,
        message: '🔒 Usuario no autenticado',
        error: 'Se requiere autenticación previa'
      });
      return;
    }

    if (!req.user.permissions.includes('admin')) {
      console.log('🔒 Acceso denegado');
      res.status(403).json({
        success: false,
        message: '🚫 Acceso denegado',
        error: 'Se requiere rol de administrador',
        userRole: req.user.role
      });
      return;
    }

    console.log(`✅ Acceso de administrador verificado para ${req.user.role}`);
    next();
  };
}

// Instancia singleton del middleware
export const authMiddleware = new CertificateAuthMiddleware(); 