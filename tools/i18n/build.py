#!/usr/bin/env python3
"""Gera as versões traduzidas do site Lunar Neko.

O site original é o português (na raiz). Este script lê as páginas em
português, troca cada texto pela tradução que está em i18n/<idioma>.txt e
grava o resultado em /en/, /es/, /ja/ e /zh/. Também:

  * escreve as tags <link rel="alternate" hreflang> em TODAS as páginas
    (inclusive nas em português), que o script.js usa para montar o seletor
    de idioma e o Google usa para mostrar a versão certa de cada país;
  * ajusta canonical, og:url, og:locale, <html lang> e os caminhos relativos;
  * traduz os textos do JSON-LD (schema.org);
  * gera o sitemap.xml com todas as versões.

Uso (na raiz do repositório):

    python3 tools/i18n/build.py          # gera tudo e lista o que falta traduzir
    python3 tools/i18n/build.py --check  # igual, mas sai com erro se faltar tradução

Como funciona a tradução: cada texto das páginas em português vira um
"segmento" com um código curto (hash do texto). O catálogo i18n/pt.txt
lista todos eles. Cada idioma tem i18n/<idioma>.txt com blocos

    ## código
    texto traduzido (pode ter HTML, como <b> ou <a href="...">)

Uma tradução igual a "=" mantém o texto em português (nomes próprios etc.).
O bloco especial "## notice" é o aviso que entra no lugar de
<!-- i18n:translation-notice --> (termos e privacidade do bot); {pt_url}
vira o endereço da página em português.
Linhas que começam com "# " são comentários.
Se o texto em português mudar, o código muda e o script avisa que a
tradução daquele trecho está faltando; até lá ele aparece em português.
"""
from __future__ import annotations

import datetime
import hashlib
import html
import json
import posixpath
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
I18N = ROOT / "i18n"
SITE = "https://lunarneko.com.br/"

# Páginas traduzidas (caminhos relativos à raiz). A 404 fica só em português.
PAGES = [
    "index.html",
    "lunar-awards.html",
    "projetos/as-coisas-que-nao-dizemos.html",
    "projetos/quando-as-cortinas-se-fecham.html",
    "projetos/a-cavaleira-da-tavola-redonda.html",
    "projetos/ficha-lunar.html",
    "projetos/tsumiki-bot.html",
    "projetos/tsumiki-bot-privacidade.html",
    "projetos/tsumiki-bot-termos.html",
]

SOURCE = {"code": "pt", "dir": "", "html_lang": "pt-BR", "hreflang": "pt-BR", "og": "pt_BR"}
LANGS = [
    {"code": "en", "dir": "en/", "html_lang": "en", "hreflang": "en", "og": "en_US"},
    {"code": "es", "dir": "es/", "html_lang": "es", "hreflang": "es", "og": "es_ES"},
    {"code": "ja", "dir": "ja/", "html_lang": "ja", "hreflang": "ja", "og": "ja_JP"},
    {"code": "zh", "dir": "zh/", "html_lang": "zh-Hans", "hreflang": "zh-Hans", "og": "zh_CN"},
]

# Elementos que quebram um trecho de texto (o texto é traduzido dentro deles).
BLOCK = set("""address article aside blockquote body dd details dialog div dl dt fieldset figcaption
figure footer form h1 h2 h3 h4 h5 h6 head header hr html li main nav ol p pre section table tbody
td tfoot th thead tr ul title summary canvas noscript select option""".split())
# Mídia: nunca entra num trecho de texto (para não copiar <img>/<svg> nas traduções).
MEDIA = {"img", "svg", "video", "iframe", "picture", "audio"}
SKIP = {"script", "style", "svg"}
VOID = set("area base br col embed hr img input link meta param source track wbr".split())
TEXT_ATTRS = ("alt", "title", "aria-label", "placeholder")
META_KEYS = {"description", "og:title", "og:description", "og:image:alt", "twitter:title", "twitter:description"}
# Chaves do JSON-LD que são texto para pessoas.
LD_KEYS = {"description", "disambiguatingDescription", "jobTitle", "genre", "creativeWorkStatus", "applicationSubCategory"}
LD_NAME_TYPES = {"VideoObject", "WebPage", "Country"}  # nesses tipos o "name" também é traduzido

ALT_START, ALT_END = "<!-- i18n:alternates -->", "<!-- /i18n:alternates -->"


def seg_id(text: str) -> str:
    norm = " ".join(text.split())
    return hashlib.sha1(norm.encode("utf-8")).hexdigest()[:8]


