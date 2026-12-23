# Spherical tiling from a polyhedron

Projects the faces of a Platonic or Archimedean solid radially onto its
circumscribed sphere, which gives a tiling of the sphere by spherical
polygons with great-circle edges.

## Usage

``` r
spherical_tiling(x, n = 24L)
```

## Arguments

- x:

  An object of class `polyhedron`, or a name of
  [`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md).

- n:

  Integer. Points per edge.

## Value

An object of class `spherical_tiling`: a list with `vertices` (the
vertices of the polyhedron, on the unit sphere), `faces` (vertex
indices), `outlines` (a data frame with columns `id`, `x`, `y`, `z` of
the sampled boundary of each face), `tiles` (a data frame with columns
`id`, `sides`, `area` (the spherical area by Girard's theorem) and
`angle` (the interior angle at each vertex, in degrees)) and `meta` (the
metadata of the polyhedron).

## Details

A spherical polygon with \\k\\ sides and interior angles \\\alpha_1,
\dots, \alpha_k\\ has area \\\sum_i \alpha_i - (k - 2)\pi\\ on the unit
sphere (Girard's theorem); the areas of the tiles sum to \\4\pi\\. The
interior angle at a vertex \\v\\ between the arcs toward \\u\\ and \\w\\
is the angle between the tangent vectors \\u - (u \cdot v)v\\ and \\w -
(w \cdot v)v\\.

## References

Cromwell, P. R. (1997). *Polyhedra*. Cambridge University Press,
Cambridge. ISBN 978-0-521-55432-9.

## See also

[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`print.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.spherical_tiling.md),
[`summary.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_tiling.md),
[`plot.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_tiling.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)

## Examples

``` r
s <- spherical_tiling("icosidodecahedron")
s
#> ℹ Spherical tiling from the icosidodecahedron
#>   Tiles: 32 (20 of 3 sides, 12 of 5 sides); total area 12.56637
summary(s)
#> ℹ Spherical tiling from the icosidodecahedron
#>    20 tiles of  3 sides: area 0.1798534998, interior angle 63.434949 degrees
#>    12 tiles of  5 sides: area 0.7474417182, interior angle 116.565051 degrees
#> ✔ Total area 12.56637 (4 pi 12.56637)
plot(s)

```
