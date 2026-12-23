# Plot a Nasrid mosaic

Plot a Nasrid mosaic

## Usage

``` r
# S3 method for class 'nasrid_mosaic'
plot(
  x,
  palette = "nazari",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.5,
  labels = FALSE,
  ...
)
```

## Arguments

- x:

  An object of class `nasrid_mosaic`.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours, one per colour class of the perfect colouring.

- ink:

  Colour of the outlines.

- background:

  Background colour.

- linewidth:

  Outline width.

- labels:

  Logical. Whether to add a title, a subtitle and a caption built from
  the metadata of the mosaic.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

Tiles are filled by their colour class: the colours of a historical
colouring when the mosaic has one, and otherwise the palette colours
that differ from the background, for Tactile's perfect colouring in
which every symmetry of the mosaic permutes the colours. The plot is
cropped to the square window of the mosaic.

## See also

[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md),
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)

## Examples

``` r
plot(nasrid_mosaic("IH55", cut = "step"), palette = "zellige")

plot(nasrid_mosaic("hueso", colouring = "historical"), labels = TRUE)

```
