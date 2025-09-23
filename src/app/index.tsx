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
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

interface EnderecoData {
  cep: string;
  address_type: string;
  address_name: string;
  address: string;
  state: string;
  district: string;
  lat: string;
  lng: string;
  city: string;
  city_ibge: string;
  ddd: string;
}

export default function Index() {

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState<EnderecoData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const buscarCep = async () => {
    if (cep.length < 8) {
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

  return (
    <KeyboardAwareScrollView>
      <View style={styles.container}>
        <StatusBar 
        backgroundColor="darkblue"
        barStyle="dark-content" 
        translucent={false} 
      />
        <Image
          style={styles.logoImage}
          source={require("../assets/logo.svg")}
        />
        <View style={styles.boxText}>
          <Text style={styles.searchCep}> Search Zip Code*</Text>
          <Text style={styles.title}>Turn numbers into information</Text>
          <Text style={styles.subtitle}>Enter your zip code and find out more.</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter here"
            keyboardType="numeric"
            returnKeyType="done"
            value={cep}
            onChangeText={setCep}
            placeholderTextColor={"#6f6969cc"}
          ></TextInput>
          <TouchableOpacity onPress={buscarCep} style={styles.btn}>
            <Text style={styles.search}>Search</Text>
          </TouchableOpacity>
        </View>

         {error && <Text style={styles.error}>{error}</Text>}

      {endereco && (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.resultado}>
            <Text>CEP: {endereco.cep}</Text>
            <Text>Rua: {endereco.address}</Text>
            <Text>Bairro: {endereco.district}</Text>
            <Text>Cidade: {endereco.city}</Text>
            <Text>Estado: {endereco.state}</Text>
          </View>
        </TouchableWithoutFeedback>
      )}
      </View>
    </KeyboardAwareScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 286,
    height: 356,
    marginTop: 100,
  },
  searchCep:{
    top: 30,
    fontSize: 20,
    fontWeight: 800,
  },

  boxText: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#A2D5C6",
    width: 415,
    borderRadius: 15,
    top: 120,
    paddingBottom: 150,
  },

  title: {
    top: -50,
    fontSize: 18,
    fontWeight: 600,
    marginBottom: 3,
    marginTop: 100,
  },

  subtitle: {
    top: -50,
    fontSize: 16,
    fontWeight: 400,
    marginBottom: 25,
  },

  input: {
    top: -50,
    backgroundColor: "#F6F6F6",
    textAlign: "center",
    justifyContent: "center",
    width: 290,
    height: 50,
    fontSize: 20,
    fontWeight: 500,
    marginBottom: 25,
    borderRadius: 8,
  },

  btn: {
    top: -50,
    backgroundColor: "#CFFFE2",
    width: 290,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
  },

  search: {
    color: "#000000ff",
    fontSize: 24,
    fontWeight: 600,
  },
});
