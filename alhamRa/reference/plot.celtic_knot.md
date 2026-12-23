# Plot a Celtic knot

Interlaces the strands with
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
and draws the bands.

## Usage

``` r
# S3 method for class 'celtic_knot'
plot(
  x,
  width = 0.5,
  gap = width/4,
  fill = "strand",
  palette = "nazari",
  border = "#1A1A1A",
  linewidth = 0.35,
  background = "#F5F0E6",
  mode = c("art", "math"),
  title = NULL,
  subtitle = NULL,
  caption = NULL,
  ...
)
```

## Arguments

- x:

  An object of class `celtic_knot`.

- width:

  Width of the bands; the crossings lie \\\sqrt 2\\ apart along the
  diagonals.

- gap:

  Gap of an under band at a crossing.

- fill:

  Colour of the bands, or `"strand"` for one colour of `palette` per
  strand, leaving out the colours close to `background`.

- palette:

  Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- border, linewidth:

  Colour and width of the band outlines.

- background:

  Background colour.

- mode:

  `"art"` or `"math"`.

- title, subtitle, caption:

  Optional labels.

- ...:

  Passed to
  [`plot.interlace()`](https://robustecologies.github.io/alhamRa/reference/plot.interlace.md).

## Value

A `ggplot` object, invisibly.

## See also

[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md),
[`print.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/print.celtic_knot.md),
[`summary.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/summary.celtic_knot.md),
[`plot.interlace()`](https://robustecologies.github.io/alhamRa/reference/plot.interlace.md)

## Examples

``` r
plot(celtic_knot(5, 3, p_break = 0.3, seed = 7), fill = "strand")
```
