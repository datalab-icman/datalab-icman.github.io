# Built-in substitution rules

Returns one of the substitution rules shipped with the package, or a
table describing all of them.

## Usage

``` r
substitution_rules(name = NULL)
```

## Arguments

- name:

  Character or `NULL`. Name of a rule: `"penrose_p3"`, `"penrose_p2"`,
  `"ammann_beenker"`, `"chair"`, `"sphinx"`, `"half_hex"`, `"pinwheel"`,
  `"domino"`, `"danzer_7fold"`, `"tuebingen"` or `"socolar_12fold"`.
  `NULL` returns the table.

## Value

With a name, an object of class `substitution_rule`. With `name = NULL`,
a data frame with columns `name`, `title`, `prototiles`, `inflation`,
`eigenvalue` (Perron-Frobenius eigenvalue of the substitution matrix)
and `description`.

## Details

Every rule is checked when it is built: each child must be the image of
its prototile under a similarity of ratio \\1/\lambda\\, and the
Perron-Frobenius eigenvalue of the substitution matrix equals
\\\lambda^2\\ for all eleven rules. In the first ten the children of
each prototile dissect it, so the equality follows from area
conservation; in `socolar_12fold` they do not, and the equality is a
property of the rule.

- `penrose_p3` and `penrose_p2` (\\\lambda = \varphi = (1 + \sqrt
  5)/2\\) work on Robinson half-tiles, the golden triangle with angles
  \\(36^\circ, 72^\circ, 72^\circ)\\ and the golden gnomon with angles
  \\(108^\circ, 36^\circ, 36^\circ)\\; the halves are joined into
  rhombs, or into kites and darts, by
  [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md).
  The labelling of the P2 halves is the one for which joined halves give
  exactly the seven vertex neighbourhoods of the kite and dart tiling.

- `ammann_beenker` (\\\lambda = 1 + \sqrt 2\\, the silver mean) uses a
  rhomb with a \\45^\circ\\ angle and a half-square whose vertex order
  records a chirality; joined half-squares give squares.

- `chair`, `sphinx`, `half_hex` and `domino` (\\\lambda = 2\\) are
  rep-tiles divided into four half-size copies.

- `pinwheel` (\\\lambda = \sqrt 5\\) divides the right triangle with
  legs 1 and 2 into five copies; because one child is rotated by
  \\\arctan(1/2)\\, an irrational multiple of \\\pi\\, the tiles of the
  limit tiling take infinitely many orientations.

- `danzer_7fold` (\\\lambda = 1 + 2\cos(\pi/7) \approx 2.8019\\) is
  Danzer's sevenfold tiling by the triangles with angles \\(1, 2,
  4)\pi/7\\, \\(1, 3, 3)\pi/7\\ and \\(2, 2, 3)\pi/7\\, the last two
  made chiral by an arrow on the base (Nischke and Danzer, 1996, Fig.
  12). The arrow on the short edge of the second triangle is reversed
  with respect to the printed figure, as the Tilings Encyclopedia
  records: with that arrow every patch is edge to edge, and with the
  printed one it is not.

- `tuebingen` (\\\lambda = \varphi\\) is the Tübingen triangle tiling of
  Baake, Kramer, Schlottmann and Zeidler (1990): the golden gnomon and
  the golden triangle, each in a left- and a right-handed version, with
  the dissections of the Tilings Encyclopedia. Its tiles have the shapes
  of the Robinson triangles of the Penrose rhomb rule, but the children
  are placed with other handednesses, so the base of a golden triangle
  is in general not shared with another golden triangle and the
  triangles do not pair into the thin rhombs of the Penrose tiling.

- `socolar_12fold` (\\\lambda = 2 + \sqrt 3\\) is Socolar's dodecagonal
  tiling by a regular hexagon, a square and a rhombus with a
  \\30^\circ\\ angle, all with unit edges, read from Fig. 1(c) of
  Socolar (1989). Each tile carries an arrow that breaks every symmetry
  of its shape, recorded here by the vertex order of the prototile and
  the handedness of the tile, and the children of a mirror image are the
  mirror images of the children. The children of a tile do not dissect
  it: every edge of the inflated parent is crossed by one child hexagon
  whose centre lies at distance 1/2 from the edge, in units of the child
  edge, and part of the parent is covered by children of its neighbours.
  Each child of the figure is assigned to the parent that contains its
  centroid, so that every tile of an iterated patch is produced once;
  the substitution matrix, with the hexagon, the square and the rhombus
  in that order, is \$\$M = \begin{pmatrix} 7 & 4 & 0 \\ 12 & 1 & 6 \\
  12 & 4 & 3 \end{pmatrix},\$\$ with eigenvalues \\7 \pm 4\sqrt 3 =
  \lambda^{\pm 2}\\ and \\-3\\, and its Perron-Frobenius eigenvector
  gives the frequencies in the ratio \\1 : \sqrt 3 : \sqrt 3\\ of
  Socolar's Eq. (3). The children of the hexagon have the area of the
  inflated hexagon, those of the square \\4 - 2\sqrt 3\\ less than the
  inflated square and those of the rhombus \\4 - 2\sqrt 3\\ more than
  the inflated rhombus, so area is conserved on average because squares
  and rhombi have equal frequencies. Iterated patches are edge to edge
  and without overlaps, and every child of the figure that is not
  assigned to its parent is produced by a neighbouring parent.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

