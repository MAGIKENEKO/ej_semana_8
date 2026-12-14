import axios from "axios";
import { Paises } from "../model/Pais";

type RespuestaNationalize = {
  count: number;
  name: string;
  country: Paises;
};

export async function consultarApiNationalize(nombre: string): Promise<Paises> {
  const url = `https://api.nationalize.io/?name=${nombre}`;
  const respuesta = await axios.get<RespuestaNationalize>(url);
  return respuesta.data.country;
}