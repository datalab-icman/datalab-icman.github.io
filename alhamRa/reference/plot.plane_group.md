# Plot a plane group

Draws the symmetry elements of a plane group in the style of the
International Tables: mirrors as solid lines, glide axes as dashed
lines, rotation centres as a lens (order 2), triangle, square or
hexagon, the fundamental domain shaded, and the orbit of a motif without
symmetry.

## Usage

``` r
# S3 method for class 'plane_group'
plot(x, cells = 1, motif = TRUE, ...)
```

## Arguments

- x:

  An object of class `plane_group`.

- cells:

  Integer. For a wallpaper group, the number of conventional cells drawn
  along each basis vector; for a frieze group, the number of periods
  drawn.

- motif:

  Logical. Whether to draw the orbit of the default motif of
  [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md).

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)

## Examples

``` r
plot(wallpaper_group("p4g"))

plot(frieze_group("pma2"))

plot(rosette_group(6, dihedral = TRUE))

```
