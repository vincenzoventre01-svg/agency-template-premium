# Sistema de Agência: Replicando Este Projeto para Novos Clientes

## A Ideia Central

Este projeto (Huff Life) é agora seu **template de referência**. Todo próximo cliente parte daqui — não do zero, não do Lovable puro, não de um template genérico. Parte de um projeto que já foi refinado, otimizado para mobile, com SEO estruturado, e entregue com qualidade premium.

---

## Como Usar Este Projeto Como Base

### Opção A — Fork para novo cliente (recomendado)

```bash
# No GitHub, duplicar o repositório
# Repositório → Settings → "Use this template" (se virar template)
# Ou manualmente:

git clone https://github.com/seu-usuario/premium-beauty-makeover novo-cliente-nome
cd novo-cliente-nome
git remote set-url origin https://github.com/seu-usuario/novo-cliente-nome
git push -u origin main
```

### Opção B — Branch por cliente (projetos similares)

```bash
git checkout -b cliente/nome-da-empresa
# Fazer todas as customizações nesta branch
# Não mergear de volta para main
```

---

## O Que Personalizar Por Cliente (e Só Isso)

### 1. `src/lib/site.ts` — Dados centralizados

Este arquivo é o único lugar onde ficam os dados variáveis entre clientes:

```ts
export const CLINIC_NAME = "Nome da Empresa";
export const CLINIC_TAGLINE = "Slogan ou proposta de valor";
export const WHATSAPP_URL = "https://wa.me/55DDDNUMERO";
export const INSTAGRAM_URL = "https://instagram.com/perfil";
export const GOOGLE_MAPS_URL = "https://maps.google.com/...";
```

### 2. `src/index.css` — Paleta de cores

As variáveis CSS controlam toda a identidade visual:

```css
--primary: 216 78% 20%;       /* Cor principal (fundo escuro) */
--gold: 212 92% 48%;           /* Cor de destaque/acento */
--gold-light: 205 95% 62%;     /* Variação clara do acento */
--gold-dark: 218 85% 32%;      /* Variação escura do acento */
```

Para trocar de azul para verde (ex: clínica veterinária):
```css
--primary: 158 64% 18%;        /* Verde escuro */
--gold: 142 71% 45%;            /* Verde médio */
```

### 3. `index.html` — SEO do cliente

Trocar: title, description, og:title, og:description, og:image, og:url, canonical, e o JSON-LD schema.

### 4. `src/assets/images/` — Fotos do cliente

Substituir as fotos da Huff Life pelas fotos reais do novo cliente.
- Manter mesma estrutura de pastas
- Manter nomes descritivos
- Comprimir antes de adicionar (squoosh.app)

### 5. Conteúdo das seções

Atualizar textos em cada componente. Os componentes que precisam de edição por cliente:
- `Hero.tsx` — título, subtítulo, CTAs
- `Procedures.tsx` — lista de serviços/procedimentos
- `Differentials.tsx` — diferenciais da empresa
- `Testimonials.tsx` — depoimentos reais
- `Location.tsx` ou componente equivalente — endereços
- `FAQ.tsx` — dúvidas específicas do segmento
- `Footer.tsx` — dados de contato, CNPJ, endereço

---

## Estrutura Modular por Segmento

Este template foi criado para estética/saúde. Para outros segmentos, adapte:

### Barbearia
- Seção "Cortes" (galeria de serviços) no lugar de "Procedimentos"
- Seção "Barbeiros" (equipe) no lugar de "Diferenciais"
- Cores: preto + dourado, ou verde escuro + bege
- Remover: "Unidades" (se for 1 local)

### Academia / Personal Trainer
- Seção "Modalidades" em grade visual
- Seção "Transformações" (antes/depois)
- Seção "Planos" com 3 tiers de preço
- Cores: laranja + preto, ou azul + branco

### Consultório / Advogado / Contador
- Tom mais formal, menos emocional
- Seção "Especialidades" no lugar de "Procedimentos"
- Seção "Casos/Conquistas" no lugar de "Resultados"
- Remover popup promocional (inadequado para serviços profissionais liberais)

### Restaurante / Delivery
- Seção "Cardápio" com cards de pratos
- Integração iFood ou link de pedido
- WhatsApp para reservas
- Galeria de fotos do ambiente

---

## Fluxo de Produção para Escalar

### Com 1 site/mês:
- Fazer tudo manualmente com Claude Code
- Tempo por projeto: 8–12h

### Com 3–5 sites/mês:
- Criar `src/lib/site.ts` com TODOS os campos possíveis
- Briefing padronizado (formulário Google Forms)
- Prompt fixo para cada etapa (usar `/docs/prompts/`)
- Contratar 1 designer freelancer para fotos/compressão de imagens

### Com 10+ sites/mês:
- Criar CLI próprio para gerar novo projeto com dados do cliente
- Separar repositório de template (não modificar) dos projetos de clientes
- Criar painel interno com status de cada projeto

---

## Precificação Sugerida por Segmento

| Segmento | Complexidade | Prazo | Preço |
|----------|-------------|-------|-------|
| Clínica / Estética | Alta | 10–14 dias | R$ 3.500–6.000 |
| Barbearia / Salão | Média | 7–10 dias | R$ 2.000–3.500 |
| Academia / Personal | Média-Alta | 10–14 dias | R$ 3.000–5.000 |
| Restaurante | Média | 7–10 dias | R$ 2.500–4.000 |
| Profissional Liberal | Baixa-Média | 5–7 dias | R$ 1.500–3.000 |
| E-commerce simples | Muito Alta | 20–30 dias | R$ 8.000–15.000 |

---

## O Que Este Template Já Entrega de Graça

Cada cliente novo que parte deste template recebe, sem trabalho adicional:

- [x] SEO estruturado (schema, og, canonical)
- [x] Mobile-first com animações suaves
- [x] Performance otimizada (lazy loading, bundle pequeno)
- [x] Popup promocional com controle de sessão
- [x] WhatsApp float sempre visível
- [x] Navbar com scroll behavior e menu mobile
- [x] Acessibilidade básica (aria-labels, reduced-motion)
- [x] Deploy automático via Vercel + GitHub
- [x] TypeScript + ESLint configurados

Isso representa ~4–6h de trabalho que você não precisa refazer em cada projeto.

---

## Checklist para Novo Cliente

```
[ ] Fazer fork/clone do repositório base (este projeto)
[ ] Atualizar src/lib/site.ts com dados reais
[ ] Trocar paleta em src/index.css (--primary, --gold)
[ ] Receber e comprimir fotos do cliente
[ ] Substituir imagens em src/assets/images/
[ ] Atualizar conteúdo de cada seção (Hero, Procedures, etc.)
[ ] Atualizar index.html (SEO, schema)
[ ] Rodar /docs/prompts/review-before-delivery.md
[ ] npm run build (sem erros)
[ ] Testar no mobile (Chrome DevTools, 390px)
[ ] Deploy no Vercel, enviar preview para cliente
[ ] Configurar domínio após aprovação
[ ] Entregar acessos (Vercel, GitHub)
[ ] Coletar depoimento do cliente após 30 dias
```
