# Summarise a hyperbolic star pattern

Measures the construction on the central tile and compares it with the
closed forms of the hyperbolic triangle formed by the centre of the
tile, an edge midpoint and the meeting point of two rays.

## Usage

``` r
# S3 method for class 'hyperbolic_star_pattern'
summary(object, ...)
```

## Arguments

- object:

  An object of class `hyperbolic_star_pattern`.

- ...:

  Ignored.

## Value

An object of class `summary.hyperbolic_star_pattern`: a list with
`checks` (a data frame with columns `quantity`, `closed_form`,
`measured` and `error`), `max_error` and the metadata of the pattern.

## Details

The contact angle is measured in the frame of the disk automorphism that
sends the edge midpoint \\m\\ to 0, where the edge and the ray are
diameters and the Poincaré model is conformal; the star point angle is
measured the same way at the meeting point \\X\\, and the length of a
segment is the hyperbolic distance \\2\\\mathrm{artanh}\|(m - X)/(1 -
\bar X m)\|\\. The closed forms are \\\cos\gamma =
\cos(\pi/q)\cos\theta - \cos(\pi/p)\sin\theta\\ for half the angle
\\2\gamma\\ of the star at \\X\\, measured on the side of the centre
(reflex when \\\tan\theta \> \cos(\pi/q)/\cos(\pi/p)\\, and the star
then has its points at the midpoints, with angle \\\pi - 2\theta\\),
\\\sinh \ell = \sin(\pi/p)\sinh\rho/\sin\gamma\\ for the length \\\ell\\
of a segment, with \\\cosh\rho = \cos(\pi/q)/\sin(\pi/p)\\ the inradius,
and the right angle between the line from the centre to \\m\\ and the
edge.

## References

Kaplan, C. S. and Salesin, D. H. (2004). Islamic star patterns in
absolute geometry. *ACM Transactions on Graphics*, 23(2), 97-119.
[doi:10.1145/990002.990003](https://doi.org/10.1145/990002.990003)

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`print.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.hyperbolic_star_pattern.md),
[`plot.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_star_pattern.md),
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)

## Examples

``` r
summary(hankin(hyperbolic_tiling(5, 4, min_size = 0.05), angle = 54))
#> ℹ Hyperbolic star pattern on {5,4} at 54 degrees, 51 tiles
#>   Contact angle (degrees)                        closed form 54           measured 54          
#>   Angle between edge and centre line (degrees)   closed form 90           measured 90          
#>   Angle of the star at a meeting point (degrees) closed form 207.6411     measured 207.6411    
#>   Segment length                                 closed form 0.3944837    measured 0.3944837   
#>   Inradius                                       closed form 0.6268697    measured 0.6268697   
#>   Distance from centre to meeting point          closed form 0.3944837    measured 0.3944837   
#> ✔ Largest difference 1.11e-16
```
