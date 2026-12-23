# Print Newton basins

Print Newton basins

## Usage

``` r
# S3 method for class 'newton_basins'
print(x, ...)
```

## Arguments

- x:

  An object of class `newton_basins`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md),
[`summary.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/summary.newton_basins.md),
[`plot.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/plot.newton_basins.md)

## Examples

``` r
print(newton_basins(n = 4, res = 100))
#> ℹ Newton basins of a polynomial of degree 4
#>   Grid 100 by 100; points without convergence after 80 steps: 1.890%
```
