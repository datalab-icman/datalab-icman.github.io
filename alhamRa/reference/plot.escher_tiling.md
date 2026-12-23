# Plot an Escher tiling

Draws the tiles in the colours of Tactile's colouring of the type, which
is perfect for most types but not for all (see
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)),
with the motif's features and inset contours in ink.

## Usage

``` r
# S3 method for class 'escher_tiling'
plot(
  x,
  palette = "tessellation",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.45,
  crop = 0.8,
  ...
)
```

## Arguments

- x:

  An object of class `escher_tiling`.

- palette:

  Character: a palette of
  [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  or of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional vector of colours, one per colour class, overriding
  `palette`.

- ink:

  Colour of outlines and features.

- background:

  Background colour.

- linewidth:

  Width of tile outlines.

- crop:

  Fraction of the window kept around its centre.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
# \donttest{
fit <- escherize(escher_motif("bird"), types = c(1, 4, 28))
plot(escher_tiling(fit, insets = 1), palette = "woodcut")

# }
```
