# Animate a sequence of tilings or ornaments

Renders a sequence of objects as the frames of an animated GIF or video:
the generations of a substitution, a phason shift of a multigrid, a
rotation, a change of contact angle, or any other family of figures.

## Usage

``` r
animate_tiling(
  frames,
  file,
  n = 48L,
  fps = 12,
  loop = TRUE,
  width = 600L,
  height = width,
  background = "#F5F0E6",
  window = NULL,
  ...
)
```

## Arguments

- frames:

  A list of objects with a `plot` method, one per frame, or a function
  of one argument \\t \in \[0, 1\]\\ that returns such an object.

- file:

  Path of the animation; `.gif` writes an animated GIF with gifski, and
  `.mp4`, `.webm`, `.mkv` or `.mov` write a video with av.

- n:

  Integer. Number of frames when `frames` is a function.

- fps:

  Numeric. Frames per second.

- loop:

  Logical. For a function, whether the animation is a loop, so that \\t
  = 1\\ is left out because it repeats \\t = 0\\; for a GIF, also
  whether it plays in a loop.

- width, height:

  Integers. Size of the frames in pixels.

- background:

  Colour of the background.

- window:

  Optional `c(xmin, xmax, ymin, ymax)` shared by every frame; by default
  the bounding box of all frames when they are all tilings, and the
  limits of each figure otherwise.

- ...:

  Passed to
  [`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)
  and from it to the `plot` method, for example `palette` or `fill`.

## Value

`file`, invisibly, with the attribute `frames` (the number of frames).

## Details

A function is evaluated at \\t_k = k/n\\ for \\k = 0, \ldots, n - 1\\
when `loop` is `TRUE`, and at \\t_k = k/(n - 1)\\ for \\k = 0, \ldots,
n - 1\\ otherwise. Each frame is drawn by
[`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)
to a temporary PNG, with one shared window, so that the frames have one
scale and the figure does not jump between them. A GIF is written with
[`gifski::gifski()`](https://rdrr.io/pkg/gifski/man/gifski.html) with a
delay of \\1/\mathrm{fps}\\ seconds between frames; the format stores
delays in hundredths of a second, so gifski alternates rounded delays to
keep the total duration at \\n/\mathrm{fps}\\, and it may merge
identical consecutive frames into one frame of longer delay. A video is
written with
[`av::av_encode_video()`](https://docs.ropensci.org/av/reference/encoding.html)
at the given frame rate. The attribute `frames` counts the objects
rendered, before any such merging.

## See also

[`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)

## Examples

``` r
# \donttest{
if (requireNamespace("gifski", quietly = TRUE)) {
  f <- tempfile(fileext = ".gif")
  # The deflation of a Penrose patch, one generation per frame.
  gens <- lapply(1:5, function(g) penrose_tiling("P3", generations = g, radius = 1))
  animate_tiling(gens, f, fps = 2, width = 300, palette = "zellige")
  # A phason shift: the pentagrid offsets move along a line.
  phason <- function(t) multigrid_tiling(5, radius = 4, gamma = 0.2 + c(t, -t, 0, 0, 0) / 2)
  animate_tiling(phason, tempfile(fileext = ".gif"), n = 12, width = 300)
}
# }
```
