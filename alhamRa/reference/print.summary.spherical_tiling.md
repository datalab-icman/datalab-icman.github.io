# Print the summary of a spherical tiling

Print the summary of a spherical tiling

## Usage

``` r
# S3 method for class 'summary.spherical_tiling'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.spherical_tiling`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_tiling.md),
[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)

## Examples

``` r
print(summary(spherical_tiling("dodecahedron")))
#> ℹ Spherical tiling from the dodecahedron
#>    12 tiles of  5 sides: area 1.0471975512, interior angle 120.000000 degrees
#> ✔ Total area 12.56637 (4 pi 12.56637)
```
