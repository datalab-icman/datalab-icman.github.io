# Plot a star pattern

Plot a star pattern

## Usage

``` r
# S3 method for class 'star_pattern'
plot(
  x,
  show_tiling = TRUE,
  colour = "#2A1766",
  linewidth = 0.6,
  tiling_colour = "grey70",
  fill = NA,
  palette = "nazari",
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

  An object of class `star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

- show_tiling:

  Logical. Whether the substrate is drawn under the pattern.

- colour:

  Colour of the pattern lines.

- linewidth:

  Width of the pattern lines.

- tiling_colour:

  Colour of the outlines of the substrate.

- fill:

  Fill of the substrate tiles: `NA` for none, or a column of the `tiles`
  table passed to
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- palette:

  Palette for `fill`, as in
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- mode:

  Character, `"art"` or `"math"`, as in
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- background:

  Background colour of the art mode.

- title, subtitle, caption:

  Optional labels.

- ...:

  Unused.

## Value

A `ggplot` object, invisibly.

## Details

In the mathematical mode the subtitle states the contact angle and the
separation of the contact points, and the caption the counts.

## References

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.star_pattern.md),
[`summary.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.star_pattern.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)

## Examples

``` r
p <- hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)
plot(p)

plot(p, mode = "math", fill = "type", palette = "zellige")
```
