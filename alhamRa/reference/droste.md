# The Droste map of Escher's Print Gallery

Turns a picture into a self-similar Droste picture, a picture that
contains a smaller copy of itself, and, with `twist = TRUE`, bends that
picture by the conformal map that de Smit and Lenstra found behind
Escher's lithograph Print Gallery, so that one turn about the centre
leads into the next copy.

## Usage

``` r
droste(
  image,
  scale = 8,
  centre = c(0.5, 0.5),
  hole = NULL,
  twist = TRUE,
  strands = 1,
  sense = c("counterclockwise", "clockwise"),
  width = 900,
  height = 900,
  zoom = 1,
  rotation = 0,
  antialias = 2,
  file = NULL
)
```

## Arguments

- image:

  Path of a JPEG or PNG file, or a numeric array (height by width by
  channels) with values between 0 and 1.

- scale:

  Numeric greater than 1: the ratio \\r\\ between the picture and its
  copy.

- centre:

  Numeric vector of length 2: the centre of the copy, as fractions of
  the width and height measured from the top-left corner.

- hole:

  Optional polygon in the same fractional coordinates (a two-column
  matrix or a data frame with columns `x` and `y`): the region of the
  picture, such as a window or a frame, through which the copy is seen.
  It must be star-shaped about `centre`, and its enlargement by `scale`
  about `centre` must lie inside the picture. Without it the copy is
  pasted on top as a rectangle.

- twist:

  Logical. Whether to apply the Print Gallery twist.

- strands:

  Integer. Number of copies passed in one turn about the centre, which
  is the number of strands of the spiral; 1 gives Escher's single
  spiral.

- sense:

  `"counterclockwise"` or `"clockwise"`: the sense in which the copy is
  turned, with the page in its usual orientation. `"clockwise"` is the
  sense of Escher's lithograph.

- width, height:

  Integers. Size of the output in pixels.

- zoom:

  Numeric. Magnification of the output.

- rotation:

  Numeric. Rotation of the output in radians.

- antialias:

  Integer. The output is supersampled on an `antialias` by `antialias`
  grid per pixel.

- file:

  Optional path of a PNG file to write.

## Value

An object of class `droste_image`: a list with `image` (an array height
by width by channels), `scale`, `twist`, `strands`, `sense`, `gamma`
(the exponent \\\gamma\\) and `similarity` (the complex factor
\\\lambda\\ of the self-similarity of the output). Invisibly, when
`file` is given.

## Details

A straight Droste picture \\f\\ satisfies \\f(rz) = f(z)\\ about its
centre, so it is fixed by its values on a fundamental annulus \\A = D
\setminus r^{-1} D\\ for a region \\D\\ star-shaped about the centre.
Without a hole, \\D\\ is the image \\I\\ and \\f = I\\ on \\A\\: the
copy is pasted as a rectangle. With a hole \\T\\, \\D = q r T\\ with \\q
= 0.98\\ (so `scale` must exceed \\1/q \approx 1.0204\\), \\f(z) =
I(z)\\ on \\A \setminus T\\ and \\f(z) = I(rz)\\ on \\A \cap T\\. The
inner edge \\q \partial T\\ of \\A\\ lies in the hole, where \\f\\ is
the zoomed picture, and so agrees with the outer edge \\q r \partial
T\\: \\f\\ is continuous except across the edge of the hole, through
which the copy is seen, and this continuity is what lets the twist below
run without a seam. In logarithmic coordinates \\F(u) = f(e^u)\\ is
doubly periodic, with periods \\L = \log r\\ and \\2\pi i\\. The twisted
picture is \\g(w) = F(\gamma \log w)\\ with \$\$\gamma = \frac{2\pi i +
L}{2\pi i},\$\$ which is single-valued because \\2\pi i \gamma = L +
2\pi i\\ is a period of \\F\\. Its periods are \\\gamma^{-1}(L
\mathbb{Z} + 2\pi i \mathbb{Z})\\, so \\g(\lambda w) = g(w)\\ with
\\\lambda = \exp(2 \pi i L / (L + 2\pi i))\\. For \\r = 256\\, the
factor of the grid in de Smit and Lenstra's analysis, \\\|\lambda\|
\approx 22.58\\ and \\\arg \lambda \approx 157.6^\circ\\. With `strands`
\\= s\\, \\\gamma = (2\pi i + sL)/(2\pi i)\\, so that \\2\pi i \gamma =
2\pi i + sL\\ is again a period, one turn passes \\s\\ copies, and
\\\lambda = \exp(2\pi i L / (2\pi i + sL))\\. The point \\w\\ is
measured from the centre in image coordinates, with the first axis to
the right and the second downwards. In the usual orientation of the page
the self-similarity is therefore \\w \mapsto \bar\lambda w\\, and the
copy is turned counterclockwise by \\\arg \lambda\\: the mirror image of
the sense of Escher's lithograph, whose copy de Smit and Lenstra
describe as turned clockwise. `sense = "clockwise"` uses \\\gamma' =
(2\pi i - sL)/(2\pi i)\\ instead: \\2\pi i \gamma' = 2\pi i - sL\\ is
again a period of \\F\\, so the picture stays single-valued, and its
self-similarity factor is \\\lambda' = \exp(2\pi i L/(2\pi i - sL)) =
\bar\lambda\\, with the same modulus and the opposite turn. The content
of the picture is not mirrored; only the sense of the spiral changes.
`gamma` and `similarity` in the result are \\\gamma'\\ and \\\lambda'\\.

## References

de Smit, B. and Lenstra, H. W., Jr. (2003). The mathematical structure
of Escher's Print Gallery. *Notices of the American Mathematical
Society*, 50(4), 446-451.

## See also

[`print.droste_image()`](https://robustecologies.github.io/alhamRa/reference/print.droste_image.md),
[`plot.droste_image()`](https://robustecologies.github.io/alhamRa/reference/plot.droste_image.md),
[`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)

## Examples

``` r
img <- array(0, c(120, 160, 3))
img[, , 1] <- outer(seq(0, 1, length.out = 120), rep(1, 160))
img[, , 3] <- outer(rep(1, 120), seq(0, 1, length.out = 160))
img[50:70, 70:90, ] <- 1
d <- droste(img, scale = 4, width = 200, height = 200)
d
#> ℹ Droste image 200 by 200 pixels
#>   Scale of the copy r = 4; twist: counterclockwise, 1 strand
#>   Self-similarity: scaling 3.7507, rotation 16.711°
plot(d)

```
