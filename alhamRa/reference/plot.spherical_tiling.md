# Plot a spherical tiling

Draws the tiling on a globe in orthographic projection, with the tiles
shaded by a light from the upper left, or flat in stereographic
projection.

## Usage

``` r
# S3 method for class 'spherical_tiling'
plot(
  x,
  view = NULL,
  projection = c("orthographic", "stereographic"),
  palette = "nazari",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.4,
  radius = 2.4,
  ...
)
```

## Arguments

- x:

  An object of class `spherical_tiling`.

- view:

  Numeric vector of two angles in degrees, the longitude and latitude of
  the centre of the view; by default `c(25, 20)` on the globe and the
  centre of a tile with the most sides in stereographic projection.

- projection:

  `"orthographic"` (a globe) or `"stereographic"` (from the point
  opposite the centre of the view).

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md);
  tiles are coloured by their number of sides.

- colours:

  Optional colours, one per tile size in increasing order.

- ink:

  Colour of the edges.

- background:

  Background colour.

- linewidth:

  Width of the edges.

- radius:

  Radius of the stereographic window.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

In orthographic projection a tile is drawn when part of it faces the
viewer, from back to front by the depth of its centre, with the points
of its boundary behind the sphere moved to the limb. The stereographic
projection from the point \\-c\\ opposite the centre \\c\\ of the view
takes \\(x, y, z)\\ in rotated coordinates to \\(x, y)/(1 + z)\\; it is
conformal and takes circles on the sphere to circles or lines.

## See also

[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md),
[`print.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.spherical_tiling.md),
[`summary.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_tiling.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md)

## Examples

``` r
s <- spherical_tiling("truncated icosahedron")
plot(s)

plot(s, projection = "stereographic")
```
