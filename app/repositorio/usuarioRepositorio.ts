export interface Usuario {

  idUsuario: number;
  nomeCompleto: string;
  emailTelefone: string;
  senha: string;

}

const usuarios: Array<Usuario> = []

function gerarIdUsuario(): number {

  if (usuarios.length == 0) {
    
    return 1
  }

  let idUsuario: number = 0

  return idUsuario
}

// cadastrar um usuário para teste
export const cadastrarUsuario = (usuarioCadastrar: Usuario): void => {
  const idUsuarioCadastrar: number = gerarIdUsuario()

  usuarioCadastrar.idUsuario = idUsuarioCadastrar

  usuarios.push(usuarioCadastrar)

  console.log("Usuário cadastrado com sucesso...")
}

// buscar usuário pelo e-mail e senha
export const buscarUsuarioPeloEmailTelefoneSenha = (emailTelefone: string, senha: string): Usuario | null => {
  let usuario: Usuario | null = null

  for (let i: number = 0; i < usuarios.length; i++) {

    if (usuarios[ i ].emailTelefone === emailTelefone && usuarios[ i ].senha === senha)
      usuario = usuarios[ i ]

  }

  return usuario
}