# Regions of a star pattern

Returns the regions into which the lines of a star pattern divide the
plane, as a tiling, so that they can be coloured, measured and passed to
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md).

## Usage

``` r
star_regions(x, complete = TRUE)
```

## Arguments

- x:

  An object of class `star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

- complete:

  Logical. Whether regions that touch the boundary of the patch at a
  contact point, and would be cut differently by the paths of the
  missing neighbouring tiles, are dropped.

## Value

An object of class `tiling` with one tile per bounded region. The
`tiles` table has columns `id`, `type` (`"8-pointed star"`, `"octagon"`,
`"concave hexagon"` and so on), `corners` (the number of corners),
`reflex` (the number of reflex corners) and `area`.

## Details

The segments are split at their crossings, and the bounded faces of the
resulting planar graph are traced through half-edges: at every node the
outgoing half-edges are sorted by angle, and the successor of the
half-edge from \\u\\ to \\v\\ is the half-edge leaving \\v\\ just
clockwise of the one from \\v\\ to \\u\\, so that every bounded face is
traced counterclockwise and the unbounded face clockwise. Regions cut by
the boundary of the patch merge with the unbounded face and are not
returned. On an edge of the boundary of the patch the paths of the
missing neighbour are absent, so a region that contains the points just
outside such an edge next to one of its contact points differs from the
region of the whole pattern; with `complete = TRUE` these regions are
dropped. A region with \\2k\\ corners that alternate between convex and
reflex is named a \\k\\-pointed star.

## References

de Berg, M., Cheong, O., van Kreveld, M. and Overmars, M. (2008).
*Computational Geometry: Algorithms and Applications*, 3rd edition.
Springer, Berlin.
[doi:10.1007/978-3-540-77974-2](https://doi.org/10.1007/978-3-540-77974-2)

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
p <- hankin(archimedean_tiling("4.8.8", window = 5), angle = 67.5)
r <- star_regions(p)
table(r$tiles$type)
#> 
#> 4-pointed star 8-pointed star        hexagon 
#>             18             24             61 
plot(r, palette = "zellige")

```
