# Programas que el trazador del laboratorio muestra paso a paso.
# Cada uno se ejecuta de verdad con herramientas/trazar.py, que guarda en
# js/trazas.js cada línea ejecutada con sus variables y lo impreso hasta ahí.
# Para agregar uno: sumar una entrada acá y volver a correr
#   python3 herramientas/trazar.py

PROGRAMAS = {

# ---------------- Variables y tipos ----------------
'division': ('División entera y resto', '''a = 7
b = 2
print(a // b, a % b, a / b)'''),

'str-por-int': ('Texto por número', '''x = "3"
y = x * 2
z = int(x) * 2
print(y, z)'''),

'alias-lista': ('Dos nombres, una lista', '''a = [1, 2]
b = a
b.append(3)
print(a, a is b)'''),

# ---------------- Estructuras de control ----------------
'range-paso': ('range con paso', '''for i in range(1, 10, 3):
    print(i)'''),

'while-suma': ('while que acumula', '''n = 0
s = 0
while s < 10:
    n += 1
    s += n
print(n, s)'''),

'pares-impares': ('Contar pares e impares', '''numeros = [3, 8, 5, 6, 10, 1]
pares = 0
impares = 0
for x in numeros:
    if x % 2 == 0:
        pares += 1
    else:
        impares += 1
print(pares, impares)'''),

'break-continue': ('break y continue', '''for i in range(10):
    if i % 3 == 0:
        continue
    if i > 7:
        break
    print(i, end=" ")'''),

'ciclos-anidados': ('Ciclos anidados', '''total = 0
for i in range(3):
    for j in range(i):
        total += 1
print(total)'''),

'elif-nota': ('if, elif, else', '''nota = 4.5
if nota >= 6:
    print("Excelente")
elif nota >= 4:
    print("Aprobado")
else:
    print("Reprobado")'''),

# ---------------- Listas ----------------
'lista-metodos': ('append, insert y pop', '''L = [5, 3, 8]
L.append(1)
L.insert(1, 9)
x = L.pop()
print(L, x)'''),

'slicing': ('Rebanadas', '''L = [0, 1, 2, 3, 4, 5]
print(L[1:4], L[::-1][:2], L[-2])'''),

'max-promedio': ('Máximo y promedio a mano', '''notas = [5.5, 6.0, 4.0, 7.0]
mayor = notas[0]
suma = 0
for n in notas:
    if n > mayor:
        mayor = n
    suma += n
print(mayor, suma / len(notas))'''),

'comprension': ('Lista por comprensión', '''cuadrados = [x ** 2 for x in range(5) if x % 2 == 1]
print(cuadrados)'''),

'sort-sorted': ('sort y sorted', '''L = [3, 1, 2]
L2 = sorted(L)
L.sort(reverse=True)
print(L, L2)'''),

# ---------------- Diccionarios, tuplas y sets ----------------
'dic-basico': ('Diccionario: insertar y actualizar', '''d = {"a": 1}
d["b"] = 2
d["a"] += 5
print(d, d.get("c", 0))'''),

'contar-letras': ('Contar letras con un diccionario', '''texto = "banana"
conteo = {}
for letra in texto:
    conteo[letra] = conteo.get(letra, 0) + 1
print(conteo)'''),

'sets': ('Operaciones de conjuntos', '''A = {1, 2, 3}
B = {2, 3, 4}
print(A & B, A - B, len(A | B))'''),

'tuplas': ('Desempaquetar una tupla', '''t = (1, 2, 3)
a, b, c = t
print(b, t[-1], len(t))'''),

'ramos-comun': ('Ramos en común', '''alumnos = {
    "Ana": {"Cálculo", "Física"},
    "Luis": {"Física", "Química"},
}
comun = alumnos["Ana"] & alumnos["Luis"]
print(comun)'''),

# ---------------- Strings ----------------
'string-indices': ('Índices y métodos de strings', '''s = "Programar"
print(s[0], s[-3:], s.upper()[:3], len(s))'''),

'split-join': ('split y join', '''palabras = "hola mundo cruel".split()
print(len(palabras), "-".join(palabras))'''),

'vocales': ('Contar vocales', '''c = 0
for letra in "Murcielago":
    if letra.lower() in "aeiou":
        c += 1
print(c)'''),

'fstring': ('f-strings', '''nombre = "Ana"
n = 3
print(f"{nombre} tiene {n * 2} ramos")'''),

# ---------------- Funciones ----------------
'defecto': ('Parámetros por defecto', '''def area(b, h=2):
    return b * h / 2

print(area(4), area(4, 5))'''),

'alcance': ('Variables locales y globales', '''x = 5

def f():
    x = 10
    return x

print(f(), x)'''),

'return-print': ('print no es return', '''def doble(a):
    print(a * 2)

r = doble(3)
print(r)'''),

'mutar-lista': ('Una función que cambia una lista', '''def agregar_cero(L):
    L.append(0)

M = [1]
agregar_cero(M)
print(M)'''),

# ---------------- Recursión ----------------
'potencia': ('Potencia recursiva', '''def potencia(base, exp):
    if exp == 0:
        return 1
    return base * potencia(base, exp - 1)

print(potencia(2, 5))'''),

'suma-digitos': ('Suma de dígitos recursiva', '''def suma_digitos(n):
    if n < 10:
        return n
    return n % 10 + suma_digitos(n // 10)

print(suma_digitos(4729))'''),

'suma-hasta': ('Suma recursiva hasta n', '''def f(n):
    if n == 0:
        return 0
    return f(n - 1) + n

print(f(4))'''),

# ---------------- Módulos y archivos ----------------
'math': ('Usar un módulo', '''import math

print(math.sqrt(16), math.floor(2.7))'''),

'archivo-notas': ('Escribir y leer un archivo', '''with open("notas.txt", "w") as f:
    f.write("5.5\\n6.2\\n")

total = 0
with open("notas.txt") as f:
    for linea in f:
        total += float(linea)
print(round(total, 1))'''),

'csv-linea': ('Partir una línea de datos', '''linea = "Ana;6.5;Física"
partes = linea.split(";")
nota = float(partes[1]) + 0.5
print(partes[0], nota)'''),

# ---------------- Excepciones y POO ----------------
'try-finally': ('try, except y finally', '''try:
    x = int("3a")
    print("listo")
except ValueError:
    print("no es número")
finally:
    print("fin")'''),

'try-else': ('try, except y else', '''try:
    print(10 / 0)
except ZeroDivisionError:
    print("cero")
else:
    print("ok")'''),

'reintento': ('Pedir un número válido', '''entradas = ["abc", "-2", "7"]
i = 0
while True:
    texto = entradas[i]
    i += 1
    try:
        n = int(texto)
        if n < 0:
            raise ValueError
        break
    except ValueError:
        print("inválido")
print(n)'''),

'clase-cuenta': ('Una clase Cuenta', '''class Cuenta:
    def __init__(self, saldo=0):
        self.saldo = saldo

    def depositar(self, monto):
        self.saldo += monto

    def girar(self, monto):
        if monto > self.saldo:
            return False
        self.saldo -= monto
        return True

c = Cuenta(100)
c.depositar(50)
ok = c.girar(200)
print(c.saldo, ok)'''),

'herencia': ('Herencia', '''class Animal:
    def sonido(self):
        return "..."

class Perro(Animal):
    def sonido(self):
        return "guau"

a = Animal()
p = Perro()
print(a.sonido(), p.sonido())'''),
}
