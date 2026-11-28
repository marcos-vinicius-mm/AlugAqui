import { request } from "../api/api.js";

const paginas_publicas = ["index.html", "login.html", "cadastro.html", ""]

function getToken() {
  return localStorage.getItem("jwt");
}

function estaLogado() {
  return !!getToken();
}

export function protegerRota() {
  const pagina = window.location.pathname.split("/").pop();
  if (!paginas_publicas.includes(pagina) && !estaLogado()) {
    window.location.href = "login.html";
  }
}

export function obterUsuario(){
    try{
        const usuario = sessionStorage.getItem("usuario")
        return usuario ? JSON.parse(usuario) : null;
    }catch{
        return null
    }
}

export async function login(email, senha){
    const resposta = await request("/auth/local", {
        method: "POST",
        body: {identifier: email, password: senha},
        auth: false
    })

    sessionStorage.setItem("token", resposta.jwt)
    const usuario = await request("/users/me?populate=role")
    sessionStorage.setItem("usuario", JSON.stringify(usuario));

    return usuario
}

export function logout(destino = "login.html") {
    sessionStorage.removeItem("usuario");
    sessionStorage.removeItem("token");
    location.href = destino;
}

export async function cadastro(username, email, password, telefone = null) {
    await request("/auth/local/register", {
        method: "POST",
        body: {username: username, email: email, password: password, telefone: telefone},
        auth: false
    })

    //envia o usuário para a tela de login
    location.replace("login.html")
}

protegerRota();
