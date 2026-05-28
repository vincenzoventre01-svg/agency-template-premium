# Prompt: Otimizar Performance

Use antes de entregar ou quando Lighthouse score < 85.

---

```
Otimize a performance deste projeto sem alterar a aparência visual.

Análise e corrija nesta ordem de impacto:

1. IMAGENS (maior impacto)
- Listar todas as imagens em src/assets/
- Identificar imagens > 150kb
- Para cada imagem grande: recomendar compressão (usar squoosh.app com WebP)
- Verificar se imagens abaixo do fold têm loading="lazy" e decoding="async"
- Verificar se a imagem hero (above the fold) NÃO tem loading="lazy" (deve carregar imediatamente)

2. FONTES
- Verificar se Google Fonts usa display=swap no URL
- Verificar se está importando apenas os pesos necessários (não todos os 9 pesos)
- Verificar se há preconnect para fonts.googleapis.com e fonts.gstatic.com no index.html

3. ANIMAÇÕES
- Identificar animações CSS com propriedades custosas (box-shadow animado, filter animado)
- Verificar se animações usam apenas transform e opacity (GPU-accelerated)
- Verificar se há prefers-reduced-motion no CSS global
- Animações pesadas (blur, float): verificar se estão desativadas no mobile

4. JAVASCRIPT
- Verificar se há imports de bibliotecas muito pesadas desnecessárias
- Verificar o output do `npm run build` — se algum chunk > 500kb, investigar

5. HTML/CSS
- Verificar se CSS crítico está inline ou carregando rápido
- Verificar se há estilos não utilizados (Tailwind purge está ativo no build)

6. LIGHTHOUSE
- Rodar `npm run build` e verificar tamanho do bundle
- Listar recomendações para atingir:
  - Performance: ≥ 90
  - Accessibility: ≥ 90
  - Best Practices: ≥ 90
  - SEO: ≥ 95

Para cada problema encontrado: descreva, impacto estimado, e aplique a correção se possível.
Para problemas que requerem compressão manual de imagem: liste o arquivo e tamanho atual.
```
