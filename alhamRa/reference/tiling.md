# Create a tiling from polygons

Builds an object of class `tiling` from a list of polygons, so that a
user-supplied pattern can be plotted, coloured, clipped, decorated with
star patterns and exported with the same functions as the built-in
constructions.

## Usage

``` r
tiling(polygons, type = NULL, name = "Custom tiling", ...)
```

## Arguments

- polygons:

  A list of polygons, each a two-column matrix of vertex coordinates (or
  a data frame with columns `x` and `y`, or a complex vector), listed in
  boundary order without repeating the first vertex; a single matrix is
  taken as one polygon.

- type:

  Character vector of prototile labels, one per polygon, or a single
  label recycled to all polygons. `NULL` labels every polygon by its
  number of vertices (`"3-gon"`, `"4-gon"`, ...).

- name:

  Character. Display name of the tiling.

- ...:

  Further named vectors, each of length `length(polygons)`, stored as
  tile attributes in the `tiles` table.

## Value

An object of class `tiling`: a list with `coords` (a data frame of
vertex rows with columns `id`, `x`, `y`, grouped by tile), `tiles` (a
data frame with one row per tile and columns `id`, `type` and any
attributes) and `meta` (a list with `family`, `name`, `construction`,
`generations`, `symmetry` and construction-specific fields).

## Details

A tiling of a region \\R \subset \mathbb{R}^2\\ is a countable family of
closed sets \\T_1, T_2, \ldots\\ (the tiles) whose union is \\R\\ and
whose interiors are pairwise disjoint; the tiles here are polygons, and
a finite patch of an infinite tiling is stored. Each tile is congruent
(or similar) to one of finitely many prototiles, named by `type`. The
constructor does not test the disjointness of interiors;
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md)
reports the edge multiplicities from which overlaps and gaps of an
edge-to-edge tiling can be read.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`print.tiling()`](https://robustecologies.github.io/alhamRa/reference/print.tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md),
[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md),
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)

## Examples

``` r
sq <- function(i, j) cbind(c(i, i + 1, i + 1, i), c(j, j, j + 1, j + 1))
polys <- c(lapply(0:3, sq, j = 0), lapply(0:3, sq, j = 1))
t <- tiling(polys, type = rep(c("a", "b"), 4), name = "Checkerboard strip")
t
#> ℹ Tiling: Checkerboard strip
#>   Construction: user supplied
#>   Tiles: 8 (a 4, b 4)
#>   Bounding box: x [0, 4], y [0, 2]
summary(t)
#> ℹ Summary of tiling: Checkerboard strip
#>   Tiles: 8; total area 8
#>   a              count 4, frequency 0.500000, area fraction 0.500000
#>   b              count 4, frequency 0.500000, area fraction 0.500000
#>   Count ratio a / a: 1.000000
#>   Edge multiplicities: 1 x 12, 2 x 10
#>   Interior vertex degrees: 4:3
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(t, palette = "minimal_blue_white")

```
