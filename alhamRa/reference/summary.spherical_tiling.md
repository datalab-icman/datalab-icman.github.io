# Summarise a spherical tiling

Summarise a spherical tiling

## Usage

``` r
# S3 method for class 'spherical_tiling'
summary(object, ...)
```

## Arguments

- object:

  An object of class `spherical_tiling`.

- ...:

  Ignored.

## Value

An object of class `summary.spherical_tiling`: a list with `by_sides` (a
data frame with columns `sides`, `count`, `area` (the area of one tile)
and `angle` (its interior angle in degrees)), `total_area` and
`area_error` (its difference from \\4\pi\\).

## See also

[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md),
[`print.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.spherical_tiling.md),
[`plot.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_tiling.md)

## Examples

``` r
summary(spherical_tiling("truncated icosahedron"))
#> ℹ Spherical tiling from the truncated icosahedron
#>    12 tiles of  5 sides: area 0.2950722634, interior angle 111.381279 degrees
#>    20 tiles of  6 sides: area 0.4512751727, interior angle 124.309360 degrees
#> ✔ Total area 12.56637 (4 pi 12.56637)
```
