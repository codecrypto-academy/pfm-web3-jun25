import express from 'express';
import { authMiddleware } from '../middleware/auth.middleware';
import { certificateService } from '../services/certificate.service';

const router = express.Router();

// Ruta para probar autenticación
router.post('/test-auth', authMiddleware.authenticate, (req: any, res): void => {
  res.json({
    success: true,
    message: '🔐 Autenticación exitosa',
    user: {
      role: req.user.role,
      permissions: req.user.permissions,
      mspId: req.user.mspId
    }
  });
});

// Ruta para verificar certificado sin autenticación
router.post('/verify-cert', (req, res): void => {
  try {
    const clientCert = req.headers['x-client-certificate'] as string;
    
    if (!clientCert) {
      res.status(400).json({
        success: false,
        message: '❌ Certificado requerido',
        error: 'Header x-client-certificate no proporcionado'
      });
      return;
    }

    const certDetails = certificateService.getCertificateDetails(clientCert);
    
    res.json({
      success: true,
      message: '🔍 Análisis de certificado completado',
      certificate: {
        isValid: certDetails.isValid,
        info: certDetails.info,
        error: certDetails.error
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error verificando certificado',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Ruta para obtener certificados disponibles
router.get('/roles', (req, res): void => {
  try {
    const certificates = certificateService.getAvailableCertificates();
    res.json({
      success: true,
      message: '📋 Certificados disponibles',
      certificates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '❌ Error obteniendo certificados',
      error: error instanceof Error ? error.message : 'Error desconocido'
    });
  }
});

// Ruta protegida solo para administradores
router.get('/admin-only', authMiddleware.authenticate, authMiddleware.requireAdmin, (req: any, res): void => {
  res.json({
    success: true,
    message: '👑 Acceso de administrador confirmado',
    user: {
      role: req.user.role,
      permissions: req.user.permissions
    }
  });
});

// Ruta protegida para productores
router.get('/producer-only', authMiddleware.authenticate, authMiddleware.requireAnyPermission(['admin', 'producer']), (req: any, res): void => {
  res.json({
    success: true,
    message: '🏭 Acceso de productor confirmado',
    user: {
      role: req.user.role,
      permissions: req.user.permissions
    }
  });
});

export default router; 