// src/lib/models.ts

export interface Administrator {
  wallet: string;
}

export interface Origen {
  idProducer: string;
  idFinca: string;
  idParcela: string;
}

export interface Producer {
  wallet: string;
  adminWallet: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  certification: string;
  creationDate: string;
}

export interface RawMaterial {
  id: string;
  nombre: string;
  origen: Origen;
  caracteristicas: string;
  certificaciones?: string[];
  propietarioMSP: string; // MSP ID del productor actual
  fechaRegistro: string;
  historialTransferencias: Transfer[];
}

export interface FinishedProduct {
  id: string;
  nombre: string;
  descripcion: string;
  materiasPrimasIds: string[]; // IDs de las materias primas utilizadas
  procesoTransformacion: string;
  propietarioMSP: string; // MSP ID de la fábrica actual
  fechaRegistro: string;
  historialTransferencias: Transfer[];
}

export interface Transfer {
  deMSP: string;
  aMSP: string;
  fecha: string;
  estado: 'PENDIENTE' | 'ACEPTADA' | 'RECHAZADA';
  idActivo: string; // ID de la materia prima o producto
}