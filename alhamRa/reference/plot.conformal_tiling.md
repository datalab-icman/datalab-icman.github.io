# Plot a conformal tiling

Draws a spiral or lens tiling inside a circular frame, with outlines and
feature lines whose width follows the local magnification of the map, so
that the line weight shrinks with the tiles towards the centre.

## Usage

``` r
# S3 method for class 'conformal_tiling'
plot(
  x,
  palette = "tessellation",
  colours = NULL,
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.9,
  ...
)
```

## Arguments

- x:

  An object of class `conformal_tiling`.

- palette:

  Character: a palette of
  [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  or
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours, one per colour class.

- ink:

  Colour of outlines, features and frame.

- background:

  Background colour.

- linewidth:

  Outline width of the largest tiles.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

Each tile is drawn with outline width proportional to \\\|w'(z_0)\|\\,
the modulus of the derivative of the conformal map at the centre \\z_0\\
of the tile before mapping, normalised by its largest value among the
tiles drawn; a conformal map scales lengths near \\z_0\\ by this factor,
so line weight and tile size shrink together. Everything outside the
disk of radius `radii[2]` is masked.

## See also

[`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md),
[`plot.escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_tiling.md),
[`plot.hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)

## Examples

``` r
p <- isohedral_prototile("IH41", edges = isohedral_edges("IH41", seed = 7))
#> Warning: ⚠ Edge deformations were shrunk by 0.8 so that the outline does not cross itself.
plot(conformal_tiling(p, wrap = c(5, 1), radii = c(0.05, 1)))

```
