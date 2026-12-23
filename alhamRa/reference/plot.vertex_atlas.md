# Plot a vertex atlas

Draws one panel per vertex class with the tiles around its
representative vertex.

## Usage

``` r
# S3 method for class 'vertex_atlas'
plot(x, palette = "nazari", ncol = 4, ...)
```

## Arguments

- x:

  An object of class `vertex_atlas`.

- palette:

  Character. Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- ncol:

  Integer. Number of panel columns.

- ...:

  Unused.

## Value

A `ggplot` object, invisibly.

## Details

Each panel is translated so that its vertex sits at the origin (marked
by a point); all panels share one scale, so tile sizes compare across
panels. Panel titles give the established name, where there is one, and
the relative frequency.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`print.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.vertex_atlas.md),
[`summary.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.vertex_atlas.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
plot(vertex_atlas(penrose_tiling("P2", generations = 6)))
```
