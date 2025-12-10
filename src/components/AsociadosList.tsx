import React, { useState, useMemo } from 'react';
import { useAsociados } from '../hooks/useAsociados';
import type { Asociado, PipelineStatus } from '../types';

//Para llamar al backend
import { executeUpdatePipeline } from '../../backend/pipelineLogic';

interface UpdateResult {
    success: boolean;
    message: string;
    updatedId?: string;
    ultima_actualizacion?: string; 
}
// Opciones para el filtro <select></select> aca en el componente 
const FILTER_OPTIONS: PipelineStatus[] = [
    "Todos",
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

const UPDATE_STATUSES: string[] = [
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

const AsociadosList: React.FC = () => {
  const { data: asociados, loading, error } = useAsociados();
  // Estado inicial del filtro y guardar opcion seleccionada
  const [selectedStatus, setSelectedStatus] = useState<PipelineStatus>("Todos");
  
  // Variables para la funcion de actulizacion
  const [isUpdatingId, setIsUpdatingId] = useState<string | null>(null);
  const [updateMessage, setUpdateMessage] = useState<string | null>(null);

  const handleUpdateStatus = async (asociadoId: string, nuevoEstado: string) => {
    
    setIsUpdatingId(asociadoId);
    setUpdateMessage(null);

    try {
      //Simular la estructura del request POST 
      const requestBody = { asociadoId, nuevoEstado };
      
       // Buscamos el asociado actual 
      const asociadoToUpdate = asociados.find(a => a.id === asociadoId);

      if (!asociadoToUpdate) {
        throw new Error("Error: Asociado no encontrado en la lista.");
      }
            
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const result: UpdateResult = executeUpdatePipeline(
        { asociadoId, nuevoEstado }, 
        asociadoToUpdate as Asociado // Pasamos los datos del asociado actual
      );
            
     if (result.success) {
      setUpdateMessage(`${result.message}`);
      } else {
        // Error del backend:
        throw new Error(result.message);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Error desconocido";
      setUpdateMessage(`Error: ${errorMessage}`);
    } finally {
      setIsUpdatingId(null);
      // limpiar el mensaje después de 10 segundos
      setTimeout(() => setUpdateMessage(null), 10000); 
    }
  };

  const [isSorted, setIsSorted] = useState(false);

  const displayedAsociados = useMemo(() => {
    let list = asociados;

    if (selectedStatus !== "Todos") {
      list = list.filter((asociado) => asociado.estado_pipeline === selectedStatus);
    }

    if (isSorted) {
      // No mutamos el array original
      return [...list].sort((a, b) => a.Nombre.localeCompare(b.Nombre));
    }

    return list;
  }, [asociados, selectedStatus, isSorted]);



  //Estados de carga
  if (loading) {
    return <div>Cargando lista de asociados...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Lista de Asociados</h2>
      {updateMessage && (
                <div style={{ 
                    padding: '10px', 
                    marginBottom: '15px', 
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    backgroundColor: updateMessage.startsWith('Error') ? 'rgba(255, 39, 39, 1)' : 'rgba(0, 190, 0, 1)'
                }}>
                    {updateMessage}
                </div>  
            )}
      <div>
        <label htmlFor="pipeline-filter">Estado :</label>
        <select
          id="pipeline-filter"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value as PipelineStatus)}
        >
          {FILTER_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <button onClick={() => setIsSorted((v) => !v)}>
          {isSorted ? 'Desordenar' : 'Ordenar'}
        </button>
      </div>

      <p>Mostrando {displayedAsociados.length} asociados {isSorted ? '(Orden alfabético)' : ''}.</p>

      <table border={1}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Identificación</th>
            <th>Estado del Asociado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {displayedAsociados.map((asociado) => (
            <tr key={asociado.id}>
              <td>{asociado.Nombre}</td>
              <td>{asociado.Identificación}</td>
              <td>{asociado.estado_pipeline}</td>
              <td>
                <select 
                  defaultValue="" 
                >
                  <option value="" disabled>Nuevo estado</option>
                  {UPDATE_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <button
                  onClick={(e) => {
                    const select = e.currentTarget.previousSibling as HTMLSelectElement;
                    if (select && select.value) {
                      handleUpdateStatus(asociado.id, select.value);
                    }
                  }}
                  disabled={isUpdatingId === asociado.id}
                >
                  {isUpdatingId === asociado.id ? 'Actualizando...' : 'Actualizar'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AsociadosList;