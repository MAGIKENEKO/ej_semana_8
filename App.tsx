import React, { useState } from "react";
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ConsultadorNombre from "./components/ConsultadorNombre";
import VisorPais from "./components/VisorPais";
import { Paises } from "./model/Pais";
import { obtenerProbabilidades } from "./service/NombresService";

export default function App() {
  const [paises, setPaises] = useState<Paises>([]);
  const [cargando, setCargando] = useState(false);

  function accionConsultarNombre(nombre: string) {
    console.log(`Nombre consultado: ${nombre}`);
    setCargando(true);
    obtenerProbabilidades(nombre)
      .then((lista) => {
        console.log(lista);
        setPaises(lista);
      })
      .catch((error) => {
        Alert.alert(error.message);
      })
      .finally(() => setCargando(false));
  }

  return (
    <SafeAreaView style={styles.contenedorPrincipal}>
      <ConsultadorNombre onConsultar={accionConsultarNombre} bloqueado={cargando} />
      {cargando ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={paises}
          keyExtractor={(item) => item.country_id}
          renderItem={({ item }) => <VisorPais pais={item} />}
          contentContainerStyle={paises.length === 0 ? { flex: 1 } : undefined}
          ListEmptyComponent={
            <View style={styles.vacio}>
              <Text>No se encontraron resultados</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedorPrincipal: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  vacio: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
