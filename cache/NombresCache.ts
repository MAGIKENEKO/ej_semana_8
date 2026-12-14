import AsyncStorage from "@react-native-async-storage/async-storage";
import { Paises } from "../model/Pais";

export async function ponerNombreCache(nombre: string, paises: Paises): Promise<void> {
  const json = JSON.stringify(paises);
  await AsyncStorage.setItem(nombre, json);
}

export async function getNombreCache(nombre: string): Promise<Paises> {
  const json = await AsyncStorage.getItem(nombre);
  if (json === null) {
    throw new Error("No se encuentra el nombre en el Async Storage");
  }
  const paises: Paises = JSON.parse(json);
  return paises;
}
