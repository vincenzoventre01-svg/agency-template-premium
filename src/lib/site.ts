import harmonizacaoImg from "@/assets/images/harmonizacao.jpg";
import toxinaImg from "@/assets/images/toxina.jpg";
import criolipoliseImg from "@/assets/images/criolipolise.jpg";
import bioestimulador1Img from "@/assets/images/bioestimulador1.jpg";
import bioestimulador2Img from "@/assets/images/bioestimulador2.jpg";
import bioestimulador3Img from "@/assets/images/bioestimulador3.jpg";
import comboCuidadoImg from "@/assets/images/combo-cuidado.png";
import preenchimentoImg from "@/assets/images/preenchimento.jpg";
import ultraformerImg from "@/assets/images/ultraformer.jpg";
import botoxImg from "@/assets/images/botox.jpg";
import badgeImg from "@/assets/images/badge.png";

export const WHATSAPP_PHONE = "5551993345221";
export const WHATSAPP_TEXT = encodeURIComponent(
  "Olá! Vim pelo site da Huff Life e gostaria de agendar uma avaliação gratuita."
);
export const WHATSAPP_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${WHATSAPP_TEXT}`;
export const PHONE_DISPLAY = "(51) 99334-5221";

export const IMG = {
  harmonizacao: harmonizacaoImg,
  toxina: toxinaImg,
  criolipolise: criolipoliseImg,
  bioestimulador1: bioestimulador1Img,
  bioestimulador2: bioestimulador2Img,
  bioestimulador3: bioestimulador3Img,
  comboCuidado: comboCuidadoImg,
  preenchimento: preenchimentoImg,
  ultraformer: ultraformerImg,
  botox: botoxImg,
  badge: badgeImg,
};
