# Run a substitution rule

Applies a substitution rule repeatedly to a seed patch and returns the
resulting tiling, optionally joining half-tiles into whole tiles.

## Usage

``` r
substitution_tiling(
  rule,
  generations = 4,
  seed = NULL,
  merge = TRUE,
  boundary = c("keep", "drop"),
  rescale = FALSE,
  verbose = FALSE
)
```

## Arguments

- rule:

  An object of class `substitution_rule`, or the name of a built-in rule
  (see
  [`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md)).

- generations:

  Integer. Number of substitution steps.

- seed:

  `NULL` (one copy of the first prototile) or a data frame with columns
  `type`, `a`, `b` (complex) and `s` (`1` or `-1`), each row a tile
  given as the image of its prototile under \\z \mapsto a\\ \sigma(z) +
  b\\.

- merge:

  Logical. Whether to join half-tiles into whole tiles using the `merge`
  entry of the rule.

- boundary:

  Character. With `merge = TRUE`, `"keep"` keeps unpaired half-tiles on
  the boundary of the patch and `"drop"` removes them.

- rescale:

  Logical. If `TRUE`, coordinates are multiplied by \\\lambda^{n}\\
  after \\n\\ generations, so that the tiles keep the size of the
  prototiles and the patch grows; if `FALSE`, the patch keeps the size
  of the seed and the tiles shrink.

- verbose:

  Logical. Whether to report the tile count per generation.

## Value

An object of class `tiling` whose `tiles` table has columns `id`,
`type`, `orientation` (`1` or `-1`, the sign \\s\\ of the similarity,
which separates a tile from its mirror image), `half1` and `half2` (the
rows of the substitution state that form the tile; `half2` is `NA` for a
tile made of one piece) and, after merging, `half` (`TRUE` for unpaired
half-tiles). The metadata records the rule, the inflation factor, the
number of generations and, in `substitution`, the rule object and the
final state (`type`, `a`, `b`, `s` of every piece), from which
decorations and seeds are derived.

## Details

Each tile is stored as a prototile type and a similarity, so one
generation composes every tile's similarity with the similarities of the
children of its type, vectorised over all tiles of that type. After
\\n\\ generations a tile of type \\i\\ has produced \\(M^n)\_{ji}\\
tiles of type \\j\\, with \\M\\ the substitution matrix. Half-tiles
(such as the Robinson triangles of the Penrose tilings) are joined when
two halves of the same type share the edge named in the rule; vertices
are identified with a tolerance of \\10^{-7}\\ times the longer side of
the bounding box of the patch.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
t <- substitution_tiling("chair", generations = 4)
t
#> ℹ Tiling: Chair
#>   Construction: substitution rule 'Chair', inflation 2
#>   Tiles: 256
#>   Generations: 4
#>   Bounding box: x [0, 2], y [0, 2]
plot(t, fill = "orientation")

```
