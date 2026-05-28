# Prompt: Preparar Deploy

Use imediatamente antes de fazer push final para produção.

---

```
Prepare este projeto para deploy em produção. Verifique e corrija tudo.

1. VARIÁVEIS E DADOS
- Verificar src/lib/site.ts: todos os valores são reais (não placeholder)?
- Verificar se WHATSAPP_URL tem número real com DDI +55
- Verificar se há qualquer texto "Lorem ipsum", "Teste", "TODO", "FIXME" no código
- Verificar se há qualquer URL de desenvolvimento (localhost, ngrok) hardcoded

2. BUILD DE PRODUÇÃO
- Rodar `npm run build`
- Confirmar que build passa sem erros e sem warnings
- Reportar tamanho do bundle JS e CSS

3. index.html — SEO e Meta Tags
Verificar se contém:
- <title> com nome da empresa e palavra-chave
- <meta name="description"> com texto real
- <meta property="og:title"> preenchido
- <meta property="og:description"> preenchido  
- <meta property="og:image"> com URL válida (ou caminho de imagem)
- <meta property="og:url"> com domínio real
- <link rel="canonical"> com domínio real
- <html lang="pt-BR">
- Schema JSON-LD com LocalBusiness (nome, endereço, telefone, URL)

4. SEGURANÇA
- Verificar se não há console.log com dados sensíveis
- Verificar se não há chaves de API expostas no código frontend
- Verificar se todos os links externos têm rel="noopener noreferrer"

5. ARQUIVOS DESNECESSÁRIOS
- Verificar se há arquivos de teste, mock, ou desenvolvimento na pasta src/
- Verificar se não há imagens de placeholder na pasta assets/

6. CHECKLIST FINAL
Após cada verificação, confirmar:
[ ] Build limpo
[ ] Dados reais do cliente
[ ] SEO configurado
[ ] Sem dados sensíveis
[ ] Sem placeholders visíveis

Ao final, fazer o resumo: "Pronto para deploy" ou listar o que ainda precisa ser corrigido.
```
