"""Krok budowania: zabezpieczenie przycisków (patrz src/straz.js).
1. onclick="…" i podobne atrybuty stają się data-onclick="…" — przeglądarka nie wykonuje ich jako kodu.
2. Ze źródeł powstaje lista dozwolonych poleceń: HT (kształt → gotowa funkcja) i HF (funkcje, które wolno wywołać).
3. Polityka CSP: skrypty tylko własne, wskazane skrótem SHA-256 — bez 'unsafe-inline'.
Gdy polecenia nie da się rozebrać, budowanie przerywa się z opisem (lepiej teraz niż martwy przycisk u gracza)."""
import re, hashlib, base64, html as H
EV = 'click|change|input|dragstart|dragover|dragleave|drop|focus|error'
PH = '\ue000'  # miejsce wstawianej wartości ${…}
TOK = re.compile(r"\s+|(?P<v>'(?:[^'\\]|\\.)*'|\"(?:[^\"\\]|\\.)*\"|(?:\d+(?:\.\d+)?(?:e[+-]?\d+)?|\.\d+)(?![\w$])|" + PH + r"+)|(?P<i>[A-Za-z_$][\w$]*)|(?P<p>===|!==|=>|==|!=|<=|>=|&&|\|\||\+\+|--|\+=|-=|[()\[\]{}.,;:?=<>!+\-*/%])", re.S)
OPB = re.compile(r"^(?:[(,=?:;{\[+!<>*/%-]|&&|\|\||===?|!==?|=>|[<>]=|return)$")


def norm(h):
    r = ''; dep = 0; k = 0
    while k < len(h):
        if h.startswith('${', k):
            if dep == 0: r += PH
            dep += 1; k += 2; continue
        if dep:
            if h[k] == '{': dep += 1
            elif h[k] == '}': dep -= 1
            k += 1; continue
        r += h[k]; k += 1
    return r


def raw_handlers(s):
    for m in re.finditer(r'(?<![\w.$-])data-on(' + EV + r')=(\\?["\'])', s):
        q = m.group(2); j = k = m.end(); dep = 0
        while k < len(s) and k - j < 1500:
            if s.startswith('${', k): dep += 1; k += 2; continue
            if dep and s[k] == '{': dep += 1
            elif dep and s[k] == '}': dep -= 1
            elif not dep and s.startswith(q, k): break
            k += 1
        yield m.group(1), s[j:k], s[max(0, m.start() - 60):m.start()]


def tokens(code):
    """→ (lista tokenów, liczba wartości) albo None, gdy wstawka ${…} jest kodem, a nie wartością."""
    T = []; i = 0
    while i < len(code):
        m = TOK.match(code, i)
        if not m: return None
        i = m.end()
        if m.group('v') is not None:
            v = m.group('v')
            if v[0] == PH:
                if len(v) > 1: return None
                nxt = code[i:].lstrip()[:1]
                if (T and T[-1] == '.') or not (T and OPB.match(T[-1])) or T[-1] in ';{' or nxt in ('(', '.', '=') and not code[i:].lstrip().startswith('==') or nxt == PH: return None
            elif v[0] not in '\'"' and T and T[-1] == '-' and (len(T) == 1 or OPB.match(T[-2])): T.pop()
            T.append('V')
        elif m.group('i'): T.append('V' if m.group('i') in ('true', 'false', 'null', 'undefined') else m.group('i'))
        elif m.group('p'): T.append(m.group('p'))
    while T and T[-1] == ';': T.pop()
    # 'tekst '+x+' tekst' (sklejanie w zwykłych apostrofach) to jeden tekst
    return T


def compile_(T):
    n = 0; o = []
    for t in T:
        if t == 'V': o.append('v[%d]' % n); n += 1
        else: o.append(t)
    s = ' '.join(o)
    return re.sub(r' ?([()\[\]{},;.?:]) ?', r'\1', s)


def apply(html, seen):
    html = re.sub(r'(?<![\w.$-])on(' + EV + r')(?==\\?["\'])', r'data-on\1', html)
    html = re.sub(r'\[on(' + EV + r')(?=[\]*^~|$=])', r'[data-on\1', html)
    left = re.findall(r'.{0,60}(?<![\w.$-])on[a-z]+=\\?["\'].{0,40}', html)
    if left: raise SystemExit('Atrybut zdarzenia spoza listy straz_build.EV: ' + left[0])
    shapes = {}; skip = []; names = set()
    for ev, raw, before in raw_handlers(html):
        if '\\(' in raw or '[^' in raw: continue  # fragment wyrażenia regularnego, nie przycisk
        code = H.unescape(norm(raw)).replace("\\'", "'").replace('\\"', '"')
        names.update(re.findall(r'(?<![\w.$])([A-Za-z_$][\w$]*)\(', raw))
        T = tokens(code)
        if T is None: skip.append(raw); continue
        if T: shapes.setdefault(' '.join(T), compile_(T))
    # funkcje wywoływane z poleceń podawanych jako teksty: 'go(…)', "ui.x=1;openCard(…)", nazwy funkcji przekazywane do wspólnych kontrolek
    F = set(seen)
    for m in re.finditer(r"['\"`;{}>]\s*([A-Za-z_$][\w$]*)\(", html): names.add(m.group(1))
    for m in re.finditer(r"['\"`]([A-Za-z_$][\w$]*)['\"`]", html): names.add(m.group(1))
    HF = sorted(x for x in F & names if not re.match(r'h[A-Z]\w*$', x) and x not in BAN)
    import json
    body = ','.join(json.dumps(k, ensure_ascii=False) + ':function(event,v){' + c + '}' for k, c in sorted(shapes.items()))
    assert html.count('/*HSHAPES*/') == 1 and html.count('/*HFUNCS*/[]') == 1
    html = html.replace('/*HSHAPES*/', body, 1).replace('/*HFUNCS*/[]', json.dumps(HF), 1)
    hs = []
    for m in re.finditer(r'<script>(.*?)</script>', html, re.S):
        hs.append("'sha256-" + base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode() + "'")
    assert len(hs) == html.count('<script'), 'nieoczekiwany znacznik <script'
    old = "script-src 'self' 'unsafe-inline'"
    assert html.count(old) == 1
    html = html.replace(old, "script-src 'self' " + ' '.join(hs), 1)
    print('straż przycisków: %d kształtów, %d funkcji, %d poleceń składanych w trakcie gry' % (len(shapes), len(HF), len(skip)))
    apply.skip = skip; apply.HF = HF
    return html


# funkcje, których nie wolno wywołać z polecenia składanego (zapis surowych danych, wykonywanie poleceń)
BAN = {'loadObj', 'stSet', 'stDel', 'stLsSet', 'stFlush', 'deskWrite', 'sanSave', 'sanStr', 'vmBoot'}
