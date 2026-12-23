# Archimedean tilings by regular polygons

Builds a patch of one of the 11 Archimedean tilings (the 3 regular and
the 8 semiregular tilings by regular polygons with unit edge), which are
the substrates from which star patterns are grown by
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

## Usage

``` r
archimedean_tiling(
  config = "4.8.8",
  window = 6,
  chirality = c("left", "right")
)
```

## Arguments

- config:

  Character. Vertex configuration, in any common notation: `"4.8.8"`,
  `"4.8^2"`, `"8.4.8"`, `"3^2.4.3.4"`, or the name of the tiling
  (`"truncated square"`); see
  [`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md).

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

An object of class `tiling` whose `tiles` table has columns `id`, `type`
(`"triangle"`, `"square"`, `"hexagon"`, `"octagon"` or `"dodecagon"`),
`piece` (the index of the polygon in the translational unit), and `i`,
`j` (the lattice coordinates of its translate). The `meta` list holds
`config`, `symbol`, `t1`, `t2` (the lattice vectors as complex numbers),
`symmetry` and `window`.

## Details

Every unit is assembled from a seed polygon by attaching regular
polygons across edges, and the lattice vectors are written through the
centres of the polygons: for the truncated square tiling \\4.8^2\\ the
octagon centres form a square lattice of spacing \\1 + \sqrt{2}\\, and
for the snub square tiling \\3^2.4.3.4\\ a square lattice of spacing
\\\sqrt{2 + \sqrt{3}}\\ whose cell holds two squares and four triangles.
The snub hexagonal tiling \\3^4.6\\ is built exactly as the triangular
lattice \\\mathbb{Z}\[\omega\]\\, \\\omega = e^{i\pi/3}\\, from which
the sublattice \\(2 + \omega)\mathbb{Z}\[\omega\]\\ of index \\\|2 +
\omega\|^2 = 7\\ is removed: the six triangles around each removed point
merge into a hexagon, and every remaining point has one removed
neighbour. The area of a unit equals \\\|t_1 \times t_2\|\\ to rounding,
which the tests check together with the vertex configuration of every
interior vertex.

## References

Grünbaum, B. and Shephard, G. C. (1977). Tilings by regular polygons.
*Mathematics Magazine*, 50(5), 227-247.
[doi:10.1080/0025570X.1977.11976655](https://doi.org/10.1080/0025570X.1977.11976655)

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

## See also

[`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md),
[`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
t <- archimedean_tiling("4.8.8", window = 5)
t
#> ℹ Tiling: Truncated square tiling 4.8^2
#>   Construction: regular polygons with unit edge, 2 per translational unit
#>   Tiles: 42 (octagon 24, square 18)
#>   Symmetry: p4m
#>   Bounding box: x [-5.828, 6.828], y [-6.828, 5.828]
summary(t)
#> ℹ Summary of tiling: Truncated square tiling 4.8^2
#>   Tiles: 42; total area 133.88225
#>   octagon        count 24, frequency 0.571429, area fraction 0.865554
#>   square         count 18, frequency 0.428571, area fraction 0.134446
#>   Count ratio octagon / square: 1.333333
#>   Edge multiplicities: 1 x 60, 2 x 102
#>   Interior vertex degrees: 3:61
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(t, palette = "zellige")

```
