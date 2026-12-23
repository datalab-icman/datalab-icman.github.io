# Plot an Apollonian circle packing

Draws the circles inside the bounding circle, filled by curvature or by
generation.

## Usage

``` r
# S3 method for class 'apollonian_gasket'
plot(
  x,
  colour_by = c("curvature", "generation"),
  palette = "nazari",
  colours = NULL,
  ground = "#F5F0E6",
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.5,
  ...
)
```

## Arguments

- x:

  An object of class `apollonian_gasket`.

- colour_by:

  `"curvature"` or `"generation"`.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours of the ramp, overriding `palette`.

- ground:

  Colour of the bounding disk, seen in the gaps.

- ink:

  Colour of the outlines.

- background:

  Colour of the plot background.

- linewidth:

  Width of the outlines of the largest circles.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

With `colour_by = "curvature"` the colour of a circle of curvature \\k\\
is read from the ramp at \\(\log k - \log k\_{\min}) / (\log k\_{\max} -
\log k\_{\min})\\ over the circles drawn; outlines thin in proportion to
the square root of the radius.

## See also

[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md),
[`print.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/print.apollonian_gasket.md),
[`summary.apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/summary.apollonian_gasket.md)

## Examples

``` r
plot(apollonian_gasket(c(-1, 2, 2, 3), max_curvature = 300), palette = "alicatado")
```
