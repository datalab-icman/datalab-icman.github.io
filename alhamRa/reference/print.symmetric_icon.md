# Print a symmetric icon

Print a symmetric icon

## Usage

``` r
# S3 method for class 'symmetric_icon'
print(x, ...)
```

## Arguments

- x:

  An object of class `symmetric_icon`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md),
[`summary.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_icon.md),
[`plot.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_icon.md)

## Examples

``` r
print(symmetric_icon(-2.08, 1, -0.1, 0.167, n = 7, n_iter = 1e5, res = 200))
#> ℹ Symmetric icon: map with group D7, attractor with group D1
#>   Points 1e+05; largest Lyapunov exponent 0.2414; window half-width 1.286
```