# Textos que ficam iguais em todos os idiomas (nomes próprios, marcas).
KEEP = {
    "Lunar Neko", "Lunar Neko Games", "YouTube", "TikTok", "Bilibili", "RedNote", "Niconico", "Discord", "@lunarnekobr", "Game Jolt",
    "Lunar Awards", "Lunar Awards 2026", "Game Lunar Awards 2026", "Tsumiki Bot", "RPG", "VTuber", "Top.gg",
    "R", "A", "I", "II", "III", "Trailer", "contato@lunarneko.com.br",
}


def needs_translation(text: str) -> bool:
    if text.strip() in KEEP:
        return False
    plain = re.sub(r"<[^>]+>", "", text)
    plain = html.unescape(plain)
    if not re.search(r"[^\W\d_]", plain):  # sem letras
        return False
    if re.fullmatch(r"\s*<code>[^<]*</code>\s*", text):  # só um comando, ex. <code>.help</code>
        return False
    return True


# --------------------------------------------------------------------------- parser
class Node:
    __slots__ = ("tag", "attrs", "start", "inner_start", "inner_end", "children", "text", "raw_start")

    def __init__(self, tag, attrs, start, raw_start):
        self.tag, self.attrs, self.start, self.raw_start = tag, dict(attrs), start, raw_start
        self.inner_start = start + len(raw_start)
        self.inner_end = None
        self.children: list[Node] = []
        self.text = False  # tem texto direto (não só espaço)


class Tree(HTMLParser):
    def __init__(self, src: str):
        super().__init__(convert_charrefs=True)
        self.src = src
        self.line_off = [0]
        for m in re.finditer("\n", src):
            self.line_off.append(m.end())
        self.root = Node("#root", [], 0, "")
        self.stack = [self.root]
        self.ld_json: list[tuple[int, int]] = []
        self.feed(src)
        self.close()

    def off(self):
        line, col = self.getpos()
        return self.line_off[line - 1] + col

    def handle_starttag(self, tag, attrs):
        raw = self.get_starttag_text()
        node = Node(tag, attrs, self.off(), raw)
        self.stack[-1].children.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        node = Node(tag, attrs, self.off(), self.get_starttag_text())
        node.inner_end = node.inner_start
        self.stack[-1].children.append(node)

    def handle_endtag(self, tag):
        pos = self.off()
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == tag:
                for n in self.stack[i:]:
                    n.inner_end = pos if n is self.stack[i] else (n.inner_end or pos)
                node = self.stack[i]
                del self.stack[i:]
                if tag == "script" and node.attrs.get("type") == "application/ld+json":
                    self.ld_json.append((node.inner_start, node.inner_end))
                return

    def handle_data(self, data):
        if data.strip():
            self.stack[-1].text = True


def has_text(n: Node) -> bool:
    if n.tag in SKIP:
        return False
    return n.text or any(has_text(c) for c in n.children)


def has_barrier(n: Node) -> bool:
    return any(c.tag in BLOCK or c.tag in MEDIA or c.tag in SKIP or has_barrier(c) for c in n.children)


def collect(src: str):
    """Devolve (trechos, atributos, json-ld). Cada trecho: (início, fim, texto)."""
    tree = Tree(src)
    segs, attrs = [], []

    def add_attrs(n: Node):
        tag_text = n.raw_start
        keys = list(TEXT_ATTRS)
        if n.tag == "meta" and (n.attrs.get("name") in META_KEYS or n.attrs.get("property") in META_KEYS):
            keys.append("content")
        for k in keys:
            m = re.search(r'\s%s\s*=\s*"([^"]*)"' % re.escape(k), tag_text)
            if m and needs_translation(m.group(1)):
                attrs.append((n.start + m.start(1), n.start + m.end(1), m.group(1)))

    def walk(n: Node, in_seg: bool):
        if n.tag in ("script", "style"):
            return
        if not in_seg:
            add_attrs(n)
        if n.tag in SKIP or n.tag == "code":  # <code> sozinho é nome de comando
            return
        # um elemento só com outros elementos dentro (ex.: um menu de links) é dividido em partes menores
        splittable = not n.text and len([c for c in n.children if has_text(c)]) > 1
        if not in_seg and n.tag != "#root" and n.inner_end is not None and has_text(n) and not has_barrier(n) and not splittable:
            inner = src[n.inner_start:n.inner_end]
            lead = len(inner) - len(inner.lstrip())
            text = inner.strip()
            if needs_translation(text):
                s = n.inner_start + lead
                segs.append((s, s + len(text), text))
            in_seg = True
        for c in n.children:
            walk(c, in_seg)

    walk(tree.root, False)
    return segs, attrs, tree.ld_json


