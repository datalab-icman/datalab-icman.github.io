# Plot a hyperbolic star pattern

Draws the pattern in its model, with the stars at the tile centres
coloured by the perfect colouring of the rotation group of the tiling,
the rosettes around the vertices in one ground colour, and the lines as
bands whose width follows hyperbolic size.

## Usage

``` r
# S3 method for class 'hyperbolic_star_pattern'
plot(
  x,
  palette = "nazari",
  colours = NULL,
  ground = "#F5F0E6",
  ink = "#1A1A1A",
  band = "#E9D8A6",
  background = "#F5F0E6",
  linewidth = 2.4,
  ...
)
```

## Arguments

- x:

  An object of class `hyperbolic_star_pattern`.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
  or
  [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  for the stars, whose colours equal to `ground`, `band` or `background`
  are skipped.

- colours:

  Optional colours of the stars, one per colour class of the tiling.

- ground:

  Colour of the rosettes around the vertices.

- ink:

  Colour of the band edges and of the boundary of the model.

- band:

  Colour of the bands, or `NA` for plain lines in `ink`.

- background:

  Colour outside the model.

- linewidth:

  Width of the bands at the centre of the disk.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The width of a band at a tile is `linewidth` times the factor by which
the model scales hyperbolic length at the centre of the tile: \\1 -
\|z\|^2\\ in the Poincaré disk, \\\mathrm{Im}\\w\\ in the upper
half-plane, capped at 1.5.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.hyperbolic_star_pattern.md),
[`summary.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.hyperbolic_star_pattern.md),
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md),
[`plot.hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_tiling.md)

## Examples

``` r
plot(hankin(hyperbolic_tiling(8, 3, colours = 3, min_size = 0.02), angle = 67.5))
```
