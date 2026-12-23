# Plot a Truchet tiling

Plot a Truchet tiling

## Usage

``` r
# S3 method for class 'truchet_tiling'
plot(
  x,
  colour_by = c("parity", "loop"),
  colours = NULL,
  palette = "nazari",
  ink = "#1A1A1A",
  linewidth = 0.3,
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

  An object of class `truchet_tiling`.

- colour_by:

  For Smith tiles, `"parity"` fills the regions bounded by the curves in
  two colours by the parity of the lattice corners they contain, and
  `"loop"` draws every curve in a colour set by the logarithm of its
  number of arcs.

- colours:

  Two colours of the regions or of the triangles, or the colours of the
  ramp of `"loop"`; `NULL` takes them from `palette`.

- palette:

  Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- ink:

  Colour of the curves.

- linewidth:

  Width of the curves; 0 omits them in `"parity"`.

- background:

  Background colour.

- mode:

  `"art"` without axes or `"math"` with axes, title, subtitle and
  caption.

- title, subtitle, caption:

  Optional labels.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
[`print.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.truchet_tiling.md),
[`summary.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.truchet_tiling.md)

## Examples

``` r
tt <- truchet_tiling(20, seed = 4)
plot(tt)

plot(tt, colour_by = "loop", mode = "math")
```
