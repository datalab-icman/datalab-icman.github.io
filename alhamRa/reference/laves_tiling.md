# Laves tilings, the duals of the Archimedean tilings

Builds a patch of the Laves tiling dual to an Archimedean tiling: its
vertices are the centres of the regular polygons, and its tiles, one for
each vertex of the Archimedean tiling, are congruent polygons.

## Usage

``` r
laves_tiling(config = "3.3.4.3.4", window = 6, chirality = c("left", "right"))
```

## Arguments

- config:

  Character. Vertex configuration of the Archimedean tiling whose dual
  is built (`"3^2.4.3.4"` gives the Cairo pentagonal tiling), or the
  name of the dual (`"cairo pentagonal"`).

- window:

  Numeric: `c(xmin, xmax, ymin, ymax)`, or one number `w` for the square
  `c(-w, w, -w, w)`. Every tile whose bounding box meets the window is
  kept.

- chirality:

  Character, `"left"` or `"right"`: which of the two mirror-image forms
  of the snub hexagonal tiling, the only chiral Archimedean tiling, is
  built. For the snub square tiling, whose group \\p4g\\ contains
  reflections, `"right"` gives the mirror image of `"left"`, which is
  congruent to it by a rotation and a translation. Ignored by the other
  tilings.

## Value

An object of class `tiling` whose tiles have `type` equal to the Laves
symbol in brackets (for example `"[3^2.4.3.4]"`), plus `piece`, `i`, `j`
as in
[`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md)
and `degree`, the number of sides of the tile. The `meta` list holds
`config`, `symbol`, `t1`, `t2`, `symmetry` and `window`.

## Details

The dual tile at a vertex \\v\\ of configuration \\n_1.n_2.\cdots.n_k\\
has \\k\\ vertices, at the centres of the polygons around \\v\\, so its
angle at the centre of an \\n_i\\-gon is \\2\pi/n_i\\. The Laves tilings
are isohedral, and each has the wallpaper group of its Archimedean
tiling; the Cairo pentagonal tiling \\\[3^2.4.3.4\]\\ and the floret
pentagonal tiling \\\[3^4.6\]\\ are tilings by congruent convex
pentagons.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
[`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
cairo <- laves_tiling("3^2.4.3.4", window = 4)
cairo
#> ℹ Tiling: Cairo pentagonal tiling [3^2.4.3.4]
#>   Construction: dual of the snub square tiling, 4 tiles per translational unit
#>   Tiles: 87
#>   Symmetry: p4g
#>   Bounding box: x [-5.098, 4.943], y [-5.098, 4.915]
plot(cairo, fill = "piece", palette = "zellige")

```
