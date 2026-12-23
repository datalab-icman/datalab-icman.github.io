# Plot a metamorphosis tiling

Draws the strip with colours that emerge from a single ground colour as
the tiles take shape, and features that fade in with them.

## Usage

``` r
# S3 method for class 'metamorphosis_tiling'
plot(
  x,
  palette = "tessellation",
  colours = NULL,
  ground = "#E9E1CF",
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.45,
  ...
)
```

## Arguments

- x:

  An object of class `metamorphosis_tiling`.

- palette:

  Character: a palette of
  [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  or
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours, one per colour class.

- ground:

  Colour of the tiles where the deformation is 0.

- ink:

  Colour of outlines and features.

- background:

  Background colour.

- linewidth:

  Outline width.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The fill of a tile with deformation \\\lambda\\ is the colour \\(1 -
\lambda)\\g + \lambda\\c\\ in sRGB, between the ground colour \\g\\ and
the colour \\c\\ of its class in Tactile's colouring of the isohedral
type, which is perfect for most types but not for all (see
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)).
The strip is cropped to its rectangle.

## See also

[`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md),
[`plot.escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)

## Examples

``` r
p <- isohedral_prototile("IH28", edges = isohedral_edges("IH28", seed = 5))
plot(escher_metamorphosis(p, length = 12, height = 3))

```
