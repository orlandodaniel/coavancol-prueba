import type { Asociado } from '../src/types';

interface UpdateResult {
    success: boolean;
    message: string;
    updatedId?: string;
    ultima_actualizacion?: string; 
}
// Lista de estados
const VALID_STATUSES: string[] = [ 
  "Prospecto", 
  "Expediente en Construcción", 
  "Pendiente Jurídico",
  "Cartera Activa",
  "Pendiente Cierre de Crédito",
  "Pendiente Firma y Litivo",
  "Pendiente Revisión Abogado",
  "Pendiente Generar Crédito",
  "Desembolsado/Finalizado"
];

// Mapeo de Transiciones Válidas, aca yo asumo el pipeline completo de cual puede ser las trancisiones entre los estados del asociado
const VALID_TRANSITIONS: Record<string, string[]> = {
    "Prospecto": ["Expediente en Construcción"], 
    
    // El expediente puede llevar a Cierre o Jurídico.
    "Expediente en Construcción": ["Pendiente Jurídico", "Pendiente Cierre de Crédito"], 
    
    // Después de Jurídico, aqui asumo que se puede avanzar a la generación o al cierre.
    "Pendiente Jurídico": ["Pendiente Generar Crédito", "Pendiente Cierre de Crédito", "Pendiente Revisión Abogado"],
    
    // Después de generar el crédito, pasa al cierre o a la firma.
    "Pendiente Generar Crédito": ["Pendiente Cierre de Crédito", "Pendiente Firma y Litivo"],
    
    // Cierre lleva a Firma
    "Pendiente Cierre de Crédito": ["Pendiente Firma y Litivo"],
    
    // Firma lleva a Cartera Activa o Fin
    "Pendiente Firma y Litivo": ["Cartera Activa", "Desembolsado/Finalizado"],
    
    // Revisión Abogado lleva a Cartera Activa o Fin
    "Pendiente Revisión Abogado": ["Cartera Activa", "Desembolsado/Finalizado"],
    
    // Cartera Activa solo puede finalizar.
    "Cartera Activa": ["Desembolsado/Finalizado"],
    
    // Finalizado no permite transiciones salientes.
    "Desembolsado/Finalizado": [], 
};

export function executeUpdatePipeline(data: { asociadoId: string, nuevoEstado: string }, asociadoActual: Asociado): UpdateResult {
    const { asociadoId, nuevoEstado } = data;
    const estadoActual = asociadoActual.estado_pipeline;

    // Validacion de nuevoEstado
    if (!VALID_STATUSES.includes(nuevoEstado)) {
        return { success: false, message: `El nuevo estado "${nuevoEstado}" no es un estado de reconocido` };
    }

    // Validacion de transacciones logicas
    const allowedNextStates = VALID_TRANSITIONS[estadoActual];
    if (allowedNextStates && !allowedNextStates.includes(nuevoEstado)) {
        return { 
            success: false, 
            message: `La transicion de "${estadoActual}" a "${nuevoEstado}" no es lógica`,
        };
    }
    
    //Verificacion del aporte
    if (nuevoEstado === "Pendiente Jurídico" && asociadoActual.aporte_49900_pagado === false) {
        return { success: false, message: "Es necesario tener el aporte de $49.900 pagado para avanzar a Pendiente Jurídico" };
    }

    // la base de datos se actualizaria aqui
    return {
        success: true,
        message: `Estado de ${asociadoId} actualizado de ${estadoActual} a ${nuevoEstado}`,
        updatedId: asociadoId,
        ultima_actualizacion: new Date().toISOString(), // PLUS: ultima_actualizacion
    };
}