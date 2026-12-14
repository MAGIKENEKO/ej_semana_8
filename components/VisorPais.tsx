import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { Pais } from "../model/Pais";

type VisorPaisProps = {
  pais: Pais;
};

export default function VisorPais({ pais }: VisorPaisProps) {
  const porcentaje = (pais.probability * 100).toFixed(0);
  const urlBandera = `https://flagsapi.com/${pais.country_id}/flat/64.png`;
  return (
    <View style={styles.contenedor}>
      <View style={styles.banderaBox}>
        <Image source={{uri : urlBandera}} style={{ width: 64, height: 48 }}/>
      </View>
      <View style={styles.columna}>
        <Text style={styles.textoPais}>{pais.nombre ?? pais.country_id}</Text>
        <Text style={styles.textoProbabilidad}>Probabilidad: {porcentaje} %</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  banderaBox: {
    width: 64,
    height: 48,
    backgroundColor: "#EEEEEE",
    borderRadius: 4,
    marginRight: 12,
  },
  columna: {
    flexDirection: "column",
  },
  textoPais: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333333",
  },
  textoProbabilidad: {
    fontSize: 14,
    color: "#555555",
    marginTop: 2,
  },
});