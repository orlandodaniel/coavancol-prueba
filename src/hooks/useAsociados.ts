import { useState, useEffect } from 'react';
import type { Asociado } from '../types';

const API_URL = "https://raw.githubusercontent.com/managerrojo/COAVANCOL-Prueba-T-cnica-/refs/heads/main/IndexAsociados";

interface AsociadosState {
  data: Asociado[];
  loading: boolean;
  error: string | null;
}

export const useAsociados = (): AsociadosState => {
  const [state, setState] = useState<AsociadosState>({
    data: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchAsociados = async () => {
      try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
          throw new Error(`Error al cargar los datos: ${response.statusText}`);
        }
        
        const result: Asociado[] = await response.json();
        
        // Ordenar alfabéticamente por nombre
        const sortedData = result.sort((a, b) => a.Nombre.localeCompare(b.Nombre));

        setState({
          data: sortedData,
          loading: false,
          error: null,
        });

      } catch (err) {
        // Manejo de errores 
        setState({
          data: [],
          loading: false,
          error: err instanceof Error ? err.message : "Ocurrió un error desconocido al cargar los asociados.",
        });
      }
    };

    fetchAsociados();
  }, []);

  return state;
};