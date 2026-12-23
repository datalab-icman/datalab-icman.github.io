# Hat tiling by the H, T, P, F metatile substitution

Builds a patch of the tiling of the plane by the hat, the aperiodic
monotile of Smith, Myers, Kaplan and Goodman-Strauss: a polykite of
eight kites of the deltoidal trihexagonal tiling that tiles the plane,
but only non-periodically. The patch is the expansion of one metatile
after a given number of substitution steps, with each hat labelled by
the metatile in which it lies.

## Usage

``` r
hat_tiling(generations = 3, metatile = c("H", "T", "P", "F"), outlines = TRUE)
```

## Arguments

- generations:

  Integer between 0 and 6. Number of substitution steps; 0 returns the
  hats of a single metatile. The number of hats grows by a factor near
  6.85 per step (7,921 hats after 4 steps from an H metatile).

- metatile:

  Character. Type of the top-level metatile: `"H"`, `"T"`, `"P"` or
  `"F"`.

- outlines:

  Logical. Whether to store the outlines of the metatiles of every level
  below the top in `meta$outlines`.

## Value

An object of class `tiling` whose `tiles` table has columns `id`, `type`
(the label of the hat: `"H1"` for the reflected hat of an H metatile,
and `"H"`, `"T"`, `"P"` or `"F"` for the others, after the metatile in
which the hat lies), `orientation` (`1` for a hat, `-1` for a reflected
hat) and `shape` (`"hat"`). The metadata contain the substitution matrix
of the metatiles in `matrix` (entry \\(j, i)\\ counts the children of
type \\j\\ in a metatile of type \\i\\, as in
[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md)),
its Perron-Frobenius eigenvalue in `eigenvalue` and, with
`outlines = TRUE`, a data frame `outlines` with columns `level` (0 for
the metatiles that contain the hats, up to `generations` for the top
metatile), `id`, `type`, `x`, `y`.

## Details

The hat is the polygon with 13 vertices whose edges have lengths 1 and
\\\sqrt{3}\\ (one edge of length 2 joins two collinear unit edges); it
is the union of eight kites of the deltoidal trihexagonal tiling, each
with two edges of length 1, two of length \\\sqrt{3}\\ and area
\\\sqrt{3}\\, so its area is \\8\sqrt{3}\\. In any tiling by hats some
tiles are reflected, and the tiling is never periodic.

Hats group into four metatiles, H (three hats and one reflected hat), T
(one hat), P (two hats) and F (two hats). One substitution step places
the metatiles of the current level into a fixed patch of 29 metatiles by
matching edges, and cuts four larger metatiles out of it; the new H
contains three H, one T, three P and three F, the new T one H, the new P
two H, one P and two F, and the new F two H, one P and three F. The
substitution matrix, whose column \\i\\ lists the children of metatile
\\i\\, \$\$M = \begin{pmatrix} 3 & 1 & 2 & 2 \\ 1 & 0 & 0 & 0 \\ 3 & 0 &
1 & 1 \\ 3 & 0 & 2 & 3 \end{pmatrix}\$\$ (rows and columns in the order
H, T, P, F), has Perron-Frobenius eigenvalue \\\varphi^4 = (7 +
3\sqrt{5})/2 \approx 6.854\\, with \\\varphi\\ the golden ratio, so the
number of hats grows by that factor per step and lengths by
\\\varphi^2\\. The outlines of the higher metatiles are the polygons of
the construction, which guide the placement but do not follow the
boundaries of their hats exactly.

The construction is a port of Kaplan's hatviz application (BSD 3-Clause
licence, see `inst/COPYRIGHTS`); hats are rescaled so that their edges
have lengths 1 and \\\sqrt{3}\\.

## References

Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C. (2024).
An aperiodic monotile. *Combinatorial Theory*, 4(1).
[doi:10.5070/C64163843](https://doi.org/10.5070/C64163843)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`print.tiling()`](https://robustecologies.github.io/alhamRa/reference/print.tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
h <- hat_tiling(3)
h
#> ℹ Tiling: Hat tiling
#>   Construction: H, T, P, F metatile substitution from one H metatile
#>   Tiles: 1,156 (F 336, H 441, H1 147, P 210, T 22)
#>   Generations: 3
#>   Symmetry: none (aperiodic)
#>   Bounding box: x [-101, 79], y [-87.47, 89.2]
summary(h)
#> ℹ Summary of tiling: Hat tiling
#>   Tiles: 1,156; total area 16018.006
#>   F              count 336, frequency 0.290657, area fraction 0.290657
#>   H              count 441, frequency 0.381488, area fraction 0.381488
#>   H1             count 147, frequency 0.127163, area fraction 0.127163
#>   P              count 210, frequency 0.181661, area fraction 0.181661
#>   T              count 22, frequency 0.019031, area fraction 0.019031
#>   Edge multiplicities: 1 x 2,502, 2 x 6,263
#>   Interior vertex degrees: 2:3,591, 3:682, 4:294
#>   ⚠ Not edge-to-edge: some edge lies in more than two tiles or some vertex lies inside an edge of another tile
plot(h)

```
