# Summarise a roulette

Checks the closed forms of a rose or a trochoid against the sampled
curve.

## Usage

``` r
# S3 method for class 'roulette'
summary(object, ...)
```

## Arguments

- object:

  An object of class `roulette`.

- ...:

  Ignored.

## Value

An object of class `summary.roulette`: a list with `closure` (\\\|z(T) -
z(0)\|\\), `early` (over the primes \\q\\ that divide \\T\\ divided by
the base period, \\\pi\\ for a rose and \\2\pi\\ for a trochoid, the
smallest of \\\max_t \|z(t + T/q) - z(t)\|\\, positive when no shorter
period exists, `NA` when no such prime exists), `area_numeric` (the
shoelace area of the sampled polygon), `area` (the closed form),
`rotation` and `mirror` (the largest distance from a point of the curve
rotated by \\2\pi/m\\ or reflected in the \\x\\ axis to the curve,
divided by the sampling step), `finer` (the same for the rotations by
\\\pi/m\\ and \\2\pi/(3m)\\, positive when the rotation group has order
exactly \\m\\, although possibly below one sampling step for a nearly
circular curve) and the metadata.

## See also

[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md),
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md),
[`print.roulette()`](https://robustecologies.github.io/alhamRa/reference/print.roulette.md),
[`plot.roulette()`](https://robustecologies.github.io/alhamRa/reference/plot.roulette.md)

## Examples

``` r
summary(trochoid(8, 3, 2))
#> ℹ Hypotrochoid R = 8, r = 3, d = 2
#>   Period 6 pi: closure 5.88e-15, smallest displacement over the shorter candidate periods 3.46
#>   Signed area 172.7876 (shoelace of the sampled curve 172.7874)
#>   Symmetry D8: rotated and reflected curves within 4.69e-13 and 5.16e-13 sampling steps; finer rotations off by 34.8 steps
```