def ld_strings(obj, parent_type=None):
    """Lista (caminho, texto) dos textos traduzíveis do JSON-LD."""
    out = []
    if isinstance(obj, dict):
        t = obj.get("@type")
        for k, v in obj.items():
            if k in LD_KEYS or (k == "name" and t in LD_NAME_TYPES):
                if isinstance(v, str):
                    out.append(v)
                elif isinstance(v, list):
                    out += [x for x in v if isinstance(x, str)]
            if isinstance(v, (dict, list)):
                out += ld_strings(v, t)
    elif isinstance(obj, list):
        for x in obj:
            out += ld_strings(x, parent_type)
    return out


def ld_translate(obj, tr):
    if isinstance(obj, dict):
        t = obj.get("@type")
        for k, v in list(obj.items()):
            if k in LD_KEYS or (k == "name" and t in LD_NAME_TYPES):
                if isinstance(v, str):
                    obj[k] = tr(v)
                elif isinstance(v, list):
                    obj[k] = [tr(x) if isinstance(x, str) else x for x in v]
            if isinstance(v, (dict, list)):
                ld_translate(v, tr)
    elif isinstance(obj, list):
        for x in obj:
            ld_translate(x, tr)


# --------------------------------------------------------------------------- catálogo
def load_lang(code: str) -> dict[str, str]:
    path = I18N / f"{code}.txt"
    out: dict[str, str] = {}
    if not path.exists():
        return out
    cur, buf = None, []
    for line in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^## ([0-9a-f]{8}|notice)\s*$", line)
        if m:
            if cur:
                out[cur] = "\n".join(buf).strip()
            cur, buf = m.group(1), []
        elif line.startswith("# ") or line == "#":
            continue  # comentário
        elif cur is not None:
            buf.append(line)
    if cur:
        out[cur] = "\n".join(buf).strip()
    return out


# --------------------------------------------------------------------------- caminhos
def rel_target(page: str, url: str):
    if not url or re.match(r"^(?:[a-z]+:|#|/|data:|\$\{)", url, re.I):
        return None
    path = url.split("#")[0].split("?")[0]
    if not path:
        return None
    return posixpath.normpath(posixpath.join(posixpath.dirname(page), path))


def rewrite_paths(out: str, page: str) -> str:
    """Nas páginas traduzidas (uma pasta abaixo), arquivos que não são páginas
    traduzidas (css, js, imagens) ganham um "../" a mais."""
    def fix(m):
        attr, q, url = m.group(1), m.group(2), m.group(3)
        target = rel_target(page, url)
        if target is None or target in PAGES:
            return m.group(0)
        return f'{attr}={q}../{url}{q}'
    return re.sub(r'\b(href|src|poster)=(["\'])([^"\']*)\2', fix, out)


def alternates_block(page: str, indent: str) -> str:
    lines = [ALT_START]
    for l in [SOURCE] + LANGS:
        lines.append(f'<link rel="alternate" hreflang="{l["hreflang"]}" href="{page_url(l, page)}">')
    lines.append(f'<link rel="alternate" hreflang="x-default" href="{page_url(SOURCE, page)}">')
    lines.append(ALT_END)
    return ("\n" + indent).join(lines)


def page_url(lang: dict, page: str) -> str:
    p = "" if page == "index.html" else page
    return SITE + lang["dir"] + p


def put_alternates(doc: str, page: str) -> str:
    if ALT_START in doc:
        doc = re.sub(r"[ \t]*" + re.escape(ALT_START) + r".*?" + re.escape(ALT_END) + r"\n?", "", doc, flags=re.S)
    m = re.search(r'^([ \t]*)<link rel="canonical"[^>]*>\n', doc, re.M)
    if not m:
        raise SystemExit(f"{page}: sem <link rel=\"canonical\">")
    indent = m.group(1)
    return doc[:m.end()] + indent + alternates_block(page, indent) + "\n" + doc[m.end():]


