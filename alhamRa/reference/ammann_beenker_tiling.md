# Ammann-Beenker tiling

Builds a patch of the Ammann-Beenker tiling of rhombs and squares, the
eightfold analogue of the Penrose rhomb tiling.

## Usage

``` r
ammann_beenker_tiling(
  generations = 3,
  seed = "star",
  merge = TRUE,
  boundary = c("drop", "keep"),
  radius = NULL,
  rescale = FALSE,
  verbose = FALSE
)
```

## Arguments

- generations:

  Integer. Number of substitution steps.

- seed:

  Character: `"star"` (eight rhombs around a point, the default),
  `"rhomb"` or `"square"`; a star code returned by
  [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md);
  or a data frame of pieces as accepted by
  [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md).

- merge:

  Logical. Whether to join half-squares into squares.

- boundary:

  Character. `"drop"` or `"keep"` the half-squares left unpaired on the
  boundary.

- radius:

  Numeric or `NULL`. If given, keeps only the tiles that lie entirely
  within this distance of the origin.

- rescale:

  Logical. If `TRUE`, tiles keep unit edge length.

- verbose:

  Logical. Whether to report the tile count per generation.

## Value

An object of class `tiling` with tile types `"rhomb"` and `"square"`
(and `"tri"` for unpaired halves when `boundary = "keep"`).

## Details

The prototiles are a rhomb with angles \\45^\circ\\ and \\135^\circ\\
and a square, both with unit edges. Inflation by the silver mean
\\\delta = 1 + \sqrt 2\\ divides a rhomb into three rhombs and four
half-squares and a half-square into two rhombs and three half-squares;
the substitution matrix \\\begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}\\
has eigenvalues \\3 \pm 2\sqrt 2 = \delta^{\pm 2}\\. Half-squares have a
chirality, recorded in the order of their vertices, and two half-squares
of opposite chirality sharing their hypotenuse form a square. The six
vertex stars of the tiling, with between three and eight tiles at a
vertex, all occur after three generations from the star seed.

## References

Ammann, R., Grünbaum, B. and Shephard, G. C. (1992). Aperiodic tiles.
*Discrete and Computational Geometry*, 8(1), 1-25.
[doi:10.1007/BF02293033](https://doi.org/10.1007/BF02293033)

Socolar, J. E. S. (1989). Simple octagonal and dodecagonal
quasicrystals. *Physical Review B*, 39(15), 10519-10551.
[doi:10.1103/PhysRevB.39.10519](https://doi.org/10.1103/PhysRevB.39.10519)

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
ab <- ammann_beenker_tiling(3)
ab
#> ℹ Tiling: Ammann-Beenker tiling
#>   Construction: substitution rule 'Ammann-Beenker', inflation 2.414214
#>   Tiles: 1,312 (rhomb 792, square 520)
#>   Generations: 3
#>   Bounding box: x [-1.707, 1.707], y [-1.707, 1.707]
plot(ab, palette = "zellige")

vertex_atlas(ab)
#> ℹ Vertex atlas of Ammann-Beenker tiling
#>   Interior vertices: 1,185; classes: 6
#>        520   0.43882  3 tiles: Rhomb 135°, Rhomb 135°, Square 90°
#>        392   0.33080  4 tiles: Rhomb 135°, Square 90°, Rhomb 45°, Square 90°
#>        160   0.13502  5 tiles: Rhomb 45°, Square 90°, Rhomb 45°, Square 90°, Square 90°
#>         80   0.06751  6 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Square 90°, Rhomb 45°, Square 90°
#>         25   0.02110  8 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°
#>          8   0.00675  7 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Square 90°
```
