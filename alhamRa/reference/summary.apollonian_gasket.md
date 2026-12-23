# Summarise an Apollonian circle packing

Summarise an Apollonian circle packing

## Usage

``` r
# S3 method for class 'apollonian_gasket'
summary(object, ...)
```

## Arguments

- object:

  An object of class `apollonian_gasket`.

- ...:

  Ignored.

## Value

An object of class `summary.apollonian_gasket`: a list with `n_circles`,
`descartes` (the largest relative residual of Descartes' relation),
`integral` (whether every curvature is an integer, `NA` for a root that
is not integral), `exponent` (the slope of \\\log N(K)\\ against \\\log
K\\ over the upper decade of curvatures, an estimate of the exponent
\\\delta\\), `counts` (a data frame of \\K\\ and \\N(K)\\) and the
metadata.

## Details

The slope is fitted by least squares to \\\log N(K)\\ at 20 values of
\\K\\ spaced geometrically from `max_curvature / 10` to `max_curvature`;
the error term of the asymptotic count makes it approach \\\delta\\
slowly.

## See also

[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md),
[`print.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/print.apollonian_gasket.md),
[`plot.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/plot.apollonian_gasket.md)

## Examples

``` r
summary(apollonian_gasket(c(-1, 2, 2, 3), max_curvature = 1000))
#> ℹ Apollonian circle packing: 3,329 circles
#>   Largest relative residual of Descartes' relation 0
#> ✔ Integral root; every curvature is an integer
#>   Slope of log N(K) against log K over the upper decade 1.297 (the asymptotic exponent is about 1.3057)
```
