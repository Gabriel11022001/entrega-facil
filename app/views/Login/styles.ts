import { StyleSheet } from "react-native";

// estilo da tela de login do app
const styles = StyleSheet.create({
  titulo: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 22,
    textAlign: "center",
    marginTop: 30,
    marginBottom: 30
  },
  tituloLogin: {
    color: "#000",
    fontWeight: 400,
    fontSize: 18
  },
  labelCampo: {
    color: "#000",
    marginTop: 30,
    fontSize: 16
  },
  campo: {
    backgroundColor: "#fff",
    padding: 10,
    height: 50,
    borderRadius: 15,
    width: "100%",
    marginTop: 5,
    borderColor: "orange",
    borderWidth: 2,
    fontSize: 16,
    color: "orange",
    fontWeight: "bold"
  },
  esqueciSenha: {
    color: "#000",
    fontSize: 18,
    marginTop: 20,
    marginBottom: 20,
    textDecorationColor: "#000",
    textDecorationStyle: "solid",
    textDecorationLine: "underline"
  },
  botaoEntrar: {
    width: "100%",
    padding: 15,
    borderRadius: 20,
    marginTop: 20,
    backgroundColor: "orange",
    alignItems: "center",
    justifyContent: "center"
  },
  txtBotaoEntrar: {
    color: "#fff",
    fontSize: 18
  },
  containerNaoTemConta: {
    width: "100%",
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  txtNaoTemConta: {
    color: "#000",
    fontSize: 18,
    marginEnd: 10
  },
  txtBtnNaoTemConta: {
    color: "orange",
    fontSize: 18
  },
  containerEntrarCom: {
    width: "100%",
    marginTop: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center"
  },
  txtEntrarCom: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold"
  },
  separadorEntrarCom: {
    flex: 1,
    backgroundColor: "#000",
    height: 1,
    marginStart: 5
  },
  btnEntrarContaGoogle: {
    width: "100%",
    padding: 15,
    borderRadius: 20,
    marginTop: 20,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#000",
    borderWidth: 1,
    borderStyle: "solid"
  },
  txtEntrarContaGoogle: {
    color: "#000",
    fontSize: 18,
    textAlign: "center"
  },
  txtErroCampo: {
    color: "red",
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 5
  }
})

export default styles