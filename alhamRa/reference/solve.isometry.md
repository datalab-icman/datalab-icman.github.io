# Inverse of an isometry

Inverse of an isometry

## Usage

``` r
# S3 method for class 'isometry'
solve(a, b, ...)
```

## Arguments

- a:

  An object of class `isometry`.

- b:

  Unused.

- ...:

  Unused.

## Value

An object of class `isometry`, the inverse map.

## Details

From \\w = a\\\sigma(z) + b\\ follows \\z = \sigma(1/a)\\ \sigma(w) -
\sigma(b/a)\\, with \\\sigma\\ the identity or the conjugation according
to the orientation.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`isometries_equal()`](https://robustecologies.github.io/alhamRa/reference/isometries_equal.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
g <- glide_reflection(pi / 6, 1, point = c(0, 2))
g * solve(g) == identity_isometry()
#> [1] TRUE
```
