# Print a tiling

One-screen description of a tiling: name, construction, number of tiles
by prototile, generations and bounding box.

## Usage

``` r
# S3 method for class 'tiling'
print(x, ...)
```

## Arguments

- x:

  An object of class `tiling`.

- ...:

  Unused.

## Value

`x`, invisibly.

## Details

The counts are those of the stored patch; for a substitution tiling the
ratios between them approach the frequencies of the infinite tiling as
the number of generations grows (see
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md)).

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
print(penrose_tiling("P3", generations = 4))
#> ℹ Tiling: Penrose rhomb tiling (P3)
#>   Construction: substitution rule 'Penrose P3', inflation 1.618034
#>   Tiles: 160 (thick 100, thin 60)
#>   Generations: 4
#>   Bounding box: x [-0.9511, 0.9511], y [-1, 1]
```
