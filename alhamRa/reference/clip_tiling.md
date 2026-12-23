# Clip a tiling to a window

Restricts a tiling to a disc, a rectangle or a polygon, either by
selecting whole tiles or by cutting the tiles along the window boundary.

## Usage

``` r
clip_tiling(
  x,
  window,
  method = c("centroid", "inside", "intersect"),
  centre = c(0, 0)
)
```

## Arguments

- x:

  An object of class `tiling`.

- window:

  A single radius (a disc centred at `centre`), a numeric vector
  `c(xmin, xmax, ymin, ymax)` (a rectangle), or a polygon given as a
  two-column matrix.

- method:

  Character. `"centroid"` keeps the tiles whose centroid lies in the
  window; `"inside"` keeps the tiles with every vertex in the window;
  `"intersect"` cuts every tile that meets the boundary of the window
  with `polyclip`, whether or not it has a vertex inside, and keeps the
  pieces inside, with the tile column `clipped` marking the pieces that
  lost area.

- centre:

  Numeric vector of length two, the centre of a disc window.

## Value

An object of class `tiling`. With `method = "intersect"` the cut tiles
keep their `type` and gain the attribute `clipped = TRUE`.

## Details

Membership is decided by the even-odd ray-casting rule. With
`"intersect"`, tiles entirely inside are kept unchanged and only the
tiles with vertices on both sides of the boundary are passed to
[`polyclip::polyclip()`](https://rdrr.io/pkg/polyclip/man/polyclip.html)
with operation `"intersection"`; a cut tile whose intersection has
several components contributes one tile per component.

## References

Vatti, B. R. (1992). A generic solution to polygon clipping.
*Communications of the ACM*, 35(7), 56-63.
[doi:10.1145/129902.129906](https://doi.org/10.1145/129902.129906)

## See also

[`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md),
[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`combine_tilings()`](https://robustecologies.github.io/alhamRa/reference/combine_tilings.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 6)
plot(clip_tiling(t, 0.6, method = "intersect"))

```
