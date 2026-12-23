# Print the summary of a symmetric quilt

Print the summary of a symmetric quilt

## Usage

``` r
# S3 method for class 'summary.symmetric_quilt'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.symmetric_quilt`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_quilt.md),
[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md)

## Examples

``` r
print(summary(symmetric_quilt("hexagonal", weights = c(0.3, -0.2), n_iter = 1e5, res = 100)))
#> ℹ Symmetric quilt on the hexagonal lattice, map group p6m
#>   Fourier distance of the density from its image under the rotation: 0.0572
#>   Fourier distance of the density from its image under the reflection: 0.0575
#> ✔ Largest Lyapunov exponent 0.9871; cells visited 85.0%
```
