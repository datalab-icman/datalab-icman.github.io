# Convert a tiling to a long data frame

Convert a tiling to a long data frame

## Usage

``` r
# S3 method for class 'tiling'
as.data.frame(x, row.names = NULL, optional = FALSE, ...)
```

## Arguments

- x:

  An object of class `tiling`.

- row.names, optional:

  Unused, for compatibility with the generic.

- ...:

  Unused.

## Value

A `data.frame` with one row per vertex: `id`, `x`, `y` and every column
of `x$tiles`.

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)

## Examples

``` r
head(as.data.frame(penrose_tiling("P3", generations = 2)))
#>   id         x        y type orientation  half half1 half2
#> 1  1 0.9510565 0.309017 thin           1 FALSE     1    41
#> 2  1 0.5877853 0.427051 thin           1 FALSE     1    41
#> 3  1 0.2245140 0.309017 thin           1 FALSE     1    41
#> 4  1 0.5877853 0.190983 thin           1 FALSE     1    41
#> 5  2 0.0000000 1.000000 thin          -1 FALSE     2    42
#> 6  2 0.2245140 0.690983 thin          -1 FALSE     2    42
```
