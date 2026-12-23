# Print the summary of an Apollonian circle packing

Print the summary of an Apollonian circle packing

## Usage

``` r
# S3 method for class 'summary.apollonian_gasket'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.apollonian_gasket`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/summary.apollonian_gasket.md),
[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md)

## Examples

``` r
print(summary(apollonian_gasket(c(-1, 2, 2, 3), max_curvature = 500)))
#> ℹ Apollonian circle packing: 1,325 circles
#>   Largest relative residual of Descartes' relation 0
#> ✔ Integral root; every curvature is an integer
#>   Slope of log N(K) against log K over the upper decade 1.301 (the asymptotic exponent is about 1.3057)
```
