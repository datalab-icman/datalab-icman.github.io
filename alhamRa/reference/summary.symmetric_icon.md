# Summarise a symmetric icon

Summarise a symmetric icon

## Usage

``` r
# S3 method for class 'symmetric_icon'
summary(object, ...)
```

## Arguments

- object:

  An object of class `symmetric_icon`.

- ...:

  Ignored.

## Value

An object of class `summary.symmetric_icon`: a list with `moments` (a
data frame with columns `k` and `scaled_moment`, the value of
\\\|\langle z^k\rangle\| / \langle\|z\|^k\rangle\\), `lyapunov`,
`group`, `map_group`, `occupied` (the fraction of grid cells visited)
and the parameters.

## See also

[`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md),
[`print.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_icon.md),
[`plot.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_icon.md)

## Examples

``` r
summary(symmetric_icon(-2.08, 1, -0.1, 0.167, n = 7, n_iter = 1e5, res = 200))
#> ℹ Symmetric icon: lambda -2.08, alpha 1, beta -0.1, gamma 0.167, omega 0, n 7
#>   Scaled moments: 0.0001 0.0203 0.0009 0.0046 0.0071 0.0010 0.4341
#> ✔ Largest Lyapunov exponent 0.2414; attractor group D1 within map group D7; cells visited 29.9%
```
