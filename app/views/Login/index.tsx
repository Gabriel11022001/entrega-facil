import Tela from "@/app/components/Tela";
import { buscarUsuarioPeloEmailTelefoneSenha, cadastrarUsuario, Usuario } from "@/app/repositorio/usuarioRepositorio";
import { useEffect, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";

const Login = () => {

  const [ emailTelefone, setEmailTelefone ] = useState<string>("")
  const [ senha, setSenha ] = useState<string>("")
  const [ senhaVisivel, setSenhaVisivel ] = useState<boolean>(false)
  const [ erroEmailTelefone, setErroEmailTelefone ] = useState<string>("")
  const [ erroSenha, setErroSenha ] = useState<string>("")

  const alterarVisibilidadeSenha = (senhaVisivel: boolean) => {

  }

  const validarDadosLogin = (): boolean => {
    let ok: boolean = true

    setErroEmailTelefone("")
    setErroSenha("")

    if (emailTelefone === "") {
      ok = false
      setErroEmailTelefone("Informe o e-mail/telefone")
    }

    if (senha === "") {
      ok = false
      setErroSenha("Informe a senha")
    }

    return ok
  }

  // apresentar alerta de erro para o usuário
  const apresentarAlertaErro = (mensagemErro: string): void => {

  }

  // implementar login no app
  const login = (): void => {

    try {

      if (validarDadosLogin()) {
        const usuario: Usuario | null = buscarUsuarioPeloEmailTelefoneSenha(emailTelefone, senha)

        if (usuario != null) {
          // redirecionar o usuário para a tela home do app
        } else {
          // apresentar alerta de erro
          apresentarAlertaErro("E-mail/Telefone ou senha inválidos.")
        }

      }

    } catch (e) {

    }

  }

  // cadastrar usuários para testar o login
  const cadastrarUsuariosTeste = (): void => {

    for (let i: number = 0; i < 10; i++) {
      cadastrarUsuario({
        idUsuario: 0,
        emailTelefone: `teste${ i + 1 }@teste.com`,
        senha: `teste${ i + 1 }`,
        nomeCompleto: "Usuario de teste " + (i + 1)
      })
    }

  }

  useEffect(() => {
    cadastrarUsuariosTeste()
  }, [])

  return (
    <Tela>
      <ScrollView style={ { padding: 20 } }>
        <Text style={ styles.titulo }>Para entregadores</Text>
        <Text style={ styles.tituloLogin }>Login</Text>
        <Text style={ styles.labelCampo }>E-mail ou Telefone</Text>
        <TextInput
          style={ styles.campo }
          value={ emailTelefone }
          onChangeText={ (emailTelefoneDigitados) => {
            setEmailTelefone(emailTelefoneDigitados)
          } }
          placeholder="Digite o e-mail ou telefone..." />
        { erroEmailTelefone != "" ? <Text style={ styles.txtErroCampo }>{ erroEmailTelefone }</Text> : false }
        <Text style={ styles.labelCampo }>Senha</Text>
        <View>
          <TextInput
            style={ styles.campo }
            value={ senha }
            onChangeText={ (senhaDigitada) => {
              setSenha(senhaDigitada)
            } }
            placeholder="Digite a senha..."
            secureTextEntry={ true } />
        </View>
        { erroSenha != "" ? <Text style={ styles.txtErroCampo }>{ erroSenha }</Text> : false }
        <TouchableOpacity
          style={ styles.esqueciSenha }
          onPress={ () => {

          } }>
            <Text>Esqueci minha senha</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={ styles.botaoEntrar }
          onPress={ login }>
            <Text style={ styles.txtBotaoEntrar }>Entrar</Text>
        </TouchableOpacity>
        <View style={ styles.containerNaoTemConta }>
          <Text style={ styles.txtNaoTemConta }>Não têm uma conta?</Text>
          <TouchableOpacity
            onPress={ () => {

            } }>
            <Text style={ styles.txtBtnNaoTemConta }>Criar agora</Text>
          </TouchableOpacity>
        </View>
        <View style={ styles.containerEntrarCom }>
          <Text style={ styles.txtEntrarCom }>Entrar com</Text>
          <View style={ styles.separadorEntrarCom } />
        </View>
        <TouchableOpacity
          style={ styles.btnEntrarContaGoogle }
          onPress={ () => {

          } }>
          <Text style={ styles.txtEntrarContaGoogle }>Continuar com o Google</Text>
        </TouchableOpacity>
      </ScrollView>
    </Tela>
  )
}

export default Login