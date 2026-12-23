# Atlas of the Nasrid mosaics

Builds the mosaic of every isohedral type that deforms a regular tiling,
for a gallery of all the single-tile Nasrid mosaics.

## Usage

``` r
nasrid_atlas(
  polygon = c("triangle", "square", "hexagon"),
  cut = c("notch", "zigzag", "step", "arc"),
  depth = NULL,
  window = 1.7
)
```

## Arguments

- polygon:

  Character: one or more of `"triangle"`, `"square"` and `"hexagon"`.

- cut, depth:

  Shape and depth of the cuts, as in
  [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md).

- window:

  Numeric: half-width of each panel in units of the square root of the
  tile area.

## Value

An object of class `nasrid_atlas`, a list with `table` (the rows of
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
for the polygons asked, with a column `depth` for the depth used) and
`mosaics` (a list of `nasrid_mosaic` objects in the same order).

## Details

The atlas holds one mosaic for each of the 56 types of
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
(8 on the triangle, 29 on the square, 19 on the hexagon), every one with
generic cuts, so each panel shows the full symmetry group of its type
and no larger one.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`print.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.nasrid_atlas.md),
[`summary.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.nasrid_atlas.md),
[`plot.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/plot.nasrid_atlas.md),
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md),
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)

## Examples

``` r
a <- nasrid_atlas("triangle")
a
#> ℹ Atlas of Nasrid mosaics: 8 isohedral types
#>   Triangle (8): IH83 IH84 IH85 IH86 IH88 IH90 IH91 IH93
#>   Cuts: notch
summary(a)
#> ℹ Wallpaper groups of 8 Nasrid types
#>      
#>       triangle
#>   p2         1
#>   cm         1
#>   pmg        1
#>   pgg        1
#>   cmm        1
#>   p6         2
#>   p6m        1
#>   Groups not realised: p1, pm, pg, pmm, p4, p4m, p4g, p3, p3m1, p31m
# \donttest{
plot(a)

# }
```
