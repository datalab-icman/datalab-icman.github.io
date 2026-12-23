# Print a Truchet tiling

Print a Truchet tiling

## Usage

``` r
# S3 method for class 'truchet_tiling'
print(x, ...)
```

## Arguments

- x:

  An object of class `truchet_tiling`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
[`summary.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.truchet_tiling.md),
[`plot.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.truchet_tiling.md)

## Examples

``` r
truchet_tiling(10, seed = 3)
#> ℹ Truchet tiling: 10 x 10 quarter-circle tiles
#>   Curves 27: 7 closed loops and 20 open paths; longest 33 arcs
```
