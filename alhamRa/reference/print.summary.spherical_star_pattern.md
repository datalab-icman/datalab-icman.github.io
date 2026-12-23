# Print the summary of a spherical star pattern

Print the summary of a spherical star pattern

## Usage

``` r
# S3 method for class 'summary.spherical_star_pattern'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.spherical_star_pattern`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_star_pattern.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_star_pattern.md)

## Examples

``` r
print(summary(hankin(spherical_tiling("dodecahedron"), angle = 54)))
#> ℹ Hankin's method on the dodecahedron at 54 degrees
#>    5 sides: segment 0.3376909468 (closed form 0.3376909468), meeting angle 222.276047 (closed form 222.276047)
#> ✔ Largest difference 7.11e-15
```
