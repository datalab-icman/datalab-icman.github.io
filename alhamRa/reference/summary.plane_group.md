# Summarise a plane group

Describes every coset representative of a plane group: its type, its
angle, a fixed point or a point on its axis, and its glide length.

## Usage

``` r
# S3 method for class 'plane_group'
summary(object, ...)
```

## Arguments

- object:

  An object of class `plane_group`.

- ...:

  Ignored.

## Value

An object of class `summary.plane_group`: a list with the group and
`elements`, a data frame with columns `type`, `angle` (degrees: the
rotation angle, or the direction of the axis in \\\[0, 180)\\), `x`, `y`
(the centre of a rotation or a point of an axis, chosen near the origin)
and `glide` (the length of the glide, 0 for a mirror).

## See also

[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md)

## Examples

``` r
summary(wallpaper_group("pgg"))
#> ℹ Wallpaper group pgg (p2gg)
#>   Orbifold symbol: 22x, cost 2
#>   Lattice: rectangular
#>   Point group: D2 of order 4
#>   Coset representatives: 4
#>   Area of the fundamental domain: 0.375
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 180.0 degrees about (0, 0)
#>   3. Glide reflection along the axis at 90.0 degrees through (-0.25, 1.531e-17), glide 0.75
#>   4. Glide reflection along the axis at 0.0 degrees through (0, -0.375), glide 0.5
```
