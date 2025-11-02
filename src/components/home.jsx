import React from "react";
import "./home.css";
import imgMundo from "../assets/viagem-mundo.svg";
import fundoOnda from "../assets/fundo-onda.svg";

export default function Home() {
  return (
    <div className="home-container">
      <div className="conteudo">
        <img
          src={imgMundo}
          alt="Mulher observando o globo terrestre com marcadores de viagem"
          className="imagem"
        />

        <h1>
          O seu próximo <span>destino</span> pode estar aqui...
        </h1>

        <p>
          Aqui você encontra uma seleção de <strong>pacotes completos</strong> para as suas férias!
        </p>

        <p>
          No <strong>ConnectFlight</strong> você encontra as melhores opções de viagens nacionais e
          internacionais com hospedagem, passagens aéreas, pacotes, café da manhã e muito mais —
          sempre com <strong>preços arrasadores</strong>.
        </p>
      </div>

      <img className="fundo" src={fundoOnda} alt="Fundo curvado azul decorativo" />
    </div>
  );
} 