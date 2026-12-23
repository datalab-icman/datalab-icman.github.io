# Print a symmetric quilt

Print a symmetric quilt

## Usage

``` r
# S3 method for class 'symmetric_quilt'
print(x, ...)
```

## Arguments

- x:

  An object of class `symmetric_quilt`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md),
[`summary.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_quilt.md),
[`plot.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_quilt.md)

## Examples

``` r
print(symmetric_quilt("hexagonal", weights = c(0.3, -0.2), n_iter = 1e5, res = 100))
#> ℹ Symmetric quilt: hexagonal lattice, map with group p6m
#>   Points 1e+05; largest Lyapunov exponent 0.9871; cells visited 85.0%
```
