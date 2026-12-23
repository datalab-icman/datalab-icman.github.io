# Summarise a polyhedron

Summarise a polyhedron

## Usage

``` r
# S3 method for class 'polyhedron'
summary(object, ...)
```

## Arguments

- object:

  An object of class `polyhedron`.

- ...:

  Ignored.

## Value

An object of class `summary.polyhedron`: a list with `faces` (a data
frame with the number of faces of each size), `euler` (the Euler
characteristic \\V - E + F\\), `edge_range` (the shortest and longest
edge, for vertices on the unit sphere), `circumradius_ratio` (the
circumradius over the edge length) and the metadata.

## See also

[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`print.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/print.polyhedron.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md)

## Examples

``` r
summary(polyhedron("snub cube"))
#> ℹ Polyhedron: snub cube, vertex configuration 3.3.3.3.4
#>   Faces: 32 of 3 sides, 6 of 4 sides
#>   Euler characteristic 2; edge lengths 0.7442063 to 0.7442063; circumradius / edge 1.343713
```
