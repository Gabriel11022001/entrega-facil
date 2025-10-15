import Navigation from "@/navigation";
import React from "react";
import Login from "./views/Login";

export interface RotaApp {

  inicial: boolean; // definir se é a tela inicial ou não
  rota: string; // rota
  componente: any;
  titulo: string;

}

export default function Index() {

  // rotas do app
  const rotas: Array<RotaApp> = [
    {
      inicial: true,
      rota: "login",
      componente: Login,
      titulo: "Login"
    },
    {
      inicial: false,
      rota: "home",
      componente: Login,
      titulo: "Home"
    },
    {
      inicial: false,
      rota: "entrega",
      componente: Login,
      titulo: "Entrega"
    },
    {
      inicial: false,
      rota: "entregas",
      componente: Login,
      titulo: "Entregas"
    }
  ]

  return <Navigation rotas={ rotas } />
}
