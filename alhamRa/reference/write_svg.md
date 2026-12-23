# Write a tiling or a figure as SVG

Writes the tiles of a tiling to a scalable vector graphics file, one
`<path>` element per tile with the exact vertex coordinates, for vector
editors, plotters and laser cutters. Any other object with a `plot`
method is drawn through its figure.

## Usage

``` r
write_svg(
  x,
  file,
  fill = "type",
  palette = "nazari",
  colours = NULL,
  border = "grey15",
  stroke = 0.001,
  background = "#F5F0E6",
  width = 7,
  height = NULL,
  digits = 6L,
  ...
)
```

## Arguments

- x:

  An object of class `tiling`, or any object of the package with a
  `plot` method.

- file:

  Path of the SVG file to write.

- fill, palette, colours:

  How the tiles are filled, as in
  [`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md);
  used for tilings only.

- border:

  Colour of the tile edges, or `NA` for none.

- stroke:

  Numeric. Width of the tile edges as a fraction of the longer side of
  the bounding box.

- background:

  Colour of the background, or `NA` for a transparent one.

- width, height:

  Numeric. Size of the drawing in inches; for a tiling, `height`
  defaults to the value that keeps the aspect ratio of the bounding box.

- digits:

  Integer. Number of decimal places of the coordinates.

- ...:

  Passed to the `plot` method for objects that are not tilings.

## Value

`file`, invisibly.

## Details

For a tiling the coordinates are written in the units of the tiling,
with the second axis negated, because SVG measures it downwards; the
`viewBox` is the bounding box of the tiles. A polygon is written as
`M x1,y1 L x2,y2 ... Z` with `digits` decimals, so the coordinates
round-trip to within \\0.5 \times 10^{-\mathrm{digits}}\\ in the units
of the tiling. Colour names are converted to hexadecimal codes, and a
colour with transparency sets `fill-opacity`. Objects that are not
tilings are drawn by their `plot` method on the SVG device of svglite
when it is installed, or on
[`grDevices::svg()`](https://rdrr.io/r/grDevices/cairo.html) otherwise.

## References

W3C (2011). *Scalable Vector Graphics (SVG) 1.1 (Second Edition)*. W3C
Recommendation, 16 August 2011. <https://www.w3.org/TR/SVG11/>.

## See also

[`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md),
[`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md),
[`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 4)
f <- tempfile(fileext = ".svg")
write_svg(t, f, palette = "zellige")
substr(readLines(f, n = 2)[2], 1, 60)
#> [1] "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"      7in\" he"
```
