# Hypotrochoid or epitrochoid

The curve traced by a point at distance \\d\\ from the centre of a
circle of radius \\r\\ that rolls without slipping inside (hypotrochoid)
or outside (epitrochoid) a fixed circle of radius \\R\\.

## Usage

``` r
trochoid(
  R = 5,
  r = 3,
  d = r,
  type = c("hypotrochoid", "epitrochoid"),
  points = 4000
)
```

## Arguments

- R, r:

  Positive integer radii of the fixed and the rolling circle; a
  hypotrochoid needs \\r \< R\\.

- d:

  Distance of the tracing point from the centre of the rolling circle;
  \\d = r\\ gives a hypocycloid or an epicycloid.

- type:

  `"hypotrochoid"` or `"epitrochoid"`.

- points:

  Number of points over one period.

## Value

An object of class `roulette` (see
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)).

## Details

The hypotrochoid is \\z(t) = (R - r)e^{it} + d\\e^{-i(R - r)t/r}\\ and
the epitrochoid \\z(t) = (R + r)e^{it} - d\\e^{i(R + r)t/r}\\. With \\g
= \gcd(R, r)\\ both close after \\T = 2\pi r/g\\, and \\z(t + 2\pi r
j/R) = e^{2\pi i r j/R} z(t)\\ with the mirror \\z(-t) =
\overline{z(t)}\\ gives the symmetry group \\D_m\\ with \\m = R/g\\. For
\\z = a e^{it} + b e^{i\omega t}\\ the area integral \\\frac12\int_0^T
\mathrm{Im}(\bar z \dot z)\\dt = \frac T2 (a^2 + \omega b^2)\\, since
the cross term integrates to zero over a period; this gives \\\pi
(r/g)((R - r)^2 - (R - r)d^2/r)\\ for the hypotrochoid and \\\pi
(r/g)((R + r)^2 + (R + r)d^2/r)\\ for the epitrochoid, the area enclosed
counted with the winding number.

## References

Lawrence, J. D. (1972). *A Catalog of Special Plane Curves*. Dover, New
York. ISBN 978-0-486-60288-2.

## See also

[`print.roulette()`](https://robustecologies.github.io/alhamRa/reference/print.roulette.md),
[`summary.roulette()`](https://robustecologies.github.io/alhamRa/reference/summary.roulette.md),
[`plot.roulette()`](https://robustecologies.github.io/alhamRa/reference/plot.roulette.md),
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)

## Examples

``` r
h <- trochoid(5, 3, 5)
h
#> ℹ Hypotrochoid R = 5, r = 3, d = 5
#>   Period 6 pi, symmetry D5, signed area -119.3805
summary(h)
#> ℹ Hypotrochoid R = 5, r = 3, d = 5
#>   Period 6 pi: closure 9.8e-16, smallest displacement over the shorter candidate periods 8.66
#>   Signed area -119.3805 (shoelace of the sampled curve -119.3804)
#>   Symmetry D5: rotated and reflected curves within 5.87e-13 and 5.66e-13 sampling steps; finer rotations off by 79.6 steps
plot(h)

plot(trochoid(7, 2, 1.5, type = "epitrochoid"))

```
