# Keep a subset of the tiles of a tiling

Keep a subset of the tiles of a tiling

## Usage

``` r
subset_tiling(x, keep)
```

## Arguments

- x:

  An object of class `tiling`.

- keep:

  Logical vector of length `nrow(x$tiles)`, positive integer indices of
  the tiles to keep, or negative integer indices of the tiles to drop,
  as in `x[-i]`; positive and negative indices cannot be mixed.

## Value

An object of class `tiling` with the kept tiles renumbered \\1, \ldots,
m\\ in their original order.

## Details

Metadata is kept unchanged except for `name`, which is left as is, so a
subset of a Penrose patch still prints as a Penrose tiling.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md),
[`combine_tilings()`](https://robustecologies.github.io/alhamRa/reference/combine_tilings.md),
[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 4)
thick <- subset_tiling(t, t$tiles$type == "thick")
thick
#> ℹ Tiling: Penrose rhomb tiling (P3)
#>   Construction: substitution rule 'Penrose P3', inflation 1.618034
#>   Tiles: 100
#>   Generations: 4
#>   Bounding box: x [-0.9511, 0.9511], y [-1, 1]
subset_tiling(t, -(1:10))
#> ℹ Tiling: Penrose rhomb tiling (P3)
#>   Construction: substitution rule 'Penrose P3', inflation 1.618034
#>   Tiles: 150 (thick 100, thin 50)
#>   Generations: 4
#>   Bounding box: x [-0.9511, 0.9511], y [-1, 1]
```
