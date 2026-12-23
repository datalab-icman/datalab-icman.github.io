# Geometric measurements of the tiles of a tiling

Computes the area, centroid, perimeter, number of vertices and
orientation of every tile.

## Usage

``` r
tile_geometry(x)
```

## Arguments

- x:

  An object of class `tiling`.

## Value

A `data.frame` with one row per tile and columns `id`, `type`, `area`,
`cx`, `cy` (centroid), `perimeter`, `n_vertices` and `orientation` (`1`
for counterclockwise vertex order, `-1` for clockwise).

## Details

For a polygon with vertices \\(x_k, y_k)\\, \\k = 1, \ldots, m\\,
indices taken modulo \\m\\, the shoelace formula gives the signed area
\$\$A = \frac{1}{2} \sum\_{k=1}^{m} (x_k y\_{k+1} - x\_{k+1} y_k)\$\$
and the centroid \$\$c_x = \frac{1}{6A} \sum\_{k=1}^{m} (x_k +
x\_{k+1})(x_k y\_{k+1} - x\_{k+1} y_k),\$\$ with \\c_y\\ obtained by
exchanging the roles of \\x\\ and \\y\\ in the first factor. The sign of
\\A\\ gives the orientation, which distinguishes a tile from its mirror
image when both are listed with the same vertex convention.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md),
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 3)
head(tile_geometry(t))
#>   id type       area         cx          cy perimeter n_vertices orientation
#> 1  1 thin 0.03275615  0.6571639  0.40450850 0.9442719          4           1
#> 2  2 thin 0.03275615  0.1816356  0.75000000 0.9442719          4          -1
#> 3  3 thin 0.03275615 -0.1816356  0.75000000 0.9442719          4           1
#> 4  4 thin 0.03275615 -0.6571639  0.40450850 0.9442719          4          -1
#> 5  5 thin 0.03275615 -0.7694209  0.05901699 0.9442719          4           1
#> 6  6 thin 0.03275615 -0.5877853 -0.50000000 0.9442719          4          -1
tapply(tile_geometry(t)$area, t$tiles$type, sum)
#>     thick      thin 
#> 1.8550197 0.8189037 
```
