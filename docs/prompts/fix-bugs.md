# Prompt: Corrigir Bugs

Use ao receber reporte de bug do cliente ou ao encontrar problema no código.

---

```
Encontrei o seguinte bug neste projeto:

[DESCREVA O BUG AQUI]
- O que deveria acontecer: [descreva]
- O que está acontecendo: [descreva]
- Em qual dispositivo/browser: [ex: iPhone 14 / Chrome mobile]
- Em qual seção/componente: [ex: seção de Unidades / Navbar mobile]

Passos para reproduzir:
1. [passo 1]
2. [passo 2]
3. [resultado incorreto]

Por favor:
1. Identifique a causa raiz do bug (não apenas o sintoma)
2. Mostre o trecho de código com problema
3. Aplique a correção
4. Explique em 1–2 frases o que foi corrigido e por quê estava errado
5. Verifique se a correção não quebra outros componentes relacionados
6. Rodar `npm run build` para confirmar que não gerou novos erros
```

---

## Bugs Comuns e Soluções Rápidas

### Build falha com erro de TypeScript
```
Revise todos os erros de TypeScript reportados pelo `npm run build`.
Para cada erro: mostre o arquivo, linha, erro, e aplique a correção.
Não use `as any` como solução — resolva o tipo corretamente.
```

### Imagem não aparece
```
A imagem [nome do arquivo] não está aparecendo no card de [componente].
Verifique:
1. Se o arquivo existe em src/assets/images/
2. Se o import está correto no arquivo que usa
3. Se o caminho no src ou no import está correto
4. Se o objeto/array referencia a variável importada (não uma string)
Corrija o problema e confirme com `npm run build`.
```

### Layout quebrado no mobile
```
O layout da seção [nome] está quebrado em mobile (< 640px).
Problema visual: [descreva — ex: texto saindo da tela, botão cortado, imagem distorcida]
Verifique as classes Tailwind responsivas (sm:, md:, lg:) no componente.
Aplique correção sem alterar o layout desktop.
Teste nos breakpoints 375px, 390px e 768px.
```

### Link WhatsApp não abre
```
O link WhatsApp em [localização] não está abrindo corretamente.
Verifique:
1. Se WHATSAPP_URL em src/lib/site.ts está correto (formato: https://wa.me/55DDDNUMERO)
2. Se o componente importa e usa WHATSAPP_URL
3. Se o <a> tem target="_blank" e rel="noopener noreferrer"
Corrija e confirme.
```
