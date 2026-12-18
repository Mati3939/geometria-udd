"""Ejecuta cada programa de programas.py y guarda su traza en js/trazas.js.

Una traza es la lista de pasos: la línea que se va a ejecutar, las variables
de cada función activa (de afuera hacia adentro) y lo impreso hasta ese
momento. Uso, desde la carpeta taller-programacion:

    python3 herramientas/trazar.py
"""
import io, json, os, sys, tempfile, types
from contextlib import redirect_stdout

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
from programas import PROGRAMAS  # noqa: E402

MAX_PASOS = 300


def mostrar(v):
    if isinstance(v, types.FunctionType):
        return 'función'
    if isinstance(v, type):
        return 'clase ' + v.__name__
    if isinstance(v, types.ModuleType):
        return 'módulo ' + v.__name__
    if isinstance(v, io.IOBase):
        return 'archivo'
    if hasattr(v, '__dict__') and type(v).__module__ == '__main__':
        attrs = ', '.join(f'{k}={mostrar(x)}' for k, x in vars(v).items())
        return f'{type(v).__name__}({attrs})'
    if isinstance(v, set):
        return '{' + ', '.join(sorted(repr(x) for x in v)) + '}' if v else 'set()'
    r = repr(v)
    return r if len(r) <= 80 else r[:77] + '...'


def variables(frame):
    d = frame.f_locals
    return [[k, mostrar(v)] for k, v in d.items()
            if not k.startswith('__') and not (isinstance(v, types.ModuleType) and k == 'builtins')]


def trazar(codigo):
    pasos, salida = [], io.StringIO()

    def pila(frame):
        cuadros = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == '<programa>':
                nombre = 'programa' if f.f_code.co_name == '<module>' else f.f_code.co_name
                cuadros.append({'f': nombre, 'v': variables(f)})
            f = f.f_back
        return list(reversed(cuadros))

    def tracer(frame, evento, arg):
        if frame.f_code.co_filename != '<programa>':
            return tracer
        if frame.f_code.co_name.startswith('<') and frame.f_code.co_name != '<module>':
            return tracer  # comprensiones: se ven como un solo paso
        if evento == 'line' and len(pasos) < MAX_PASOS:
            pasos.append({'l': frame.f_lineno, 'p': pila(frame), 's': salida.getvalue()})
        elif evento == 'return' and frame.f_code.co_name != '<module>' and len(pasos) < MAX_PASOS:
            p = pila(frame)
            p[-1]['r'] = mostrar(arg)
            pasos.append({'l': frame.f_lineno, 'p': p, 's': salida.getvalue(), 'ret': True})
        return tracer

    glob = {'__name__': '__main__'}
    with tempfile.TemporaryDirectory() as tmp:
        antes = os.getcwd()
        os.chdir(tmp)
        try:
            with redirect_stdout(salida):
                sys.settrace(tracer)
                try:
                    exec(compile(codigo, '<programa>', 'exec'), glob)
                finally:
                    sys.settrace(None)
        finally:
            os.chdir(antes)
    final = [[k, mostrar(v)] for k, v in glob.items() if not k.startswith('__') and k != 'builtins']
    pasos.append({'l': 0, 'p': [{'f': 'programa', 'v': final}], 's': salida.getvalue(), 'fin': True})
    return pasos, salida.getvalue()


def main():
    datos = {}
    for clave, (titulo, codigo) in PROGRAMAS.items():
        pasos, salida = trazar(codigo)
        datos[clave] = {'t': titulo, 'c': codigo, 'pasos': pasos, 'salida': salida}
    destino = os.path.join(AQUI, '..', 'js', 'trazas.js')
    with open(destino, 'w', encoding='utf-8') as f:
        f.write('/* Generado por herramientas/trazar.py: no editar a mano. */\n')
        f.write('window.TRAZAS=' + json.dumps(datos, ensure_ascii=False, separators=(',', ':')) + ';\n')
    for clave, d in datos.items():
        print(f'{clave:16} {len(d["pasos"]):3} pasos  salida={d["salida"]!r}')


if __name__ == '__main__':
    main()
