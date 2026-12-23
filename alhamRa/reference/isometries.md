# Plane isometries and similarities

Constructors for the maps of the Euclidean plane used throughout the
package: rotations, reflections, translations, glide reflections, the
identity and similarities, all returned as objects of class `isometry`.

## Usage

``` r
rotation(angle, center = c(0, 0))

reflection(angle, point = c(0, 0))

translation(v)

glide_reflection(angle, distance, point = c(0, 0))

identity_isometry()

similarity(scale = 1, angle = 0, center = c(0, 0), reflect = FALSE)
```

## Arguments

- angle:

  Numeric. For `rotation()` and `similarity()`, the rotation angle in
  radians, counterclockwise. For `reflection()` and
  `glide_reflection()`, the direction angle of the mirror line, measured
  counterclockwise from the positive x axis.

- center:

  Numeric vector of length two, the fixed point of a rotation or
  similarity.

- point:

  Numeric vector of length two, a point on the mirror line.

- v:

  Numeric vector of length two, a translation vector.

- distance:

  Numeric. Length of the glide along the mirror line.

- scale:

  Numeric. Positive scale factor of a similarity.

- reflect:

  Logical. Whether the similarity reverses orientation (a reflection in
  the line through `center` at direction `angle / 2` followed by the
  scaling).

## Value

An object of class `isometry`: a list with complex `a`, complex `b` and
integer `s`, representing \\z \mapsto a z + b\\ when \\s = 1\\ and \\z
\mapsto a \bar z + b\\ when \\s = -1\\. The class name covers
similarities, for which \\\|a\| \neq 1\\.

## Details

Identifying \\(x, y)\\ with \\z = x + iy\\, every isometry of the plane
has the form \\z \mapsto a z + b\\ (a direct isometry: translation or
rotation) or \\z \mapsto a \bar z + b\\ (an opposite isometry:
reflection or glide reflection), with \\\|a\| = 1\\. The rotation by
\\\theta\\ about \\c\\ is \\z \mapsto e^{i\theta}(z - c) + c\\; the
reflection in the line through \\p\\ with direction \\\alpha\\ is \\z
\mapsto e^{2i\alpha}\\\overline{(z - p)} + p\\; the glide reflection
adds the translation \\d\\e^{i\alpha}\\ along the mirror. Composition is
written with `*`, so `g * h` is the map \\z \mapsto g(h(z))\\;
`solve(g)` is the inverse and `g^k` the \\k\\-th power. The same
representation with \\\|a\| \neq 1\\ gives the similarities used by
substitution tilings.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

Schattschneider, D. (1978). The plane symmetry groups: their recognition
and notation. *The American Mathematical Monthly*, 85(6), 439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

## See also

[`print.isometry()`](https://robustecologies.github.io/alhamRa/reference/print.isometry.md),
[`summary.isometry()`](https://robustecologies.github.io/alhamRa/reference/summary.isometry.md),
[`plot.isometry()`](https://robustecologies.github.io/alhamRa/reference/plot.isometry.md),
[`apply_isometry()`](https://robustecologies.github.io/alhamRa/reference/apply_isometry.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md),
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)

## Examples

``` r
r <- rotation(pi / 2, center = c(1, 0))
m <- reflection(0)
g <- r * m
g
#> ℹ Plane isometry: reflection
#>   Map: z -> (0+1i) conj(z) + (1-1i)
summary(g)
#> ℹ Summary of plane map: reflection
#>   Orientation: opposite (orientation reversing)
#>   Mirror direction: 0.785398 rad (45.0000 degrees)
#>   Point on mirror: (0.5, -0.5)
#>   Homogeneous matrix:
#>      0   1   1
#>      1   0  -1
#>      0   0   1
plot(g)

summary(rotation(pi / 3)^6)
#> ℹ Summary of plane map: identity
#>   Orientation: direct (orientation preserving)
#>   Homogeneous matrix:
#>     1  0  0
#>     0  1  0
#>     0  0  1
```
