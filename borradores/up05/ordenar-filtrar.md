# Listas: ordenar y filtrar

![Listas: ordenar y filtrar](imagenes/ordenar-filtrar.svg)

Una lista de datos debe tener una estructura sencilla:

- la primera fila contiene los encabezados;
- cada columna almacena un tipo de dato;
- cada fila representa un registro completo;
- no se dejan filas o columnas vacías dentro de la lista;
- no se combinan celdas dentro de la lista.

En la hoja **Productos**, cada fila representa un producto y cada columna almacena una característica: código, nombre, categoría, precio o existencias.

## Ordenar

Ordenar significa cambiar el orden de las filas utilizando una columna como criterio. Desde **Dades > Ordena** podemos ordenar:

- textos de A a Z o de Z a A;
- números de menor a mayor o de mayor a menor;
- fechas de más antigua a más reciente o al contrario.

!!! advertencia
    Debemos ordenar la tabla completa. Si ordenamos solo una columna, los nombres, precios y cantidades pueden dejar de corresponderse.

## Filtrar

Filtrar significa mostrar únicamente las filas que cumplen una condición. El resto no se elimina: queda oculto temporalmente.

El filtro automático se activa desde **Dades > Filtre automàtic**.

Podemos utilizarlo para mostrar:

- solo las bebidas;
- productos con menos de cinco unidades;
- productos cuyo precio sea superior a 1,50 €;
- ventas realizadas en un día concreto.

Para volver a ver todos los registros debemos quitar o restablecer el filtro.

## Ordenar no es filtrar

| Ordenar { .table-main-column .table-content .table-bg-principal .table-cl-secundario } | Filtrar { .table-full-container .table-content .table-bg-principal .table-cl-secundario } |
|---|---|
| Cambia el orden de las filas. | Oculta temporalmente las filas que no cumplen una condición. |
| Muestra todos los datos. | Muestra solo una parte de los datos. |
| Ejemplo: de mayor a menor beneficio. | Ejemplo: mostrar solo los productos agotados. |

## Comprueba que lo has entendido

1. ¿Qué ocurre con las filas que no cumplen un filtro?
2. ¿Cómo localizarías rápidamente el producto más vendido?
3. ¿Por qué no debemos ordenar únicamente la columna de precios?
