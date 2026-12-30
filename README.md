# Portfólio — Rian Oliveira

Site de portfólio pessoal em **HTML, CSS e JavaScript puro**, com dados e projetos reais do GitHub [`rianolivera1738com-cmd`](https://github.com/rianolivera1738com-cmd).

## Estrutura

- `index.html` — estrutura e conteúdo do portfólio
- `styles.css` — tema escuro/claro, layout responsivo e componentes
- `script.js` — filtros de projeto, modal de detalhes técnicos, copiar e-mail, tema e menu mobile
- `assets/` — avatar pixel art, banner terminal e topologia Cisco Packet Tracer (salvos localmente)

## Como visualizar localmente

Você pode abrir `index.html` direto no navegador ou subir um servidor local rápido:

```bash
cd /home/rian/Projetos/portfolio
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como publicar de graça no GitHub Pages

1. Crie um repositório no GitHub chamado `portfolio` (ou `rianolivera1738com-cmd.github.io` para ficar direto no seu domínio).
2. Envie os arquivos desta pasta:
   ```bash
   git init
   git add .
   git commit -m "Adiciona portfólio pessoal"
   git branch -M main
   git remote add origin https://github.com/rianolivera1738com-cmd/portfolio.git
   git push -u origin main
   ```
3. No GitHub, vá em **Settings → Pages → Source**, selecione `Deploy from a branch`, branch `main` e pasta `/ (root)`.
