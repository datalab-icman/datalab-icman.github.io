# Plot a symmetry group found in a pattern

Draws the symmetry elements of the group found by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
over the pattern from which it was found, in the style of
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md):
mirrors as solid lines, glide axes as dashed lines and rotation centres
as a lens (order 2), triangle, square or hexagon.

## Usage

``` r
# S3 method for class 'symmetry_group'
plot(x, pattern = NULL, cells = 2, fill = NULL, palette = "nazari", ...)
```

## Arguments

- x:

  An object of class `symmetry_group`.

- pattern:

  The pattern passed to
  [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md):
  an object of class `tiling`, a two-column matrix or a data frame with
  columns `x` and `y`, or `NULL` to draw the elements alone.

- cells:

  Integer from 1 to 6. Without a pattern, the number of lattice cells
  drawn along each basis vector of a wallpaper group, or of periods of a
  frieze group.

- fill:

  Character or `NULL`. Fill of the tiles, passed to
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md);
  `NULL` takes `"colour"` when the tiling has a `colour` column and
  `"type"` otherwise.

- palette:

  Character. Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
  passed to
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The elements are drawn inside the convex hull of the pattern, or,
without a pattern, inside `cells` lattice cells about the origin (a
strip of `cells` periods for a frieze group, the unit disc about the
centre for a rosette group). Each coset representative is moved by the
lattice translations that cover that region, so every axis and centre of
the group inside it is drawn. An axis is drawn as a mirror when one of
its elements has a glide below \\10^{-3}\\ times the shortest lattice
vector, as in
[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md).
For a coloured pattern the elements are those of the colour-preserving
group.

## See also

[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`print.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/print.symmetry_group.md),
[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
m <- nasrid_mosaic("hueso", window = 5)
g <- identify_symmetry(m)
plot(g, m)

```
