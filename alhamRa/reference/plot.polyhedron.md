# Plot a polyhedron

Draws the solid in orthographic projection, seen from a chosen
direction, with the faces behind it hidden and the visible faces shaded
by a light from the upper left.

## Usage

``` r
# S3 method for class 'polyhedron'
plot(
  x,
  view = c(25, 20),
  palette = "nazari",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.5,
  ...
)
```

## Arguments

- x:

  An object of class `polyhedron`.

- view:

  Numeric vector of two angles in degrees, the longitude and latitude of
  the direction from which the solid is seen.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md);
  faces are coloured by their number of sides.

- colours:

  Optional colours, one per face size in increasing order.

- ink:

  Colour of the edges.

- background:

  Background colour.

- linewidth:

  Width of the edges.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

A face is visible when its outward normal \\n\\, rotated by the view,
has a positive component toward the viewer; its fill is the palette
colour scaled by \\0.5 + 0.5\max(0, n \cdot \ell)\\ for a unit light
direction \\\ell\\.

## See also

[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`print.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/print.polyhedron.md),
[`summary.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/summary.polyhedron.md),
[`plot.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_tiling.md)

## Examples

``` r
plot(polyhedron("rhombicosidodecahedron"), view = c(20, 25))
```
