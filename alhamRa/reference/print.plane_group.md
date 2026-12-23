# Print a plane group

Print a plane group

## Usage

``` r
# S3 method for class 'plane_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `plane_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md)

## Examples

``` r
print(wallpaper_group("p31m"))
#> ℹ Wallpaper group p31m
#>   Orbifold symbol: 3*3, cost 2
#>   Lattice: hexagonal
#>   Point group: D3 of order 6
#>   Coset representatives: 6
#>   Area of the fundamental domain: 0.144338
```
