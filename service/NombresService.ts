import { Pais, Paises } from "../model/Pais";
import { consultarApiNationalize } from "../api/NationalizeApi";
import { consultarNombrePais } from "../api/WorldbankApi";
import { getNombreCache, ponerNombreCache } from "../cache/NombresCache";

async function consultarApis(nombre: string): Promise<Paises> {
  const lista = await consultarApiNationalize(nombre);
  const resultado: Paises = await Promise.all(
    lista.map(async (pais): Promise<Pais> => ({
      ...pais,
      nombre: await consultarNombrePais(pais.country_id),
    }))
  );
  return resultado;
}

export async function obtenerProbabilidades(nombre: string): Promise<Paises> {
  if (nombre.trim() === "") {
    throw new Error("El nombre está vacío");
  }

  try {
    return await getNombreCache(nombre);
  } catch {
    const paises = await consultarApis(nombre);
    await ponerNombreCache(nombre, paises);
    return paises;
  }
}
