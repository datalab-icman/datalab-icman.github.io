# Print the summary of a Truchet tiling

Print the summary of a Truchet tiling

## Usage

``` r
# S3 method for class 'summary.truchet_tiling'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.truchet_tiling`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.truchet_tiling.md),
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)

## Examples

``` r
print(summary(truchet_tiling(100, seed = 2)))
#> ℹ Truchet tiling: 100 x 100 smith tiles
#>   Tiles by orientation 5061, 4939
#>   Closed loops 935, open paths 200, longest curve 2,217 arcs
#> ⚠ Too few closed loops with radius of gyration from 4 to 12.5 to fit the hull exponent
```
