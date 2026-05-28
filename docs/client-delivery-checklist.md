# Checklist de Entrega para Clientes

Use antes de qualquer entrega. Cada item marcado = responsabilidade coberta.

---

## 1. Build e Código

- [ ] `npm run build` roda sem erros e sem warnings
- [ ] Nenhuma variável não usada, nenhum import morto
- [ ] Não há `console.log` esquecido no código
- [ ] TypeScript sem erros (`npm run type-check` ou verificar no VS Code)
- [ ] Todas as rotas/links funcionam (sem 404 interno)

---

## 2. Responsividade

- [ ] Testado em mobile 375px (iPhone SE — menor common screen)
- [ ] Testado em mobile 390px (iPhone 14)
- [ ] Testado em tablet 768px
- [ ] Testado em desktop 1280px
- [ ] Nenhum elemento com overflow horizontal
- [ ] Touch targets ≥ 44px (botões, links de nav)
- [ ] Texto legível sem zoom (mínimo 14px body, 16px preferencial)
- [ ] CTA principal visível above the fold no mobile

---

## 3. SEO Básico

- [ ] `<title>` único e descritivo (< 60 chars)
- [ ] `<meta name="description">` com palavra-chave local (< 155 chars)
- [ ] `<meta property="og:title">` e `og:description` preenchidos
- [ ] `<meta property="og:image">` aponta para imagem real (1200×630px)
- [ ] Schema JSON-LD `LocalBusiness` com nome, endereço, telefone
- [ ] `<html lang="pt-BR">` definido
- [ ] Todos os `<img>` têm `alt` descritivo
- [ ] H1 único por página, H2/H3 em ordem lógica
- [ ] URL canônica definida (`<link rel="canonical">`)

---

## 4. Performance

- [ ] Imagens comprimidas (usar [squoosh.app](https://squoosh.app))
- [ ] Imagens abaixo do fold com `loading="lazy"`
- [ ] Fontes do Google com `display=swap`
- [ ] Nenhuma imagem > 300kb (idealmente < 150kb)
- [ ] Lighthouse Score no Chrome DevTools:
  - Performance ≥ 85
  - Accessibility ≥ 90
  - Best Practices ≥ 90
  - SEO ≥ 90

---

## 5. WhatsApp e CTAs

- [ ] Número WhatsApp correto e com DDI (+55)
- [ ] Link WhatsApp abre corretamente no mobile e desktop
- [ ] Botão flutuante WhatsApp visível em todas as seções
- [ ] Pelo menos 3 CTAs com link WhatsApp na página
- [ ] Texto dos CTAs é específico e urgente (não apenas "Fale conosco")

---

## 6. Domínio e Deploy

- [ ] Vercel deploy funcionando em URL de preview
- [ ] Preview URL enviada ao cliente para aprovação antes do go-live
- [ ] Domínio configurado e propagado (teste com [dnschecker.org](https://dnschecker.org))
- [ ] HTTPS ativo (Vercel faz automaticamente)
- [ ] Redirect www → sem www (ou vice-versa) configurado
- [ ] `robots.txt` não bloqueando indexação

---

## 7. Analytics (se acordado com cliente)

- [ ] Google Analytics 4 instalado e recebendo dados
- [ ] Google Search Console configurado com sitemap
- [ ] Evento de clique no WhatsApp rastreado (opcional mas recomendado)

---

## 8. Imagens

- [ ] Nenhuma imagem de placeholder ou stock genérico visível
- [ ] Fotos do cliente/unidade em todas as seções relevantes
- [ ] Logotipo em alta resolução (ou SVG) presente
- [ ] Sem imagens com copyright não autorizado
- [ ] Fotos de antes/depois têm autorização do cliente (se usadas)

---

## 9. GitHub

- [ ] Repositório privado ou acesso compartilhado com cliente (se acordado)
- [ ] README com instruções básicas de como rodar localmente
- [ ] `.env.example` presente se projeto usar variáveis de ambiente
- [ ] Nenhuma credencial, senha ou chave API no código
- [ ] Branch `main` = código final de produção

---

## 10. Entrega Final

- [ ] Site revisado no celular do próprio cliente (ou screenshot aprovado)
- [ ] Cliente recebeu: URL do site, acesso Vercel, acesso GitHub (se aplicável)
- [ ] Instruções de como solicitar alterações futuras
- [ ] Prazo de suporte pós-entrega definido (ex: 7 dias de ajustes grátis)
- [ ] Nota fiscal / recibo emitido

---

## Score de Entrega

Contar itens marcados:
- **45–50 marcados** → Entrega premium, pode cobrar mais
- **35–44 marcados** → Entrega profissional adequada
- **< 35 marcados** → Não entregar — risco de suporte excessivo
