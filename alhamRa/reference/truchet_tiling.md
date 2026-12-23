# Truchet tiles

Fills a rectangle of square tiles with Truchet's tiles: the square cut
by a diagonal into a dark and a light triangle (Truchet 1704), or the
square whose side midpoints are joined in pairs by two quarter circles
(Smith 1987), each tile in a random or a given orientation.

## Usage

``` r
truchet_tiling(
  n = 24,
  m = n,
  style = c("smith", "triangle"),
  prob = 0.5,
  orientations = NULL,
  seed = NULL
)
```

## Arguments

- n, m:

  Numbers of tiles along \\x\\ and \\y\\.

- style:

  `"smith"` for the quarter-circle tiles or `"triangle"` for Truchet's
  two-colour triangles.

- prob:

  Probability of orientation 1 of a Smith tile, used when `orientations`
  is `NULL`; every value in \\(0, 1)\\ gives critical bond percolation
  (Details), isotropic at 1/2.

- orientations:

  Optional integer matrix with `n` rows and `m` columns, entry `[i, j]`
  for the tile \\\[i - 1, i\] \times \[j - 1, j\]\\: 0 or 1 for Smith
  tiles, 0 to 3 for triangles (the corner of the right angle of the dark
  triangle, counterclockwise from the lower left).

- seed:

  Optional integer seed of the random orientations; the global random
  stream is restored afterwards.

## Value

An object of class `truchet_tiling`: a list with `orientations`, `arcs`
(Smith tiles only: a data frame with the lower-left corner `i`, `j` of
the tile, counted from 0, so that the tile \\\[i, i + 1\] \times \[j,
j + 1\]\\ is entry `[i + 1, j + 1]` of `orientations`, the index `arc`
(1 or 2) of the arc in its tile, the arc centre `cx`, `cy`, the curve
`loop` that contains the arc and its `position` along the curve),
`loops` (Smith tiles only: a data frame with the number of arcs
`n_arcs`, `closed`, the radius of gyration `rg` of the arc midpoints and
the bounding box) and `meta`.

## Details

Orientation 0 of a Smith tile joins the south side to the west side by
the quarter circle of radius 1/2 centred at the lower left corner and
the north side to the east side by the one centred at the upper right
corner; orientation 1 uses the other two corners. Every interior side
midpoint lies on one arc of each of its two tiles, so the arcs form
disjoint closed loops and open paths that end on the boundary of the
rectangle; `truchet_tiling()` traces them in C++.

The corners \\(i, j)\\ of the tiles split by the parity of \\i + j\\.
The two caps cut off by the arcs of a tile surround two corners of one
parity, and the band between the arcs contains the two corners of the
other parity, so colouring every piece by the parity of the corners it
contains gives the same colour to the pieces that meet across a side and
different colours to the pieces on the two sides of an arc: the regions
bounded by the curves are 2-coloured. The band of a tile also joins two
corners of one parity across the tile, which makes it an open bond of
the square lattice of the corners of that parity, rotated by 45 degrees,
while the dual bond is closed; the curves are the hulls of the clusters
of this bond percolation. With independent orientations of probability
\\p\\, the bonds of one direction of that lattice are open with
probability \\p\\ and those of the other with \\1 - p\\, so the
percolation is critical for every \\0 \< p \< 1\\, isotropic at \\p =
1/2\\ (Grimmett and Manolescu 2013a), with the arm exponents of the
isotropic model (Grimmett and Manolescu 2013b). The length of a large
hull grows with its radius of gyration as \\R^{7/4}\\ (Saleur and
Duplantier 1987); [`summary()`](https://rdrr.io/r/base/summary.html)
fits this exponent.

## References

Smith, C. S., and Boucher, P. (1987). The tiling patterns of Sebastien
Truchet and the topology of structural hierarchy. *Leonardo*, 20(4),
373-385. [doi:10.2307/1578535](https://doi.org/10.2307/1578535)

Saleur, H., and Duplantier, B. (1987). Exact determination of the
percolation hull exponent in two dimensions. *Physical Review Letters*,
58(22), 2325-2328.
[doi:10.1103/PhysRevLett.58.2325](https://doi.org/10.1103/PhysRevLett.58.2325)

Grimmett, G. R., and Manolescu, I. (2013a). Inhomogeneous bond
percolation on square, triangular and hexagonal lattices. *The Annals of
Probability*, 41(4), 2990-3025.
[doi:10.1214/11-AOP729](https://doi.org/10.1214/11-AOP729)

Grimmett, G. R., and Manolescu, I. (2013b). Universality for bond
percolation in two dimensions. *The Annals of Probability*, 41(5),
3261-3283. [doi:10.1214/11-AOP740](https://doi.org/10.1214/11-AOP740)

## See also

[`print.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.truchet_tiling.md),
[`summary.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.truchet_tiling.md),
[`plot.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.truchet_tiling.md),
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)

## Examples

``` r
tt <- truchet_tiling(16, seed = 1)
tt
#> ℹ Truchet tiling: 16 x 16 quarter-circle tiles
#>   Curves 55: 23 closed loops and 32 open paths; longest 155 arcs
summary(tt)
#> ℹ Truchet tiling: 16 x 16 smith tiles
#>   Tiles by orientation 127, 129
#>   Closed loops 23, open paths 32, longest curve 155 arcs
#> ⚠ The range of radii of gyration from 4 to 2 is empty; the hull exponent needs a larger tiling
plot(tt)

plot(truchet_tiling(12, style = "triangle", seed = 2))

```
