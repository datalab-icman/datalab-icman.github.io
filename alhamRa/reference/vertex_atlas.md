# Vertex atlas of a tiling

Classifies the interior vertices of a tiling by their vertex star, the
cyclic sequence of tiles and corner angles around the vertex, and counts
each class.

## Usage

``` r
vertex_atlas(x, tol = NULL, chiral = FALSE)
```

## Arguments

- x:

  An object of class `tiling`.

- tol:

  Numeric or `NULL`. Tolerance for identifying vertices, passed to
  [`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md).

- chiral:

  Logical. If `FALSE` (default), a vertex star and its mirror image form
  one class; if `TRUE`, they are counted apart.

## Value

An object of class `vertex_atlas`: a list with `atlas` (a data frame
with one row per class: `star` (the canonical code), `name` (the names
sun, star, ace, deuce, jack, queen and king for the seven stars of the
kite and dart tiling, otherwise `NA`), `description`, `n_tiles`,
`count`, `frequency` and `vertex`, the representative vertex nearest the
centre of the patch), `topology` (the
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)
result), `tiling` (the input) and `chiral`.

## Details

A vertex is interior when the corner angles of the tiles around it sum
to \\2\pi\\ and it lies on no boundary edge. Its star code lists,
counterclockwise, each tile's type followed by its corner angle in
degrees, reduced to the lexicographically smallest rotation (and, unless
`chiral = TRUE`, the smallest over the reversed sequence too).
Frequencies are relative to the number of interior vertices, so in a
finite patch they have a boundary bias of order (perimeter / area).

The Penrose kite and dart tiling has exactly seven vertex stars, which
Conway named sun, star, ace, deuce, jack, queen and king, all stored in
`name`; the rhomb tiling has seven geometric vertex stars, one of which
arises in two ways when the arrow decorations of the tiles are taken
into account; the Ammann-Beenker tiling has six. These counts make the
atlas a test of any construction.

## References

Gardner, M. (1977). Mathematical games: extraordinary nonperiodic tiling
that enriches the theory of tiles. *Scientific American*, 236(1).
[doi:10.1038/scientificamerican0177-110](https://doi.org/10.1038/scientificamerican0177-110)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`print.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.vertex_atlas.md),
[`summary.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.vertex_atlas.md),
[`plot.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/plot.vertex_atlas.md),
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)

## Examples

``` r
a <- vertex_atlas(penrose_tiling("P2", generations = 6))
a
#> ℹ Vertex atlas of Penrose kite and dart tiling (P2)
#>   Interior vertices: 1,761; classes: 7
#>        680   0.38614  Ace: 3 tiles: Dart 216°, Kite 72°, Kite 72°
#>        410   0.23282  Deuce: 4 tiles: Dart 36°, Dart 36°, Kite 144°, Kite 144°
#>        255   0.14480  Jack: 5 tiles: Dart 36°, Kite 144°, Dart 36°, Kite 72°, Kite 72°
#>        165   0.09370  Queen: 5 tiles: Dart 72°, Kite 72°, Kite 72°, Kite 72°, Kite 72°
#>        111   0.06303  Sun: 5 tiles: Kite 72°, Kite 72°, Kite 72°, Kite 72°, Kite 72°
#>        100   0.05679  King: 5 tiles: Dart 72°, Dart 72°, Dart 72°, Kite 72°, Kite 72°
#>         40   0.02271  Star: 5 tiles: Dart 72°, Dart 72°, Dart 72°, Dart 72°, Dart 72°
summary(a)
#> ℹ Summary of the vertex atlas of Penrose kite and dart tiling (P2)
#>   Interior vertices: 1,761; classes: 7
#>   Tiles per vertex: 3:680, 4:410, 5:671
#>   Entropy of the class frequencies: 2.3538 bits
#>   ✔ Every interior angle sum equals 360 degrees
plot(a)

```
