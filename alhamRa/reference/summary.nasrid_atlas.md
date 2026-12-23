# Summarise an atlas of Nasrid mosaics

Summarise an atlas of Nasrid mosaics

## Usage

``` r
# S3 method for class 'nasrid_atlas'
summary(object, ...)
```

## Arguments

- object:

  An object of class `nasrid_atlas`.

- ...:

  Ignored.

## Value

An object of class `summary.nasrid_atlas`: a list with `groups` (a table
of wallpaper groups by polygon), `missing` (the wallpaper groups that no
type of the atlas realises) and `shrunk` (the types whose cuts were made
shallower).

## See also

[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md),
[`print.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.nasrid_atlas.md),
[`plot.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/plot.nasrid_atlas.md)

## Examples

``` r
summary(nasrid_atlas("triangle"))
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
```
