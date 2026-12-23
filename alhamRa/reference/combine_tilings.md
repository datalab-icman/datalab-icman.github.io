# Combine several tilings into one

Combine several tilings into one

## Usage

``` r
combine_tilings(..., name = "Combined tiling")
```

## Arguments

- ...:

  Objects of class `tiling`.

- name:

  Character. Name of the combined tiling.

## Value

An object of class `tiling` holding all tiles, renumbered, with the
union of the tile attribute columns (missing values filled with `NA`)
and a column `source` giving the position of the input tiling.

## Details

No test of overlap is made; the result is a union of patches.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md),
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md),
[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)

## Examples

``` r
a <- penrose_tiling("P3", generations = 3)
b <- transform_tiling(a, translation(c(3, 0)))
combine_tilings(a, b)
#> ℹ Tiling: Combined tiling
#>   Construction: union of 2 patches
#>   Tiles: 120 (thick 70, thin 50)
#>   Generations: 3
#>   Bounding box: x [-0.9511, 3.951], y [-1, 1]
```
