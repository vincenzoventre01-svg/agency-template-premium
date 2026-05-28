# Prompt: Melhorar Experiência Mobile Premium

Use após qualquer mudança de layout ou antes da entrega.

---

```
Faça uma revisão focada exclusivamente em experiência mobile premium.
Objetivo: melhorar percepção premium, fluidez e conversão no mobile sem alterar o layout desktop.

Revise e corrija estas 8 áreas:

1. HERO MOBILE
- CTA principal visível sem scroll em 390px (iPhone 14)
- Título não muito grande (max text-4xl no mobile, text-6xl no desktop)
- Espaçamento vertical equilibrado (não muito apertado, não muito vazio)
- Imagens hero com altura adequada para mobile (não cortar rosto em fotos de pessoa)

2. NAVBAR MOBILE
- Botão hamburger com área de toque ≥ 44px (p-2.5 ou maior)
- Menu mobile com animação suave (grid-rows transition, não display:none abrupto)
- Links do menu com py-4 para toque confortável
- Fechar menu automaticamente ao clicar em link

3. SCROLL E CARROSSEL
- Seções com carrossel horizontal: snap-x snap-mandatory, scroll-smooth
- Cards de carrossel com min-w de 80–85% no mobile
- Esconder setas de navegação no mobile (usar scroll por swipe)
- Scrollbar oculta: scrollbar-hide

4. TIPOGRAFIA MOBILE
- Headings principais: text-3xl mobile, text-5xl sm, text-6xl lg
- Body text: text-base (16px) mínimo, não usar text-sm em parágrafos principais
- Leading (line-height): leading-relaxed em parágrafos longos
- Não compactar muita informação em mobile

5. BOTÕES E CTAs
- Todos os botões com padding vertical mínimo py-3.5
- WhatsApp float sempre visível (não esconder label no mobile)
- CTA principal no Hero em largura full no mobile (w-full sm:w-auto)
- Botões secundários com border bem visível

6. PERFORMANCE PERCEBIDA
- Desativar animações pesadas no mobile (blur-3xl: hidden sm:block)
- Animações float: sm:animate-float (não animate-float diretamente)
- fadeInUp com translateY(16px) no mobile, não 24px
- prefers-reduced-motion: adicionar no CSS global

7. ESPAÇAMENTO DE SEÇÕES
- Seções: py-16 md:py-28 (não py-28 em mobile)
- Headers de seção: mb-10 md:mb-14
- Cards: p-5 md:p-6 ou p-6 md:p-8

8. POPUP MOBILE
- Popup: items-end no mobile (bottom-sheet), items-center no sm+
- Painel: rounded-t-2xl sm:rounded-2xl
- Botão fechar: w-10 h-10 (44px mínimo)
- Padding interno: p-6 sm:p-8

IMPORTANTE: não refazer layout, não adicionar novas seções, não remover identidade visual.
Ao final, rodar `npm run build` para confirmar build limpo.
```
