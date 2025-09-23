import { Image } from "expo-image";
import React, { useState } from "react";
import {
  Keyboard,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

interface EnderecoData {
  cep: string;
  address: string;
  state: string;
  district: string;
  city: string;
}

export default function Index() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState<EnderecoData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const buscarCep = async () => {
    if (cep.length < 8 || cep.length > 8) {
      setError("Digite um CEP válido com 8 números.");
      setEndereco(null);
      return;
    }

    try {
      const response = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`);
      const data = await response.json();

      if (data?.status === 400) {
        setError("CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(data);
        setError(null);
      }
    } catch (err) {
      setError("Erro ao buscar CEP.");
      setEndereco(null);
    }
  };
  

  function resetar() {
    setCep("");
    setEndereco(null);
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <View style={styles.resetarBox}>
        <TouchableOpacity onPress={resetar}>
          <Text style={{ color: "#000000ff", fontSize: 14, fontWeight: "700" }}>
            Resetar
          </Text>
        </TouchableOpacity>
      </View>
        <StatusBar backgroundColor="darkblue" barStyle="dark-content" />

        {/* Logo ou Resultado */}
        {endereco ? (
          <View style={styles.resultado}>
            <Text style={styles.resultadoTitulo}>Resultado da busca</Text>
            <Text style={styles.resultadoTexto}>📍 CEP: {endereco.cep}</Text>
            <Text style={styles.resultadoTexto}>🏠 Rua: {endereco.address}</Text>
            <Text style={styles.resultadoTexto}>🗺️ Bairro: {endereco.district}</Text>
            <Text style={styles.resultadoTexto}>🌆 Cidade: {endereco.city}</Text>
            <Text style={styles.resultadoTexto}>🛣️ Estado: {endereco.state}</Text>
          </View>
        ) : (
          <Image
            style={styles.logoImage}
            source={require("../assets/logo.svg")} 
          />
        )}

        {/* Caixa de input e textos */}
        <View style={styles.boxText}>
          {!endereco && (
            <>
              <Text style={styles.searchCep}>Search Zip Code*</Text>
              <Text style={styles.title}>Turn numbers into information</Text>
              <Text style={styles.subtitle}>
                Enter your zip code and find out more.
              </Text>
            </>
          )}

          <TextInput
            style={styles.input}
            placeholder="Enter here"
            keyboardType="numeric"
            returnKeyType="done"
            value={cep}
            onChangeText={setCep}
            placeholderTextColor={"#6f6969cc"}
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <TouchableOpacity onPress={buscarCep} style={styles.btn}>
            <Text style={styles.search}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  logoImage: {
    width: 250,
    height: 250,
    marginBottom: 30,
    resizeMode: "contain",
  },

  boxText: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#A2D5C6",
    width: "100%",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  searchCep: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 3,
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    marginBottom: 25,
    textAlign: "center",
    color: "#333",
  },

  input: {
    backgroundColor: "#FFF",
    textAlign: "center",
    width: "90%",
    height: 50,
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  btn: {
    backgroundColor: "#CFFFE2",
    width: "90%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    marginTop: 10,
  },

  search: {
    color: "#000000ff",
    fontSize: 20,
    fontWeight: "600",
  },

  resultado: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    width: "100%",
  },

  resultadoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#2E3A59",
  },

  resultadoTexto: {
    fontSize: 16,
    marginBottom: 8,
    color: "#333",
  },

  error: {
    color: "red",
    marginTop: 5,
    fontSize: 14,
    fontWeight: "500",
  },

  resetarBox: {
    position: "absolute",
    top: 60,
    right: 20,
    width: 80,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#CFFFE2",
    borderRadius: 8,
  },
});
