import { Image } from "expo-image";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function Index() {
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
            placeholderTextColor={"#6f6969cc"}
          ></TextInput>
          <TouchableOpacity style={styles.btn}>
            <Text style={styles.search}>Search</Text>
          </TouchableOpacity>
        </View>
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
