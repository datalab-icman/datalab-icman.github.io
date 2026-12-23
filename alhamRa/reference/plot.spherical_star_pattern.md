# Plot a spherical star pattern

Draws the pattern on a globe or in stereographic projection, with the
stars coloured by the number of sides of their tile, the rosettes around
the vertices in one ground colour and the lines as bands.

## Usage

``` r
# S3 method for class 'spherical_star_pattern'
plot(
  x,
  view = NULL,
  projection = c("orthographic", "stereographic"),
  palette = "nazari",
  colours = NULL,
  ground = "#F5F0E6",
  ink = "#1A1A1A",
  band = "#E9D8A6",
  background = "#F5F0E6",
  linewidth = 1.6,
  radius = 2.4,
  ...
)
```

## Arguments

- x:

  An object of class `spherical_star_pattern`.

- view, projection, radius:

  As in
  [`plot.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_tiling.md).

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
  for the stars, whose colours equal to `ground`, `band` or `background`
  are skipped.

- colours:

  Optional colours of the stars, one per tile size in increasing order.

- ground:

  Colour of the rosettes around the vertices.

- ink:

  Colour of the band edges.

- band:

  Colour of the bands, or `NA` for plain lines.

- background:

  Background colour.

- linewidth:

  Width of the bands at the centre of the view.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.spherical_star_pattern.md),
[`summary.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_star_pattern.md),
[`plot.spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_tiling.md)

## Examples

``` r
plot(hankin(spherical_tiling("truncated icosahedron"), angle = 60))
```