# --------------------------------------------------------------------------- build
def build(check: bool) -> int:
    catalog: dict[str, tuple[str, set]] = {}
    sources: dict[str, str] = {}

    for page in PAGES:
        path = ROOT / page
        doc = path.read_text(encoding="utf-8")
        new = put_alternates(doc, page)
        if new != doc:
            path.write_text(new, encoding="utf-8")
        sources[page] = new
        segs, attrs, lds = collect(new)
        for _, _, t in segs + attrs:
            catalog.setdefault(seg_id(t), (t, set()))[1].add(page)
        for s, e in lds:
            for t in ld_strings(json.loads(new[s:e])):
                if needs_translation(t):
                    catalog.setdefault(seg_id(t), (t, set()))[1].add(page)

    # catálogo em português (referência para quem traduz)
    I18N.mkdir(exist_ok=True)
    lines = ["# Catálogo gerado por tools/i18n/build.py: NÃO edite à mão.",
             "# Cada bloco é um texto do site em português. Traduções ficam em <idioma>.txt com o mesmo código.", ""]
    for sid, (text, pages) in sorted(catalog.items(), key=lambda kv: (sorted(kv[1][1])[0], kv[0])):
        lines += [f"## {sid}", f"# {', '.join(sorted(pages))}", text, ""]
    (I18N / "pt.txt").write_text("\n".join(lines), encoding="utf-8")

    missing_total = 0
    for lang in LANGS:
        tr_map = load_lang(lang["code"])
        missing: dict[str, str] = {}
        unused = set(tr_map) - set(catalog)

        def tr(text: str) -> str:
            sid = seg_id(text)
            v = tr_map.get(sid)
            if v is None or v == "":
                missing[sid] = text
                return text
            return text if v == "=" else v

        for page in PAGES:
            doc = sources[page]
            segs, attrs, lds = collect(doc)
            reps = [(s, e, tr(t)) for s, e, t in segs]
            reps += [(s, e, tr(t).replace('"', "&quot;")) for s, e, t in attrs]
            for s, e in lds:
                data = json.loads(doc[s:e])
                ld_translate(data, lambda t: tr(t) if needs_translation(t) else t)
                body = "\n" + json.dumps(data, ensure_ascii=False, indent=2) + "\n  "
                reps.append((s, e, body))
            out = doc
            for s, e, v in sorted(reps, key=lambda r: r[0], reverse=True):
                out = out[:s] + v + out[e:]

            out = re.sub(r'<html lang="[^"]*">', f'<html lang="{lang["html_lang"]}">', out, count=1)
            url = page_url(lang, page)
            out = re.sub(r'(<link rel="canonical" href=")[^"]*(")', lambda m: m.group(1) + url + m.group(2), out, count=1)
            out = re.sub(r'(<meta property="og:url" content=")[^"]*(")', lambda m: m.group(1) + url + m.group(2), out, count=1)
            out = re.sub(r'(<meta property="og:locale" content=")[^"]*(")', lambda m: m.group(1) + lang["og"] + m.group(2), out, count=1)
            out = re.sub(r'\s*<meta name="google-site-verification"[^>]*>', "", out)
            out = rewrite_paths(out, page)
            if "notice" in tr_map:
                out = out.replace("<!-- i18n:translation-notice -->", tr_map["notice"].replace("{pt_url}", page_url(SOURCE, page)), 1)

            dest = ROOT / lang["dir"] / page
            dest.parent.mkdir(parents=True, exist_ok=True)
            if not dest.exists() or dest.read_text(encoding="utf-8") != out:
                dest.write_text(out, encoding="utf-8")

        if missing:
            missing_total += len(missing)
            print(f"\n[{lang['code']}] {len(missing)} trecho(s) sem tradução (aparecem em português):")
            for sid, text in missing.items():
                short = " ".join(text.split())
                print(f"  ## {sid}  {short[:110]}")
        if unused - {"notice"}:
            print(f"[{lang['code']}] {len(unused - {'notice'})} tradução(ões) antiga(s) que não são mais usadas: {' '.join(sorted(unused - {'notice'}))}")

    write_sitemap()
    print(f"\nOK: {len(PAGES)} páginas x {len(LANGS)} idiomas, {len(catalog)} trechos no catálogo.")
    return 1 if (check and missing_total) else 0


def write_sitemap():
    path = ROOT / "sitemap.xml"
    old = path.read_text(encoding="utf-8") if path.exists() else ""
    dates = dict(re.findall(r"<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>", old))
    today = datetime.date.today().isoformat()
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for page in PAGES:
        for lang in [SOURCE] + LANGS:
            loc = page_url(lang, page)
            out.append(f"  <url>\n    <loc>{loc}</loc>\n    <lastmod>{dates.get(loc, today)}</lastmod>")
            for l in [SOURCE] + LANGS:
                out.append(f'    <xhtml:link rel="alternate" hreflang="{l["hreflang"]}" href="{page_url(l, page)}"/>')
            out.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{page_url(SOURCE, page)}"/>')
            out.append("  </url>")
    out.append("</urlset>\n")
    path.write_text("\n".join(out), encoding="utf-8")


if __name__ == "__main__":
    sys.exit(build("--check" in sys.argv))
