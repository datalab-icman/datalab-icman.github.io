# Summarise a spherical star pattern

Measures the construction on one tile of each size and compares it with
the closed forms of the spherical triangle formed by the centre of the
tile, an edge midpoint and the meeting point of two rays.

## Usage

``` r
# S3 method for class 'spherical_star_pattern'
summary(object, ...)
```

## Arguments

- object:

  An object of class `spherical_star_pattern`.

- ...:

  Ignored.

## Value

An object of class `summary.spherical_star_pattern`: a list with
`checks` (a data frame with one row per tile size and columns `sides`,
`interior_angle` (degrees), `contact_angle` (measured, degrees),
`length`, `length_closed_form`, `meeting_angle`,
`meeting_angle_closed_form` (degrees) and `error`, the largest
difference in the row) and `max_error`.

## Details

For a regular spherical \\k\\-gon with interior angle \\\alpha\\ the
closed forms are \\\cos\gamma = \cos(\alpha/2)\cos \theta -
\cos(\pi/k)\sin\theta\\ for half the angle \\2\gamma\\ of the star at a
meeting point, measured on the side of the centre, and \\\sin\ell =
\sin(\pi/k)\sin\rho/\sin\gamma\\ for the length of a segment, with
\\\cos\rho = \cos(\alpha/2)/\sin(\pi/k)\\; they are the formulas of the
hyperbolic plane with \\\sinh\\ and \\\cosh\\ replaced by \\\sin\\ and
\\\cos\\. Angles are measured between tangent vectors and lengths as
arcs of great circles.

## References

Kaplan, C. S. and Salesin, D. H. (2004). Islamic star patterns in
absolute geometry. *ACM Transactions on Graphics*, 23(2), 97-119.
[doi:10.1145/990002.990003](https://doi.org/10.1145/990002.990003)

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.spherical_star_pattern.md),
[`plot.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.spherical_star_pattern.md),
[`summary.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.hyperbolic_star_pattern.md)

## Examples

``` r
summary(hankin(spherical_tiling("truncated icosahedron"), angle = 60))
#> ℹ Hankin's method on the truncated icosahedron at 60 degrees
#>    5 sides: segment 0.1845839994 (closed form 0.1845839994), meeting angle 229.517544 (closed form 229.517544)
#>    6 sides: segment 0.2098854767 (closed form 0.2098854767), meeting angle 242.189773 (closed form 242.189773)
#> ✔ Largest difference 5.68e-14
```
