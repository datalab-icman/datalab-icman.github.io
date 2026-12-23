# Summarise a star pattern

Summarise a star pattern

## Usage

``` r
# S3 method for class 'star_pattern'
summary(object, ...)
```

## Arguments

- object:

  An object of class `star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

- ...:

  Unused.

## Value

An object of class `summary.star_pattern`: a list with `by_type` (a data
frame with one row per tile type and columns `type`, `tiles`,
`segments`, `length` (the total length of the motifs of that type),
`length_per_tile` and `unmatched`), `crossings` (the number of proper
crossings between segments inside tiles), `total_length` and `meta`.

## Details

A motif is the set of paths inside one tile. Tiles of one type that are
congruent receive congruent motifs, so `length_per_tile` is the motif
length when the type names one shape; the crossings counted are those
where two paths of one tile cross, which together with the X at every
interior edge are the crossings that
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
alternates.

## References

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.star_pattern.md),
[`plot.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.star_pattern.md),
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)

## Examples

``` r
summary(hankin(archimedean_tiling("4.6.12", window = 6), angle = 60))
#> ℹ Summary of star pattern: Star pattern on the Truncated trihexagonal tiling 4.6.12
#>   Dodecagon      tiles 14, segments 336, motif length 16.392305
#>   Hexagon        tiles 21, segments 252, motif length 6.000000
#>   Square         tiles 31, segments 248, motif length 2.928203
#>   Total length 446.26657; crossings inside tiles 0
```
