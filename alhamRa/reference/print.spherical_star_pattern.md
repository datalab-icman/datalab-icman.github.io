# Print a spherical star pattern

Print a spherical star pattern

## Usage

``` r
# S3 method for class 'spherical_star_pattern'
print(x, ...)
```

## Arguments

- x:

  An object of class `spherical_star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
  applied to a
  [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md).

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`summary.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_star_pattern.md),
[`plot.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_star_pattern.md),
[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)

## Examples

``` r
print(hankin(spherical_tiling("icosahedron"), angle = 60))
#> ℹ Spherical star pattern: Hankin's method on the icosahedron
#>   Contact angle: 60 degrees; tiles 20; segments 120
```
