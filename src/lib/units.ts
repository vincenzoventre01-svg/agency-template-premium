import canoasImg from "@/assets/images/units/huff-life-canoas-rs.png";
import barraShoppingImg from "@/assets/images/units/huff-life-barra-shopping-sul.png";
import saoLeopoldoImg from "@/assets/images/units/huff-life-sao-leopoldo.jpg";
import passoAreiaImg from "@/assets/images/units/huff-life-passo-dareia.jpeg";
import novoHamburgoImg from "@/assets/images/units/huff-life-novo-hamburgo.jpg";
import viamaoImg from "@/assets/images/units/huff-life-viamao.jpg";
import gravataImg from "@/assets/images/units/huff-life-gravatai.jpg";
import teresopolisImg from "@/assets/images/units/huff-life-teresopolis.jpg";
import caxiasSulImg from "@/assets/images/units/huff-life-caxias-do-sul.jpg";
import curitibaCIImg from "@/assets/images/units/huff-life-curitiba-cidade-industrial.jpg";
import curitibaCapaoRasoImg from "@/assets/images/units/huff-life-capao-raso-curitiba.jpg";
import curitibaBatelImg from "@/assets/images/units/huff-life-batel-curitiba.jpg";
import florianopolisImg from "@/assets/images/units/huff-life-florianopolis.jpg";
import saoPauloImg from "@/assets/images/units/huff-life-sao-paulo-perdizes.jpg";
import barraTijucaImg from "@/assets/images/units/huff-life-barra-da-tijuca-rj.jpg";
import petropolisImg from "@/assets/images/units/huff-life-petropolis-rj.jpg";

export type Unit = {
  city: string;
  neighborhood: string;
  address: string;
  state: string;
  image: string;
};

export const units: Unit[] = [
  {
    city: "Porto Alegre",
    neighborhood: "Zona Norte",
    address: "Av. Assis Brasil, 2827 - Sala 1118",
    state: "RS",
    image: passoAreiaImg,
  },
  {
    city: "Canoas",
    neighborhood: "Centro",
    address: "Rua Silva Paes, 160",
    state: "RS",
    image: canoasImg,
  },
  {
    city: "Porto Alegre",
    neighborhood: "Barra Shopping Sul",
    address: "Av. Diário de Notícias, 200 - Loja 903",
    state: "RS",
    image: barraShoppingImg,
  },
  {
    city: "Porto Alegre",
    neighborhood: "Teresópolis",
    address: "Av. Cel Aparício Borges, 260 - Sala 919",
    state: "RS",
    image: teresopolisImg,
  },
  {
    city: "Novo Hamburgo",
    neighborhood: "Rio Branco",
    address: "R. Marcílio Dias, 1131",
    state: "RS",
    image: novoHamburgoImg,
  },
  {
    city: "São Leopoldo",
    neighborhood: "Centro",
    address: "Rua Bento Gonçalves, 1001 - Loja 02",
    state: "RS",
    image: saoLeopoldoImg,
  },
  {
    city: "Viamão",
    neighborhood: "Centro",
    address: "Av. Bento Gonçalves, 708 - Sala 611",
    state: "RS",
    image: viamaoImg,
  },
  {
    city: "Gravataí",
    neighborhood: "Centro",
    address: "Av. José Loureiro da Silva, 2025 - Sala 1604",
    state: "RS",
    image: gravataImg,
  },
  {
    city: "Caxias do Sul",
    neighborhood: "Centro",
    address: "R. Pinheiro Machado, 2076 - Sala 803",
    state: "RS",
    image: caxiasSulImg,
  },
  {
    city: "Capão da Canoa",
    neighborhood: "Centro",
    address: "Centro, Capão da Canoa - RS",
    state: "RS",
    image: viamaoImg,
  },
  {
    city: "Torres",
    neighborhood: "Centro",
    address: "Centro, Torres - RS",
    state: "RS",
    image: caxiasSulImg,
  },
  {
    city: "Curitiba",
    neighborhood: "Cidade Industrial",
    address: "R. Prof. Pedro Viriato Parigot de Souza, 3901 - Sala 156",
    state: "PR",
    image: curitibaCIImg,
  },
  {
    city: "Curitiba",
    neighborhood: "Capão Raso",
    address: "Av. Winston Churchill, 1824 - Sala 913",
    state: "PR",
    image: curitibaCapaoRasoImg,
  },
  {
    city: "Curitiba",
    neighborhood: "Batel",
    address: "R. Dr. Pedrosa, 313 - Salas 715 e 716",
    state: "PR",
    image: curitibaBatelImg,
  },
  {
    city: "Florianópolis",
    neighborhood: "Centro",
    address: "R. Jerônimo Coelho, 280 - Sala 304",
    state: "SC",
    image: florianopolisImg,
  },
  {
    city: "São Paulo",
    neighborhood: "Perdizes",
    address: "R. Turiassu, 519 - Sala 45",
    state: "SP",
    image: saoPauloImg,
  },
  {
    city: "Rio de Janeiro",
    neighborhood: "Barra da Tijuca",
    address: "Av. das Américas, 3500 - Bloco 7 / Sala 108",
    state: "RJ",
    image: barraTijucaImg,
  },
  {
    city: "Rio de Janeiro",
    neighborhood: "Petrópolis",
    address: "R. Dr. Alencar Lima, 35 - Sala 801",
    state: "RJ",
    image: petropolisImg,
  },
];
