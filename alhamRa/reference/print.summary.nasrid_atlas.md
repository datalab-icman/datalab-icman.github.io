# Print the summary of an atlas of Nasrid mosaics

Print the summary of an atlas of Nasrid mosaics

## Usage

``` r
# S3 method for class 'summary.nasrid_atlas'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.nasrid_atlas`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.nasrid_atlas.md),
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md)

## Examples

``` r
print(summary(nasrid_atlas("triangle")))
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
