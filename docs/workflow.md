# Workflow: Lovable → GitHub → VS Code → Claude Code → Vercel

## Visão Geral do Fluxo

```
Lovable (geração)
    ↓
GitHub (versionamento)
    ↓
VS Code + Claude Code (refinamento premium)
    ↓
Vercel (deploy)
    ↓
Cliente (entrega)
```

---

## Quando Usar Cada Ferramenta

### Lovable
**Use para:** Gerar o esqueleto do projeto do zero.
- Criar estrutura React/Vite/Tailwind inicial
- Gerar seções básicas (Hero, Features, CTA, Footer)
- Prototipagem rápida de layout
- Projetos com prazo < 2 dias

**Não use para:** Lógica complexa, integrações, código de produção final.

**Comando chave:** Prompts descritivos com contexto do cliente:
```
Crie uma landing page premium para clínica de estética chamada [NOME].
Cores: azul marinho (#0f2d5e) e dourado (#0ea5e9).
Seções: Hero, Procedimentos, Resultados, Depoimentos, Unidades, FAQ, Footer.
Stack: React + TypeScript + Vite + Tailwind CSS.
```

---

### GitHub
**Use para:** Versionamento, backup, integração com Vercel.
- Commit a cada feature/fix significativo
- Branch `main` = produção
- Conectar ao Vercel para deploy automático

**Comandos principais:**
```bash
git add src/components/Hero.tsx          # arquivos específicos
git commit -m "feat: hero mobile otimizado"
git push origin main                     # deploy automático no Vercel
```

**Convenção de commits:**
```
feat: nova feature
fix: correção de bug
style: ajuste visual sem lógica
perf: otimização de performance
docs: documentação
```

---

### VS Code
**Use para:** Edição manual, navegação de código, debug.
- Inspecionar código gerado pelo Lovable
- Ajustes finos de CSS/Tailwind
- Ver erros TypeScript em tempo real
- Terminal integrado para comandos

**Extensões recomendadas:**
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- GitLens
- Claude Code (extensão oficial)

---

### Claude Code
**Use para:** Refinamento inteligente após geração no Lovable.
- Otimizar para mobile
- Melhorar SEO (meta tags, schema, OG)
- Integrar dados reais do cliente
- Corrigir bugs complexos
- Revisar e melhorar conversão
- Ajustar paleta de cores e identidade visual

**Quando acionar:** Assim que o Lovable gerar o esqueleto e você quiser elevar para nível profissional.

**Modo de uso mais eficaz:**
```
/docs/prompts/review-before-delivery.md  → usar antes da entrega
/docs/prompts/improve-mobile.md          → após qualquer mudança de layout
/docs/prompts/improve-conversion.md      → quando o cliente pedir mais conversão
```

---

### Vercel
**Use para:** Deploy, domínio, preview de branches.
- Deploy automático via push no GitHub
- Preview URLs para mostrar ao cliente antes de ir ao ar
- Configurar domínio customizado
- Analytics básico gratuito

**Fluxo de entrega:**
1. Push para `main` → Vercel faz build automático
2. Vercel URL preview → mostrar ao cliente para aprovação
3. Cliente aprova → configurar domínio customizado
4. Adicionar domínio no DNS do cliente

**Configuração de domínio:**
```
Vercel Dashboard → Project → Settings → Domains
Adicionar: seudominio.com.br
Copiar registros DNS → configurar no provedor do cliente (GoDaddy, Registro.br, etc.)
```

---

## Fluxo Detalhado por Etapa

### Etapa 1 — Briefing (30 min)
- [ ] Nome da empresa, setor, cidade
- [ ] Cores da marca (ou deixar Claude Code sugerir)
- [ ] Procedimentos/serviços oferecidos
- [ ] Fotos reais (solicitar ao cliente)
- [ ] Link do site atual (se existir)
- [ ] Número WhatsApp para CTAs
- [ ] Texto do Google Meu Negócio (depoimentos reais)

### Etapa 2 — Geração no Lovable (1–2h)
- Criar projeto com prompt completo
- Iterar até estrutura de seções aprovada
- Exportar/sincronizar para GitHub

### Etapa 3 — Refinamento no Claude Code (2–4h)
- Colar `src/lib/site.ts` com dados reais do cliente
- Trocar imagens genéricas por fotos reais
- Otimizar mobile (usar prompt `/docs/prompts/improve-mobile.md`)
- Revisar SEO (meta title, description, schema JSON-LD)
- Revisar conversão (usar prompt `/docs/prompts/improve-conversion.md`)

### Etapa 4 — QA e Entrega (1h)
- Rodar checklist `/docs/client-delivery-checklist.md`
- `npm run build` sem erros
- Testar no celular (Chrome DevTools → iPhone 12 Pro)
- Push → Vercel deploy → link preview para cliente

### Etapa 5 — Go Live
- Cliente aprova preview
- Configurar domínio
- Configurar Google Analytics (opcional)
- Entregar acesso ao painel Vercel

---

## Boas Práticas

**Organização do projeto:**
```
src/
  lib/site.ts         ← todas as variáveis do cliente (nome, tel, endereço, URL)
  assets/images/      ← fotos reais do cliente (otimizadas)
  components/         ← componentes por seção
docs/                 ← esta pasta
```

**Centralizar dados do cliente em `src/lib/site.ts`:**
```ts
export const CLINIC_NAME = "Huff Life";
export const WHATSAPP_URL = "https://wa.me/55...";
export const INSTAGRAM_URL = "https://instagram.com/...";
// Alterar apenas este arquivo para cada novo cliente
```

**Performance:**
- Imagens: comprimir com [squoosh.app](https://squoosh.app) antes de importar
- Lazy loading: `loading="lazy"` em imagens abaixo do fold
- Build sempre antes de entregar: `npm run build`

**Reuso:**
- Nunca deletar o repositório do cliente após entrega
- Guardar os prompts usados em `/docs/prompts/`
- Este projeto vira template para o próximo (ver `/docs/agency-system.md`)
