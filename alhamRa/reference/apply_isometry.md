# Apply an isometry to points

Apply an isometry to points

## Usage

``` r
apply_isometry(g, xy)
```

## Arguments

- g:

  An object of class `isometry`.

- xy:

  Points as a two-column matrix, a data frame with columns `x` and `y`,
  or a complex vector.

## Value

Transformed points in the same form as the input: a complex vector for
complex input, a two-column matrix otherwise.

## Details

The map \\z \mapsto a\\\sigma(z) + b\\ is applied to every point at
once.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
apply_isometry(rotation(pi / 2), cbind(c(1, 0), c(0, 1)))
#>                  x            y
#> [1,]  6.123234e-17 1.000000e+00
#> [2,] -1.000000e+00 6.123234e-17
apply_isometry(reflection(pi / 4), 2 + 1i)
#> [1] 1+2i
```
