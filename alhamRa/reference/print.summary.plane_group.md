# Print the summary of a plane group

Print the summary of a plane group

## Usage

``` r
# S3 method for class 'summary.plane_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.plane_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md)

## Examples

``` r
print(summary(frieze_group("pma2")))
#> ℹ Frieze group pma2 (spinning sidle)
#>   Orbifold symbol: 2*∞, cost 2
#>   Point group: D2 of order 4
#>   Coset representatives: 4
#>   Area of the fundamental domain: 0.25 (cut to the strip |y| <= a/2)
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 180.0 degrees about (0, 0)
#>   3. Reflection in the axis at 90.0 degrees through (-0.25, 1.531e-17)
#>   4. Glide reflection along the axis at 0.0 degrees through (0, 0), glide 0.5
```
