# Print a vertex atlas

Print a vertex atlas

## Usage

``` r
# S3 method for class 'vertex_atlas'
print(x, ...)
```

## Arguments

- x:

  An object of class `vertex_atlas`.

- ...:

  Unused.

## Value

`x`, invisibly.

## Details

One line per vertex class, most frequent first, with its count, relative
frequency and composition.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`summary.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.vertex_atlas.md),
[`plot.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/plot.vertex_atlas.md)

## Examples

``` r
print(vertex_atlas(penrose_tiling("P3", generations = 5)))
#> ℹ Vertex atlas of Penrose rhomb tiling (P3)
#>   Interior vertices: 386; classes: 7
#>        155   0.40155  3 tiles: Thick 108°, Thick 108°, Thin 144°
#>         80   0.20725  5 tiles: Thick 108°, Thick 108°, Thin 36°, Thick 72°, Thin 36°
#>         60   0.15544  3 tiles: Thick 72°, Thin 144°, Thin 144°
#>         35   0.09067  4 tiles: Thick 72°, Thick 72°, Thick 72°, Thin 144°
#>         25   0.06477  7 tiles: Thick 72°, Thick 72°, Thin 36°, Thin 36°, Thick 72°, Thin 36°, Thin 36°
#>         21   0.05440  5 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thick 72°
#>         10   0.02591  6 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thin 36°, Thin 36°
```
