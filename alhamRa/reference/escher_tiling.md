# Escher tilings

Tiles the plane with the tile found by
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)
and maps the motif's interior features (eyes, fins, feathers) and
optional inset contours onto every copy.

## Usage

``` r
escher_tiling(fit, window = NULL, insets = 0, inset_step = 0.045)
```

## Arguments

- fit:

  An object of class `escherization`.

- window:

  Window as in
  [`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
  in the tile frame, or `NULL` for about three lattice cells on each
  side.

- insets:

  Integer. Number of inset contours drawn inside each tile, in the
  manner of a woodcut.

- inset_step:

  Numeric. Distance between inset contours, as a fraction of the square
  root of the tile area.

## Value

An object of class `c("escher_tiling", "tiling")`: the tiling of
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)
with additional elements `features` (a list with data frames `lines` and
`eyes`, columns `tile`, `g`, `x`, `y`, and for `eyes` also `layer` and
`fill`) and, when `insets` is positive, `insets` (a data frame with
columns `tile`, `g`, `x`, `y`).

## Details

A feature drawn at a point \\z\\ of the normalised target frame lies at
\\(z - b)/a\\ in the frame of the prototile, with \\z\\ replaced by
\\\bar z\\ for a mirrored fit, where \\z \mapsto az + b\\ is the
similarity found by
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md);
each tile \\(i, j, k)\\ then maps it by aspect \\A_k\\ and the
translation \\i t_1 + j t_2\\. Inset contours are computed once on the
prototile with
[`polyclip::polyoffset()`](https://rdrr.io/pkg/polyclip/man/polyoffset.html)
and mapped in the same way, so all copies are congruent. Feature lines
are clipped to the prototile before they are mapped, so no feature
crosses into a neighbouring tile.

## References

Kaplan, C. S. and Salesin, D. H. (2000). Escherization. *Proceedings of
the 27th Annual Conference on Computer Graphics and Interactive
Techniques (SIGGRAPH 2000)*, 499-510.
[doi:10.1145/344779.345022](https://doi.org/10.1145/344779.345022)

## See also

[`plot.escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_tiling.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)

## Examples

``` r
# \donttest{
fit <- escherize(escher_motif("fish"), types = c(1, 4, 28, 41))
et <- escher_tiling(fit, insets = 2)
et
#> ℹ Tiling: Escher tiling of fish (IH4)
#>   Construction: 2 aspects per translational unit, 3-colouring
#>   Tiles: 433
#>   Bounding box: x [-5.954, 6.101], y [-6.806, 6.808]
plot(et)

# }
```
