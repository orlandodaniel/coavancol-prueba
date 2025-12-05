// Estados del Pipeline
export type PipelineStatus = 
  | "Todos" //Para mostrar la lista completa
  | "Prospecto" 
  | "Expediente en Construcción" 
  | "Pendiente Jurídico" 
  | "Cartera Activa" 
  | "Pendiente Cierre de Crédito"
  | "Pendiente Firma y Litivo"
  | "Pendiente Revisión Abogado"
  | "Pendiente Generar Crédito"
  | "Desembolsado/Finalizado";

export interface Asociado {
  id: string;
  Nombre: string;
  Identificación: string;
  estado_pipeline: PipelineStatus
  aporte_49900_pagado?: boolean; 
}