# Circle Limit tilings

Tiles the Poincaré disk with a hexagonal tile under the rotation group
of the hyperbolic triangle with angles \\\pi/l, \pi/m, \pi/n\\, the
symmetry group of Escher's woodcut Circle Limit III when \\(l, m, n) =
(4, 3, 3)\\, with bent edges, a perfect colouring and the white arcs,
equidistant curves through the 3-fold centres, along which the fish of
the woodcut swim.

## Usage

``` r
circle_limit_tiling(
  l = 4,
  m = 3,
  n = 3,
  vertex = NULL,
  bend = list(A = c(0.18, 0.06), B = c(-0.22, 0.05), C = c(0.2, -0.04)),
  colours = 4,
  colouring = 1,
  distinct = TRUE,
  arc_constant = FALSE,
  arcs = TRUE,
  min_size = 0.004,
  max_tiles = 30000,
  n_points = 31,
  features = NULL
)
```

## Arguments

- l, m, n:

  Integers with \\1/l + 1/m + 1/n \< 1\\: the orders of the rotations
  about the three kinds of centre.

- vertex:

  Optional complex number: the free vertex \\V_1\\ of the tile; by
  default the reflection in \\AB\\, the real axis, of the mean \\(A +
  B + C)/3\\ of the disk coordinates of the vertices.

- bend:

  List with numeric elements `A`, `B` and `C`: coefficients of \\f(t) =
  \sum_k c_k \sin(k \pi t)\\, \\t \in \[0, 1\]\\ from the centre to the
  free vertex, for the three free edges, which leave the centres \\A\\,
  \\B\\ and \\C\\. The default gives a tile without crossings for \\(l,
  3, 3)\\ with \\l \le 19\\; for larger orders, use smaller coefficients
  or [`list()`](https://rdrr.io/r/base/list.html) for straight edges.

- colours:

  Integer. Number of colours (1 to 6).

- colouring:

  Integer. Which valid colouring to use.

- distinct:

  Logical. Whether tiles that share an edge must differ in colour.

- arc_constant:

  Logical. Whether the colouring must be invariant under the arc
  translation \\T\\: the tiles \\g\\ and \\gT\\, which contain
  consecutive segments of one arc, then have the same colour, as the
  fish in each queue along a white arc of the woodcut do. An arc also
  crosses edges between adjacent tiles, so with `distinct = TRUE` the
  colour under an arc changes between its crossings.

- arcs:

  Logical. Whether to compute the arcs.

- min_size, max_tiles:

  As in
  [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md).

- n_points:

  Integer. Points per edge.

- features:

  Optional features in the frame of the central tile, as in
  [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md).

## Value

An object of class
`c("circle_limit_tiling", "hyperbolic_tiling", "tiling")`: as
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md),
with `arcs` (a data frame with columns `g`, `x`, `y`, `cf`, the length
scale \\1 - \|z\|^2\\, the inverse of the conformal factor normalised to
1 at the centre) and metadata holding the triangle, the generators, the
arc translation \\T = R_A R_B^2\\, its translation length and the angle
at which its arcs meet the boundary.

## Details

Put \\A\\ at the origin, \\B\\ on the positive real axis and \\C\\ at
argument \\\pi/l\\, with side lengths from the hyperbolic law of cosines
for angles, \\\cosh c = (\cos\gamma + \cos\alpha \cos\beta)/(\sin\alpha
\sin\beta)\\, where \\\alpha = \pi/l\\, \\\beta = \pi/m\\ and \\\gamma =
\pi/n\\ are the angles at \\A\\, \\B\\ and \\C\\ and \\c\\ is the side
\\AB\\. The counterclockwise rotations \\R_A, R_B, R_C\\ by twice the
angles satisfy \\R_A R_B R_C = 1\\ and generate the group. Its tile is
the hexagon \\A V_1 B V_2 C V_3\\ with \\V_2 = R_B^{-1} V_1\\, \\V_3 =
R_C^{-1} V_2\\ (and then \\R_A^{-1} V_3 = V_1\\): the edge \\B V_2\\ is
the image of \\B V_1\\ under \\R_B^{-1}\\, and so on around the three
centres, so three edges may be bent freely and determine the other
three. The hexagon has angles \\2\pi/l, 2\pi/m, 2\pi/n\\ at the centres
and area \\2(\pi - \pi/l - \pi/m - \pi/n)\\, twice the triangle, as a
fundamental domain must. Tiles are enumerated as group elements by
breadth-first search over \\R_X^{\pm 1}\\, identified by the image of an
interior point.

The map \\T = R_A R_B^2\\ is a hyperbolic translation. The arc through
\\B\\ is the equidistant curve of its axis that passes through \\B\\,
drawn from \\B\\ to \\T(B)\\ with the real powers \\T^s\\, and mapped
onto every tile by its map; three arcs cross at each image of \\B\\ at
60 degrees. For \\(4, 3, 3)\\ the arcs meet the boundary at \\\omega\\
with \\\cos\omega = \sinh(\frac14 \log 2)\\, \\\omega \approx
79.97^\circ\\, the angle that Coxeter derived for the white arcs of
Circle Limit III; it is reported in the metadata as computed from the
group.

## References

Coxeter, H. S. M. (1979). The non-Euclidean symmetry of Escher's picture
Circle Limit III. *Leonardo*, 12(1), 19-25.
[doi:10.2307/1574078](https://doi.org/10.2307/1574078)

Dunham, D. (1986). Hyperbolic symmetry. *Computers and Mathematics with
Applications*, 12(1-2), 139-153.
[doi:10.1016/0898-1221(86)90147-1](https://doi.org/10.1016/0898-1221%2886%2990147-1)

## See also

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md),
[`plot.hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md),
[`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md)

## Examples

``` r
cl <- circle_limit_tiling(min_size = 0.01)
cl
#> ℹ Tiling: Circle Limit tiling (4,3,3)
#>   Construction: rotation group of the (4,3,3) triangle, 616 tiles, 4-colouring
#>   Tiles: 616
#>   Bounding box: x [-0.9859, 0.9859], y [-0.9859, 0.9859]
cl$meta$rim_angle
#> [1] 79.97049
plot(cl)

```
