# Prompt: Revisão Final Antes da Entrega

Cole este prompt no Claude Code antes de qualquer entrega para cliente.

---

```
Faça uma revisão completa deste projeto antes da entrega ao cliente.

Verifique e corrija:

1. BUILD
- Rodar `npm run build` — resolver todos os erros e warnings
- Verificar imports não usados, variáveis mortas, console.log esquecidos

2. DADOS DO CLIENTE
- Confirmar que src/lib/site.ts tem dados reais (não placeholders como "seu nome aqui", "00000-000", "seusite.com")
- Confirmar que todos os links WhatsApp abrem para o número correto
- Confirmar que nenhuma imagem é placeholder genérico

3. SEO
- Verificar index.html: title, meta description, og:title, og:description, og:image
- Verificar se há schema JSON-LD com LocalBusiness
- Verificar se todos os <img> têm atributo alt descritivo
- Verificar se <html lang="pt-BR"> está definido

4. MOBILE
- Verificar se CTA principal aparece acima da dobra em 390px
- Verificar se não há overflow horizontal em nenhum breakpoint
- Verificar touch targets (botões com min 44px de área clicável)

5. PERFORMANCE
- Verificar se imagens abaixo do fold têm loading="lazy"
- Verificar se há imagens grandes (> 300kb) não comprimidas

6. ACESSIBILIDADE
- Verificar se botões têm aria-label quando não têm texto visível
- Verificar se há foco visível nos elementos interativos
- Verificar contraste de texto (branco sobre cores escuras)

Listar tudo que encontrar e corrigir automaticamente o que puder.
Ao final, rodar `npm run build` para confirmar que está limpo.
```
