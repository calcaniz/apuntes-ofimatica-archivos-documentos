# Copiar fórmulas y utilizar referencias

![Copiar fórmulas y utilizar referencias](../assets/up04/referencias.svg)

Cuando copiamos una fórmula, Calc puede modificar sus referencias según la nueva posición. Para controlar este comportamiento existen referencias relativas y absolutas.

## Referencias relativas

Una referencia como `A1` es **relativa**. Cambia cuando copiamos la fórmula.

Si en `G2` tenemos:

```text
=F2-C2
```

y arrastramos la fórmula hasta `G3`, Calc la transforma en:

```text
=F3-C3
```

Esto permite calcular cuántas unidades quedan de todos los productos sin escribir la fórmula cada vez.

## Referencias absolutas

Una referencia como `$B$1` es **absoluta**. No cambia al copiar la fórmula. El símbolo `$` fija la columna y la fila.

Supongamos que queremos saber cuánto ingresaríamos si todo fuera un 10 % más caro. Escribimos `10%` en la celda `K1` y utilizamos:

```text
=D2*(1+$K$1)
```

Al copiar la fórmula hacia abajo, `D2` cambiará a `D3`, `D4`…, pero `$K$1` seguirá apuntando al mismo porcentaje. Para probar con un 20 % solo hay que cambiar `K1`.

!!! importante "Un atajo útil"
    Mientras escribes la fórmula, coloca el cursor sobre una referencia y pulsa **Mayús + F4**: Calc va cambiando entre `K1`, `$K$1`, `K$1` y `$K1`. (En Excel es F4; en LibreOffice Calc es **Mayús + F4**.)

## Referencias mixtas

Las referencias mixtas fijan solamente una parte:

- `$A1`: columna fija y fila variable;
- `A$1`: columna variable y fila fija.

Las utilizaremos únicamente en ejercicios de ampliación.

## Utilizar datos de otra hoja

Una fórmula puede usar celdas de otra hoja. Calc escribe delante el nombre de la hoja y un punto:

```text
=$Productos.G2
=SUMA($Compras.D2:D11)
```

No hace falta escribirlo. Empezamos la fórmula, pulsamos la pestaña de la otra hoja, seleccionamos las celdas y pulsamos **Intro**.

!!! importante "Copiar no es lo mismo que conectar"
    Si **copiamos y pegamos** un precio en otra hoja y después cambia, la copia se queda con el valor antiguo. Si usamos una **referencia**, se actualiza sola.

## ¿Cómo elegir la referencia correcta?

Antes de copiar una fórmula debemos preguntarnos:

> ¿Esta referencia debe cambiar para cada producto o debe apuntar siempre a la misma celda?

- Si debe cambiar, utilizaremos una referencia relativa.
- Si debe mantenerse, utilizaremos una referencia absoluta.

## Comprueba que lo has entendido

1. ¿En qué se convierte `=B2*C2` al copiarla una fila hacia abajo?
2. ¿Qué parte puede cambiar en la referencia `$A1`?
3. ¿Por qué utilizamos `$K$1` para el cambio de precio?
4. ¿Qué ventaja tiene escribir `=$Productos.G2` en lugar de copiar el precio?
