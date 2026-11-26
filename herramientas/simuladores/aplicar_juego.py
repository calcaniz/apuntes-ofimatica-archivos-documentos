"""Inserta (o actualiza) el módulo de juego (juego.js) en los simuladores de Ofimática.

- core.html (Writer, UP01-UP02): después hay que ejecutar build.py.
- HTML de docs/assets/up03 y up04: se modifican directamente.
Es idempotente: el módulo va entre marcadores y se sustituye si ya estaba.
La consola de la fotocopiadora y el centro de impresión tienen su propio sistema de puntos y no se tocan.
Uso:  python aplicar_juego.py
"""
import pathlib, re

src = pathlib.Path(__file__).parent
docs = src.parent.parent / "docs" / "assets"
INI, FIN = "/*@@JUEGO-INI@@*/", "/*@@JUEGO-FIN@@*/"
modulo = INI + "\n" + (src / "juego.js").read_text(encoding="utf-8") + FIN + "\n"
EXCLUIR = {"consola-fotocopiadora.html", "centro-impresion.html"}

def rep(s, a, b, obligatorio=True):
    if a not in s:
        if obligatorio:
            raise SystemExit("no encontrado: " + a[:70])
        return s
    return s.replace(a, b)

def aplicar(s, nombre):
    # 1. quita una versión anterior del módulo
    s = re.sub(re.escape(INI) + r".*?" + re.escape(FIN) + r"\n?", "", s, flags=re.S)
    # 2. lo inserta justo antes del arranque
    if "arrancarRegistro();\ninit();" in s:
        s = s.replace("arrancarRegistro();\ninit();", modulo + "arrancarRegistro();\ninit();", 1)
    elif "\ninit();\n})();" in s:
        s = s.replace("\ninit();\n})();", "\n" + modulo + "init();\n})();", 1)
    else:
        raise SystemExit("sin punto de arranque: " + nombre)
    # 3. textos de estrellas: «N de M»
    s = s.replace("numEst()+'</b> estrellas", "numEst()+' de '+maxEst()+'</b> estrellas")
    s = s.replace("numEst()+' de '+maxEst()+' de '+maxEst()+'</b> estrellas", "numEst()+' de '+maxEst()+'</b> estrellas")
    s = s.replace('title="Estrellas por acertar a la primera"', 'title="Cada paso empieza con 3 estrellas y cada fallo resta una"')
    # 4. informes PDF
    s = s.replace('"Estrellas conseguidas: "+Object.keys(o.est).length', '"Estrellas conseguidas: "+numEst()+" de "+maxEst()')
    s = s.replace('"Estrellas en la ficha: "+Object.keys(o.est).filter(esFicha).length', '"Estrellas en la ficha: "+numEst()+" de "+maxEst()')
    s = s.replace('var est=Object.keys(o.est).filter(function(k){return !esFicha(k);}).length;', 'var est=numEst()+" de "+maxEst();')
    viejo = '" · Fallos: "+(r.f[k]||0)+" · "+(r.ok[k]'
    if "function recorrido(t,lista,modo,o)" in s:
        s = s.replace(viejo, '" · Fallos: "+(r.f[k]||0)+" · Estrellas: "+estDe(o,modo,k)+"/"+EST_PASO+" · "+(r.ok[k]')
    else:
        s = s.replace(viejo, '" · Fallos: "+(r.f[k]||0)+" · Estrellas: "+estDe(o,"practica",k)+"/"+EST_PASO+" · "+(r.ok[k]')
    s = s.replace('" · Tiempo: "+mmss(rf.t[k]),10);', '" · Tiempo: "+mmss(rf.t[k])+" · Estrellas: "+estDe(o,"ficha",k)+"/"+EST_PASO,10);')
    return s

core = src / "core.html"
core.write_text(aplicar(core.read_text(encoding="utf-8"), "core.html"), encoding="utf-8", newline="\n")
print("ok core.html (ejecuta build.py)")
for up in ("up03", "up04"):
    for f in sorted((docs / up).glob("*.html")):
        if f.name in EXCLUIR:
            continue
        raw = f.read_bytes().decode("utf-8")
        crlf = "\r\n" in raw
        nuevo = aplicar(raw.replace("\r\n", "\n"), f.name)
        if crlf:
            nuevo = nuevo.replace("\n", "\r\n")
        f.write_text(nuevo, encoding="utf-8", newline="")
        print("ok", up + "/" + f.name)
