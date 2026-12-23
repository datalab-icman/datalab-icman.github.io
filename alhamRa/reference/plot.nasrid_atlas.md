# Plot an atlas of Nasrid mosaics

Draws every mosaic of the atlas in its own panel, labelled with the
isohedral type and the wallpaper group.

## Usage

``` r
# S3 method for class 'nasrid_atlas'
plot(
  x,
  palette = "nazari",
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.3,
  ncol = 8,
  labels = TRUE,
  ...
)
```

## Arguments

- x:

  An object of class `nasrid_atlas`.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- ink:

  Colour of the outlines.

- background:

  Background colour.

- linewidth:

  Outline width.

- ncol:

  Integer. Number of panel columns.

- labels:

  Logical. Whether to label the panels and add a title.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

Each mosaic is scaled so that its tile has unit area and is centred on
its prototile, so the panels compare shapes at one scale.

## See also

[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md),
[`print.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.nasrid_atlas.md),
[`summary.nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/summary.nasrid_atlas.md),
[`plot.nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/plot.nasrid_mosaic.md)

## Examples

``` r
# \donttest{
plot(nasrid_atlas("triangle"), ncol = 4)

# }
```
