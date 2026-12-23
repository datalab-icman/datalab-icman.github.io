# Print an Apollonian circle packing

Print an Apollonian circle packing

## Usage

``` r
# S3 method for class 'apollonian_gasket'
print(x, ...)
```

## Arguments

- x:

  An object of class `apollonian_gasket`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md),
[`summary.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/summary.apollonian_gasket.md),
[`plot.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/plot.apollonian_gasket.md)

## Examples

``` r
print(apollonian_gasket(c(-1, 2, 2, 3), max_curvature = 100))
#> ℹ Apollonian circle packing: root curvatures (-1,  2,  2,  3)
#>   Circles 169 of curvature up to 100; deepest generation 9
```
