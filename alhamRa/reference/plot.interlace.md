# Plot an interlace

Plot an interlace

## Usage

``` r
# S3 method for class 'interlace'
plot(
  x,
  fill = "#F5F0E6",
  border = "#2A1766",
  linewidth = 0.35,
  regions = FALSE,
  palette = "nazari",
  colours = NULL,
  mode = c("art", "math"),
  background = "#1F3A5F",
  title = NULL,
  subtitle = NULL,
  caption = NULL,
  ...
)
```

## Arguments

- x:

  An object of class `interlace`, from
  [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md).

- fill:

  Fill of the bands: one colour, or `"strand"` to colour the strands
  from the palette.

- border:

  Colour of the band outlines.

- linewidth:

  Width of the band outlines.

- regions:

  Logical. Whether the regions of the pattern, from
  [`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md),
  are drawn under the bands, coloured by type from `palette`; when
  `fill` is one colour, the palette colours equal to it are left out, so
  that no region takes the colour of the bands.

- palette:

  Palette for the strands or the regions, as in
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- colours:

  Optional vector of colours used in place of `palette`.

- mode:

  Character, `"art"` or `"math"`, as in
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md).

- background:

  Background colour.

- title, subtitle, caption:

  Optional labels.

- ...:

  Unused.

## Value

A `ggplot` object, invisibly.

## Details

The bands are drawn as polygons with holes, so that a closed strand that
never passes under keeps its inner boundary.

## References

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

## See also

[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`print.interlace()`](https://robustecologies.github.io/alhamRa/reference/print.interlace.md),
[`summary.interlace()`](https://robustecologies.github.io/alhamRa/reference/summary.interlace.md),
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md),
[`plot.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.star_pattern.md)

## Examples

``` r
il <- interlace(hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5), width = 0.14)
plot(il)

plot(il, regions = TRUE, palette = "zellige")
```
