import axios from "axios";

type PaisWorldbank = {
  id: string;
  iso2Code: string;
  name: string;
};

type RespuestaWorldbank = [
  unknown,
  Array<PaisWorldbank>
];

export async function consultarNombrePais(codigo:string) : Promise<string> {
    const url = `https://api.worldbank.org/v2/es/country/${codigo}?format=json`;
    const respuesta = await axios.get<RespuestaWorldbank>(url);
    return respuesta.data[1][0].name;
}