Penrose, R. (1979). Pentaplexity: a class of non-periodic tilings of the
plane. *The Mathematical Intelligencer*, 2(1), 32-37.
[doi:10.1007/BF03024384](https://doi.org/10.1007/BF03024384)

Ammann, R., Grünbaum, B. and Shephard, G. C. (1992). Aperiodic tiles.
*Discrete and Computational Geometry*, 8(1), 1-25.
[doi:10.1007/BF02293033](https://doi.org/10.1007/BF02293033)

Radin, C. (1994). The pinwheel tilings of the plane. *Annals of
Mathematics*, 139(3), 661-702.
[doi:10.2307/2118575](https://doi.org/10.2307/2118575)

Nischke, K.-P. and Danzer, L. (1996). A construction of inflation rules
based on n-fold symmetry. *Discrete and Computational Geometry*, 15(2),
221-236. [doi:10.1007/BF02717732](https://doi.org/10.1007/BF02717732)

Baake, M., Kramer, P., Schlottmann, M. and Zeidler, D. (1990). Planar
patterns with fivefold symmetry as sections of periodic structures in
4-space. *International Journal of Modern Physics B*, 4(15-16),
2217-2268.
[doi:10.1142/S0217979290001054](https://doi.org/10.1142/S0217979290001054)

Socolar, J. E. S. (1989). Simple octagonal and dodecagonal
quasicrystals. *Physical Review B*, 39(15), 10519-10551.
[doi:10.1103/PhysRevB.39.10519](https://doi.org/10.1103/PhysRevB.39.10519)

Frettlöh, D., Gähler, F. and Harriss, E. *Tilings Encyclopedia*.
<https://tilings.math.uni-bielefeld.de/>, entries "Danzer's 7-fold
original" and "Tuebingen Triangle".

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`print.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/print.substitution_rule.md),
[`summary.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/summary.substitution_rule.md),
[`plot.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/plot.substitution_rule.md)

## Examples

``` r
substitution_rules()
#>              name               title                             prototiles
#> 1      penrose_p3          Penrose P3                            thin, thick
#> 2      penrose_p2          Penrose P2                   kite_half, dart_half
#> 3  ammann_beenker      Ammann-Beenker                             rhomb, tri
#> 4           chair               Chair                                  chair
#> 5          sphinx              Sphinx                                 sphinx
#> 6        half_hex            Half-hex                               half_hex
#> 7        pinwheel            Pinwheel                               triangle
#> 8          domino              Domino                                 domino
#> 9    danzer_7fold    Danzer sevenfold                             T2, T4, T5
#> 10      tuebingen   Tübingen triangle gnomon_L, gnomon_R, golden_L, golden_R
#> 11 socolar_12fold Socolar dodecagonal               hexagon, square, rhombus
#>    inflation eigenvalue
#> 1   1.618034   2.618034
#> 2   1.618034   2.618034
#> 3   2.414214   5.828427
#> 4   2.000000   4.000000
#> 5   2.000000   4.000000
#> 6   2.000000   4.000000
#> 7   2.236068   5.000000
#> 8   2.000000   4.000000
#> 9   2.801938   7.850855
#> 10  1.618034   2.618034
#> 11  3.732051  13.928203
#>                                                                                                                                                                                 description
#> 1                                                                                                        Thin and thick rhombs built from Robinson half-tiles (golden triangle and gnomon).
#> 2                                                                                                                                           Kites and darts built from Robinson half-tiles.
#> 3                                                                                               Rhombs and squares (as chiral half-squares) with eightfold symmetry, silver-mean inflation.
#> 4                                                                                                                                        L-tromino divided into four half-size L-trominoes.
#> 5                                                                                                           Sphinx hexiamond divided into four half-size sphinxes, three of them reflected.
#> 6                                                                                                                             Half of a regular hexagon divided into four half-size copies.
#> 7                                                                                   Right triangle with legs 1 and 2 divided into five copies; tiles occur in infinitely many orientations.
#> 8                                                                                                                     Two by one rectangle divided into two upright and two lying dominoes.
#> 9                                                                                           Triangles with angles (1, 2, 4), (1, 3, 3) and (2, 2, 3) times pi/7, inflation 1 + 2 cos(pi/7).
#> 10                                                                                     Golden gnomon and golden triangle in two handednesses with fivefold symmetry, golden-mean inflation.
#> 11 Marked hexagon, square and 30-degree rhombus with twelvefold symmetry, inflation 2 + sqrt(3); children extend beyond their parent and belong to the parent that contains their centroid.
r <- substitution_rules("ammann_beenker")
r
#> ℹ Substitution rule: Ammann-Beenker
#>   Rhombs and squares (as chiral half-squares) with eightfold symmetry, silver-mean inflation.
#>   Prototiles: rhomb, tri
#>   Inflation factor: 2.4142135624
#>   Substitution matrix (rows: child type, columns: parent type):
#>          rhomb    tri
#>   rhomb      3      2
#>     tri      4      3
summary(r)
#> ℹ Summary of substitution rule: Ammann-Beenker
#>   Perron-Frobenius eigenvalue: 5.8284271247
#>   Area inflation lambda^2:     5.8284271247
#>   Asymptotic frequencies: rhomb 0.41421356, tri 0.58578644
#>   Area conservation, maximum relative error: 0.00e+00
#>   ✔ Eigenvalue equals the area inflation
#>   Primitive: TRUE
plot(r)

```
