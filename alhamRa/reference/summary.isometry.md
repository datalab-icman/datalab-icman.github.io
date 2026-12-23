# Summarise an isometry

Summarise an isometry

## Usage

``` r
# S3 method for class 'isometry'
summary(object, ...)
```

## Arguments

- object:

  An object of class `isometry`.

- ...:

  Unused.

## Value

An object of class `summary.isometry`: the list returned by
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)
with the 3 by 3 homogeneous matrix in `matrix` and the orientation in
`orientation`.

## Details

The homogeneous matrix acts on column vectors \\(x, y, 1)^T\\; its
upper-left block has determinant \\s \|a\|^2\\.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`print.isometry()`](https://robustecologies.github.io/alhamRa/reference/print.isometry.md),
[`plot.isometry()`](https://robustecologies.github.io/alhamRa/reference/plot.isometry.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
summary(glide_reflection(pi / 2, 0.5, point = c(1, 0)))
#> ℹ Summary of plane map: glide reflection
#>   Orientation: opposite (orientation reversing)
#>   Mirror direction: 1.570796 rad (90.0000 degrees)
#>   Point on mirror: (1, 0)
#>   Glide vector: (0, 0.5)
#>   Homogeneous matrix:
#>     -1.0   0.0   2.0
#>      0.0   1.0   0.5
#>      0.0   0.0   1.0
```
