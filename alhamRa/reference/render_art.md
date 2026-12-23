# Render an object as a work of art

Draws any object of the package without axes, titles or legends, edge to
edge on a plain background, and writes it to an image file at a chosen
size, for prints, posters, wallpapers and the frames of animations.

## Usage

``` r
render_art(
  x,
  file = NULL,
  width = 2000L,
  height = width,
  res = 300,
  background = "#F5F0E6",
  margin = 0,
  window = NULL,
  ...
)
```

## Arguments

- x:

  Any object of the package with a `plot` method: a tiling, a star
  pattern, an interlace, a hyperbolic or spherical tiling, a symmetric
  icon, and so on.

- file:

  Optional path of the image to write; its extension chooses the format:
  `.png`, `.jpg`, `.tif` (raster) or `.pdf`, `.svg` (vector). Without it
  the figure is drawn on the current device.

- width, height:

  Integers. Size of the image in pixels; `height` defaults to `width`.

- res:

  Numeric. Resolution in pixels per inch; for the vector formats it
  converts the size in pixels to inches.

- background:

  Colour of the background, or `NA` for a transparent one where the
  format allows it.

- margin:

  Numeric. Margin around the figure in points.

- window:

  Optional numeric vector `c(xmin, xmax, ymin, ymax)`: the region drawn,
  in the coordinates of the object, with equal scales on both axes. It
  applies to figures drawn in the plane.

- ...:

  Passed to the `plot` method of `x`, for example `fill`, `palette` or
  `border` for a tiling.

## Value

The figure, a `ggplot` object (or a grob for a Droste image), invisibly.
With `file` the figure is written there and not drawn on the current
device.

## Details

The figure is the one that `plot(x, ...)` builds, with its title,
subtitle, caption, axis labels and legends removed and the theme of
[`ggplot2::theme_void()`](https://ggplot2.tidyverse.org/reference/ggtheme.html)
on the given background; a patchwork of several panels gets the same
theme in each panel. With `window`, the coordinate system is replaced by
[`ggplot2::coord_equal()`](https://ggplot2.tidyverse.org/reference/coord_fixed.html)
on that region without expansion, so that the frames of an animation
keep one scale. Raster files are written with ragg when it is installed,
which draws non-ASCII glyphs correctly, and with the devices of
grDevices otherwise; TIFF needs ragg. A Droste image is a raster
already: it is drawn as it is, and `window` does not apply to it.

## See also

[`animate_tiling()`](https://robustecologies.github.io/alhamRa/reference/animate_tiling.md),
[`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 6, radius = 1)
f <- tempfile(fileext = ".png")
render_art(t, f, width = 600, palette = "embajadores", border = "#C9A227")
file.exists(f)
#> [1] TRUE
render_art(hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5),
           window = c(-2, 2, -2, 2))

```
