# Equality of two isometries up to a tolerance

Equality of two isometries up to a tolerance

## Usage

``` r
isometries_equal(g, h, tol = 1e-09)
```

## Arguments

- g, h:

  Objects of class `isometry`.

- tol:

  Numeric tolerance on the complex parameters.

## Value

A logical scalar.

## Details

Two maps are equal when their orientations agree and their parameters
\\a\\ and \\b\\ differ by less than `tol` in modulus.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`solve.isometry()`](https://robustecologies.github.io/alhamRa/reference/solve.isometry.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
isometries_equal(rotation(pi)^2, identity_isometry())
#> [1] TRUE
```
