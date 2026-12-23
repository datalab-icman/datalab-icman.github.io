# Spectre tiling by the substitution of nine tile clusters

Builds a patch of a tiling by the spectre, the strictly chiral aperiodic
monotile of Smith, Myers, Kaplan and Goodman-Strauss, or by its
polygonal form Tile(1,1), or by the hats and turtles combinatorially
equivalent to it. Every tile in the patch has the same handedness: no
reflected copy is used.

## Usage

``` r
spectre_tiling(
  generations = 3,
  cluster = "Delta",
  shape = c("spectre", "tile11", "hats_turtles", "turtles_hats"),
  curve_points = 8L
)
```

## Arguments

- generations:

  Integer between 0 and 5. Number of substitution steps; 0 returns the
  tiles of a single cluster. The number of tiles grows by a factor near
  7.87 per step (4,401 tiles after 4 steps from a Delta cluster).

- cluster:

  Character. Label of the top-level cluster, one of `"Gamma"`,
  `"Delta"`, `"Theta"`, `"Lambda"`, `"Xi"`, `"Pi"`, `"Sigma"`, `"Phi"`,
  `"Psi"`.

- shape:

  Character. Prototile: `"spectre"` (Tile(1,1) with curved edges),
  `"tile11"` (the equilateral polygon with 14 edges), `"hats_turtles"`
  (hats, with a turtle in the place of the second tile of every Gamma
  cluster) or `"turtles_hats"` (turtles, with a hat in that place).

- curve_points:

  Integer. Number of points per edge used to draw the curved edges of
  the spectre.

## Value

An object of class `tiling` whose `tiles` table has columns `id`, `type`
(the label of the cluster in which the tile lies: `"Gamma1"` and
`"Gamma2"` for the two tiles of a Gamma cluster, the Greek label of the
cluster otherwise), `orientation` (the sign of the determinant of the
tile's isometry, `1` for every tile) and `shape`. The metadata contain
the substitution matrix of the clusters in `matrix` (entry \\(j, i)\\
counts the clusters of type \\j\\ in a supertile of type \\i\\, as in
[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md))
and its Perron-Frobenius eigenvalue in `eigenvalue`.

## Details

Tile(1,1) is the equilateral polygon with 14 edges of unit length whose
turning angles are multiples of 30 degrees, the member with equal edge
lengths of the family Tile(a, b) that contains the hat (Tile(1,
\\\sqrt{3}\\)) and the turtle (Tile(\\\sqrt{3}\\, 1)). It tiles the
plane periodically when reflected copies are allowed, and only
non-periodically when they are not. Replacing each edge by a curve that
bulges alternately to the left and to the right forbids reflected
copies, and the curved tile, the spectre, admits only non-periodic
tilings.

Tiles group into nine clusters: Gamma, the "mystic", holds two tiles,
and the eight others one tile each. One substitution step places eight
copies of the current clusters with rotations by multiples of 60 degrees
and one reflection (the reflection of the whole system, applied at every
level, so that all tiles keep one handedness; after an odd number of
steps the patch is reflected once more, so that every tile is a rotated
and translated copy of the prototile), the Gamma supertile omitting its
third place. The \\9 \times 9\\ substitution matrix has Perron-Frobenius
eigenvalue \\4 + \sqrt{15} \approx 7.873\\.

The construction is a port of Kaplan's spectreviz application (BSD
3-Clause licence, see `inst/COPYRIGHTS`).

## References

Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C. (2024). A
chiral aperiodic monotile. *Combinatorial Theory*, 4(2).
[doi:10.5070/C64264241](https://doi.org/10.5070/C64264241)

Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C. (2024).
An aperiodic monotile. *Combinatorial Theory*, 4(1).
[doi:10.5070/C64163843](https://doi.org/10.5070/C64163843)

## See also

[`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`print.tiling()`](https://robustecologies.github.io/alhamRa/reference/print.tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
s <- spectre_tiling(2)
s
#> ℹ Tiling: Spectre tiling
#>   Construction: substitution of nine spectre clusters from one Delta cluster
#>   Tiles: 71 (Delta 8, Gamma1 8, Gamma2 8, Lambda 1, Phi 14, Pi 7, Psi 10, Sigma 8, Theta 1, Xi 6)
#>   Generations: 2
#>   Symmetry: none (aperiodic)
#>   Bounding box: x [-6.914, 23.48], y [-23.73, 13.51]
summary(s)
#> ℹ Summary of tiling: Spectre tiling
#>   Tiles: 71; total area 581.92682
#>   Delta          count 8, frequency 0.112676, area fraction 0.112676
#>   Gamma1         count 8, frequency 0.112676, area fraction 0.112676
#>   Gamma2         count 8, frequency 0.112676, area fraction 0.112676
#>   Lambda         count 1, frequency 0.014085, area fraction 0.014085
#>   Phi            count 14, frequency 0.197183, area fraction 0.197183
#>   Pi             count 7, frequency 0.098592, area fraction 0.098592
#>   Psi            count 10, frequency 0.140845, area fraction 0.140845
#>   Sigma          count 8, frequency 0.112676, area fraction 0.112676
#>   Theta          count 1, frequency 0.014085, area fraction 0.014085
#>   Xi             count 6, frequency 0.084507, area fraction 0.084507
#>   Edge multiplicities: 1 x 1,456, 2 x 3,248
#>   Interior vertex degrees: 2:3,096, 3:66, 4:16
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(s)

plot(spectre_tiling(2, shape = "hats_turtles"))

```
