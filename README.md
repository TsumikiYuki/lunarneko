# Lunar Neko 🌙

Site oficial da **Lunar Neko**, estúdio independente brasileiro de jogos e software.

O site é estático (HTML, CSS e JavaScript puros, sem build) e é publicado pelo **GitHub Pages**.

## Estrutura

```
index.html        página inicial
style.css         estilos de todas as páginas
script.js         céu estrelado, menu, lista de projetos, galeria
projetos/         uma página para cada projeto
assets/           logo, favicon, imagem de prévia e imagens dos projetos
404.html          página de "não encontrado"
```

## Adicionar um projeto

1. Coloque as imagens em `assets/projetos/`.
2. Crie a página do projeto em `projetos/nome-do-projeto.html` (copie uma página existente como base).
3. Adicione o projeto na lista `PROJETOS`, no topo do `script.js`.

## Ver no computador

É só abrir o `index.html` no navegador. Qualquer mudança enviada para a branch `main` é publicada automaticamente.

## Idiomas (PT, EN, ES, JA, ZH)

O português é a versão principal, na raiz. As pastas `en/`, `es/`, `ja/` e `zh/`
são **geradas** — não edite nelas.

1. Edite a página em português normalmente.
2. Rode `python3 tools/i18n/build.py`.
3. Se aparecerem trechos sem tradução, adicione-os em `i18n/<idioma>.txt`
   (o ID de 8 letras aparece no aviso e em `i18n/pt.txt`) e rode de novo.
   `python3 tools/i18n/build.py --check` confere se está tudo traduzido.

O script também atualiza as tags hreflang, canonical/og:url e o `sitemap.xml`.
Textos dos cards de projeto e da interface ficam em `script.js` (`traducoes` e `UI`).
