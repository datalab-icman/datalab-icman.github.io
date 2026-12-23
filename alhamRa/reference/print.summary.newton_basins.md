# Print the summary of Newton basins

Print the summary of Newton basins

## Usage

``` r
# S3 method for class 'summary.newton_basins'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.newton_basins`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/summary.newton_basins.md),
[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)

## Examples

``` r
print(summary(newton_basins(n = 5, res = 150)))
#> ℹ Newton basins of a polynomial of degree 5
#>   Root  1.000+0.0000i: fraction 0.1753, mean steps 11.27
#>   Root  0.309+0.9511i: fraction 0.1977, mean steps 10.94
#>   Root -0.809+0.5878i: fraction 0.2144, mean steps 10.45
#>   Root -0.809-0.5878i: fraction 0.2144, mean steps 10.45
#>   Root  0.309-0.9511i: fraction 0.1977, mean steps 10.94
#>   Boundary points 0.2844, of which 0.1204 meet every basin; points without convergence 0.0006
```
