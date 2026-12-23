# Plot a tiling

Draws a tiling with ggplot2, filling the tiles by prototile, by
orientation, by any tile attribute or by explicit colours.

## Usage

``` r
# S3 method for class 'tiling'
plot(
  x,
  fill = "type",
  palette = "nazari",
  colours = NULL,
  border = "grey15",
  linewidth = 0.15,
  mode = c("art", "math"),
  background = "#F5F0E6",
  title = NULL,
  subtitle = NULL,
  caption = NULL,
  ...
)
```

## Arguments

- x:

  An object of class `tiling`.

- fill:

  Character. `"type"` (default) colours by prototile; `"orientation"`
  separates each prototile from its mirror image; `"none"` draws
  outlines only; the name of a column of `x$tiles` colours by that
  attribute; a single colour fills every tile; a vector of
  `nrow(x$tiles)` colours is used as given.

- palette:

  Character. Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional named character vector mapping fill levels to colours; it
  overrides `palette`.

- border:

  Character. Colour of the tile edges, or `NA` for none.

- linewidth:

  Numeric. Width of the tile edges in ggplot2 units.

- mode:

  Character. `"art"` draws on a plain background without axes or titles
  unless given; `"math"` draws axes, a title, a subtitle and a caption.

- background:

  Character. Background colour in art mode.

- title, subtitle, caption:

  Character or `NULL`. Plot labels; in math mode `NULL` uses defaults
  built from the tiling metadata.

- ...:

  Unused.

## Value

A `ggplot` object, invisibly. Every plot method of the package draws its
figure and returns it invisibly; with `options(alhamRa.draw = FALSE)`
they build the figure without drawing it, so that several figures can be
composed, for example with patchwork.

## Details

Tiles are drawn with
[`geom_polygon()`](https://ggplot2.tidyverse.org/reference/geom_polygon.html)
in the order stored, under
[`coord_equal()`](https://ggplot2.tidyverse.org/reference/coord_fixed.html)
so that angles are preserved. A numeric attribute with more than 12
distinct values is mapped to a continuous ramp of the palette; every
other attribute is treated as discrete, with levels sorted
alphabetically before the palette colours are assigned.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`print.tiling()`](https://robustecologies.github.io/alhamRa/reference/print.tiling.md),
[`summary.tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.tiling.md),
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 5)
plot(t)

plot(t, fill = "orientation", palette = "zellige", mode = "math")

```
