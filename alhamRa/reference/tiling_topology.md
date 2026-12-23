# Vertices, edges and vertex stars of a tiling

Identifies coincident vertices (within a tolerance), lists every edge
with the number of tiles that contain it, and records for every vertex
its degree and the cyclic sequence of tile types around it.

## Usage

``` r
tiling_topology(x, tol = NULL)
```

## Arguments

- x:

  An object of class `tiling`.

- tol:

  Numeric. Distance below which two vertices are identified; the default
  is \\10^{-7}\\ times the longer side of the bounding box of the patch.

## Value

A list of class `tiling_topology` with elements `vertices` (a data frame
with `vertex`, `x`, `y`, `degree`, `n_tiles`, `angle_sum`, `boundary`
and `star`, the vertex star code), `edges` (a data frame with `v1`,
`v2`, `multiplicity` and `length`), `corner_vertex` (the vertex index of
every row of `x$coords`) and `tol`.

## Details

Coincident vertices are merged by a uniform hash grid of cell size `tol`
with a search over the neighbouring cells, so two copies of a vertex
reached along different construction paths are identified even when they
fall on either side of a cell boundary. In an edge-to-edge tiling every
edge interior to the patch has multiplicity 2 and every edge on its
boundary multiplicity 1; a multiplicity above 2, or a vertex lying in
the interior of another tile's edge, indicates an overlap or a tiling
that is not edge-to-edge. The vertex star of an interior vertex is the
cyclic word of tile types, each followed by the tile's corner angle in
degrees, met counterclockwise around it and reduced to its
lexicographically smallest rotation, so that equal stars receive equal
codes. A vertex is interior when its corner angles sum to \\2\pi\\
(within \\10^{-6}\\) and it is not an endpoint of a boundary edge; a sum
of \\\pi\\ at a vertex surrounded by tiles marks a vertex lying inside
another tile's edge; the counts of these codes form the vertex atlas
used to compare two constructions of the same tiling.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md),
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md)

## Examples

``` r
t <- penrose_tiling("P2", generations = 4, merge = TRUE)
top <- tiling_topology(t)
table(top$edges$multiplicity)
#> 
#>   1   2 
#>  70 495 
head(sort(table(top$vertices$star[!top$vertices$boundary]), decreasing = TRUE))
#> 
#>               dart216|kite72|kite72       dart36|dart36|kite144|kite144 
#>                                  90                                  50 
#> dart36|kite144|dart36|kite72|kite72  dart72|kite72|kite72|kite72|kite72 
#>                                  35                                  25 
#>  kite72|kite72|kite72|kite72|kite72  dart72|dart72|dart72|kite72|kite72 
#>                                  16                                  10 
```
