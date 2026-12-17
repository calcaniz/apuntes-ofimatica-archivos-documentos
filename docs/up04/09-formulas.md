# Fórmulas y operadores

![Fórmulas y operadores](../assets/up04/formula-anatomia.svg)

Una **fórmula** es una expresión que realiza un cálculo. En Calc, todas las fórmulas comienzan por el signo igual (`=`).

Ejemplos:

```text
=2+3
=10-4
=6*5
=20/4
```

Los operadores principales son:

| Operación { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Operador { .table-content .table-bg-principal .table-cl-secundario } | Ejemplo { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|:---:|---|
| Suma { .table-cl-secundario .table-text-bold } | `+` | `=B2+C2` |
| Resta { .table-cl-secundario .table-text-bold } | `-` | `=F2-C2` |
| Multiplicación { .table-cl-secundario .table-text-bold } | `*` | `=B2*C2` |
| División { .table-cl-secundario .table-text-bold } | `/` | `=C2/D2` |
| Potencia { .table-cl-secundario .table-text-bold } | `^` | `=B2^2` |

## Utilizar referencias

Aunque podemos escribir `=2*10`, normalmente utilizaremos las referencias de las celdas:

```text
=B2*C2
```

Si `B2` contiene el precio y `C2` las unidades, la fórmula calcula el importe. Cuando cambie el precio o la cantidad, el resultado se actualizará automáticamente.

!!! ejemplo "Primeros cálculos de la papelería"
    - **Precio de una unidad:** si un paquete cuesta lo que dice `C2` y trae las unidades de `D2`, usamos `=C2/D2`.
    - **Ingresos:** si el precio de venta está en `B2` y las unidades vendidas en `C2`, usamos `=B2*C2`.

## Orden de las operaciones

Calc respeta el orden matemático:

1. paréntesis;
2. potencias;
3. multiplicaciones y divisiones;
4. sumas y restas.

Por eso, estas fórmulas no producen el mismo resultado:

```text
=10+5*2
=(10+5)*2
```

Cuando tengamos dudas, utilizaremos paréntesis.

## Errores frecuentes

- olvidar el signo `=`;
- escribir los decimales con **punto** en lugar de con **coma**;
- utilizar una referencia equivocada;
- dividir entre cero;
- borrar una celda que utiliza una fórmula;
- escribir texto en una celda que debería contener un número.

Algunos errores se reconocen por el mensaje que muestra la celda:

| Mensaje { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Qué significa { .table-content .table-bg-principal .table-cl-secundario } | Qué hacemos { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|---|
| `#VALOR!` | Hay texto donde debería haber un número. | Corregimos el dato. |
| `#DIV/0!` | Dividimos entre cero o entre una celda vacía. | Completamos la celda que falta. |
| `#NOM?` | Calc no reconoce un nombre. | Revisamos cómo está escrita la función. |
| `#REF!` | La fórmula usa una celda que ya no existe. | Volvemos a escribir la referencia. |
| `###` | No es un error: el número no cabe. | Ensanchamos la columna. |

Cuando el resultado no sea correcto, seleccionaremos la celda y revisaremos la fórmula en la barra de fórmulas.

## Comprueba que lo has entendido

1. ¿Con qué signo comienza una fórmula?
2. Escribe la fórmula que multiplica el contenido de `C2` por el de `D2`.
3. ¿Por qué es mejor utilizar referencias que escribir directamente los números en la fórmula?
