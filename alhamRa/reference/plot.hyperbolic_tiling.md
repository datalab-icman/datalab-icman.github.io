# Plot a hyperbolic tiling

Draws the tiles in their model (the Poincaré disk unless
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)
has changed it) with outlines whose width shrinks with the scale factor
of the model, so that line weight follows hyperbolic size.

## Usage

``` r
# S3 method for class 'hyperbolic_tiling'
plot(
  x,
  palette = "hyperbolic",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.8,
  arc_colour = "#F5F0E6",
  ...
)
```

## Arguments

- x:

  An object of class `hyperbolic_tiling`.

- palette:

  Character: a palette of
  [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  or
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours, one per colour class.

- ink:

  Colour of outlines, features and the boundary circle.

- background:

  Background colour.

- linewidth:

  Outline width at the centre of the disk.

- arc_colour:

  Colour of the arcs of a
  [`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md).

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The Euclidean size of a tile centred at \\z\\ is its hyperbolic size
times \\(1 - \|z\|^2)/2\\, the inverse of the conformal factor of the
Poincaré metric \\ds = 2\|dz\|/(1 - \|z\|^2)\\; outlines are drawn with
width proportional to \\1 - \|z\|^2\\, or to the column `cf` that
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)
writes for the other models, capped at 1.5.

## See also

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md),
[`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md),
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)

## Examples

``` r
plot(hyperbolic_tiling(5, 4, bend = c(0.2, 0.08), colours = 6, min_size = 0.01))

```
