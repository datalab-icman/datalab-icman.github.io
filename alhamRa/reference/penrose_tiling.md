# Penrose tilings

Builds a patch of a Penrose tiling, the rhomb tiling (P3) or the kite
and dart tiling (P2), by repeated substitution of Robinson half-tiles
from a chosen seed.

## Usage

``` r
penrose_tiling(
  type = c("P3", "P2"),
  generations = 5,
  seed = NULL,
  merge = TRUE,
  boundary = c("drop", "keep"),
  radius = NULL,
  rescale = FALSE,
  verbose = FALSE
)
```

## Arguments

- type:

  Character. `"P3"` (thin and thick rhombs) or `"P2"` (kites and darts).

- generations:

  Integer. Number of substitution steps.

- seed:

  Character naming a seed, a star code returned by
  [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
  or a data frame of pieces as accepted by
  [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md).
  For P3: `"wheel"` (ten thin halves around a point, the default),
  `"star"` and `"star_c"` (five thick rhombs around a point, with
  different arrow decorations). For P2: `"sun"` (five kites, the
  default), `"star"` (five darts), `"ace"`, `"deuce"`, `"jack"`,
  `"queen"`, `"king"`, or any star code of the kite and dart tiling.

- merge:

  Logical. Whether to join the half-tiles into rhombs, or kites and
  darts.

- boundary:

  Character. `"drop"` removes half-tiles left unpaired on the boundary
  of the patch; `"keep"` keeps them.

- radius:

  Numeric or `NULL`. If given, keeps only the tiles that lie entirely
  within this distance of the origin.

- rescale:

  Logical. If `TRUE`, tiles keep the size of the prototiles (unit edge
  for P3; long edge 1 and short edge \\1/\varphi\\ for P2, \\\varphi =
  (1 + \sqrt 5)/2\\) and the patch grows with the generations; if
  `FALSE`, the patch keeps the size of the seed and the tiles shrink by
  \\1/\varphi\\ per generation.

- verbose:

  Logical. Whether to report the tile count per generation.

## Value

An object of class `tiling` (see
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md))
with tile types `"thin"` and `"thick"` (P3) or `"kite"` and `"dart"`
(P2), and metadata `family = "penrose"`, `type`, `seed` and the
substitution state.

## Details

Both tilings are built from two triangles of the golden ratio \\\varphi
= (1 + \sqrt 5)/2\\: the golden triangle, with angles \\(36^\circ,
72^\circ, 72^\circ)\\, and the golden gnomon, with angles \\(108^\circ,
36^\circ, 36^\circ)\\. Each substitution step divides every triangle
into two or three triangles scaled by \\1/\varphi\\, so that after \\n\\
steps a patch holds about \\\varphi^{2n}\\ times as many pieces; the
ratio of thick to thin rhombs (and of kites to darts) tends to
\\\varphi\\. Two mirror halves sharing their base form a rhomb; two
mirror halves sharing their axis form a kite or a dart.

The seeds `"wheel"`, `"star"`, `"sun"` and `"star"` (P2) are invariant
under the dihedral group of order 10, which the substitution preserves,
so the patches they grow keep that symmetry. A named vertex seed other
than these is taken from the tiling itself: the pieces around the
nearest interior vertex of the requested star are extracted from a patch
grown from the default seed and rescaled, so every such seed is a legal
patch.

The tilings are aperiodic: no translation maps either tiling onto
itself, because the frequencies of the two tiles stand in the irrational
ratio \\\varphi\\, which no periodic tiling can produce.

## References

Penrose, R. (1979). Pentaplexity: a class of non-periodic tilings of the
plane. *The Mathematical Intelligencer*, 2(1), 32-37.
[doi:10.1007/BF03024384](https://doi.org/10.1007/BF03024384)

Gardner, M. (1977). Mathematical games: extraordinary nonperiodic tiling
that enriches the theory of tiles. *Scientific American*, 236(1).
[doi:10.1038/scientificamerican0177-110](https://doi.org/10.1038/scientificamerican0177-110)

de Bruijn, N. G. (1981). Algebraic theory of Penrose's non-periodic
tilings of the plane. I. *Indagationes Mathematicae (Proceedings)*,
84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258%2881%2990016-0)

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
[`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md)

## Examples

``` r
p3 <- penrose_tiling("P3", generations = 5)
p3
#> ℹ Tiling: Penrose rhomb tiling (P3)
#>   Construction: substitution rule 'Penrose P3', inflation 1.618034
#>   Tiles: 430 (thick 265, thin 165)
#>   Generations: 5
#>   Bounding box: x [-0.9511, 0.9511], y [-1, 1]
summary(p3)
#> ℹ Summary of tiling: Penrose rhomb tiling (P3)
#>   Tiles: 430; total area 2.8377042
#>   thick          count 265, frequency 0.616279, area fraction 0.722119
#>   thin           count 165, frequency 0.383721, area fraction 0.277881
#>   Count ratio thick / thin: 1.606061
#>   Edge multiplicities: 1 x 90, 2 x 815
#>   Interior vertex degrees: 3:215, 4:35, 5:101, 6:10, 7:25
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(p3)

p2 <- penrose_tiling("P2", generations = 5, seed = "star")
plot(p2, palette = "zellige")

```
