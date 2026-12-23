# Classify a plane isometry

Determines the type of an isometry (identity, translation, rotation,
reflection or glide reflection) and its geometric elements.

## Usage

``` r
classify_isometry(g, tol = 1e-09)
```

## Arguments

- g:

  An object of class `isometry`.

- tol:

  Numeric tolerance.

## Value

A list with `type` (one of `"identity"`, `"translation"`, `"rotation"`,
`"reflection"`, `"glide reflection"`, `"similarity"`), `angle` (rotation
angle in \\(-\pi, \pi\]\\ or mirror direction in \\\[0, \pi)\\; for a
similarity \\\arg a\\, the rotation angle of a direct similarity or
twice the direction of the axis of a reversing one), `center` (complex
fixed point of a rotation or similarity), `axis_point` (complex point on
the mirror), `vector` (complex translation or glide vector), `order`
(order of a rotation by \\2\pi p/q\\ with \\q \le 24\\, else `Inf`) and
`scale`.

## Details

For a direct isometry \\z \mapsto a z + b\\: if \\a = 1\\ it is a
translation by \\b\\, otherwise the rotation by \\\arg a\\ about \\c = b
/ (1 - a)\\. For an opposite isometry \\g(z) = a \bar z + b\\, \\g^2(z)
= z + a \bar b + b\\, so the glide vector is \\v = (a \bar b + b)/2\\,
parallel to the mirror of direction \\\arg(a)/2\\; the mirror passes
through \\(b - v)/2\\, and \\g\\ is a reflection when \\v = 0\\. This is
Chasles' classification of plane isometries.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`summary.isometry()`](https://robustecologies.github.io/alhamRa/reference/summary.isometry.md),
[`plot.isometry()`](https://robustecologies.github.io/alhamRa/reference/plot.isometry.md),
[`solve.isometry()`](https://robustecologies.github.io/alhamRa/reference/solve.isometry.md)

## Examples

``` r
classify_isometry(rotation(pi / 3, center = c(1, 1)))
#> $type
#> [1] "rotation"
#> 
#> $angle
#> [1] 1.047198
#> 
#> $center
#> [1] 1+1i
#> 
#> $axis_point
#> [1] NA
#> 
#> $vector
#> [1] NA
#> 
#> $order
#> [1] 6
#> 
#> $scale
#> [1] 1
#> 
classify_isometry(reflection(pi / 4) * translation(c(1, 1)))
#> $type
#> [1] "glide reflection"
#> 
#> $angle
#> [1] 0.7853982
#> 
#> $center
#> [1] NA
#> 
#> $axis_point
#> [1] 0+0i
#> 
#> $vector
#> [1] 1+1i
#> 
#> $order
#> [1] Inf
#> 
#> $scale
#> [1] 1
#> 
```
