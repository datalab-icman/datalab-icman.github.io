# Rose curve

The rose \\r = \cos(k\theta)\\ of Grandi with \\k = n/d\\.

## Usage

``` r
rose_curve(n = 5, d = 1, points = 4000)
```

## Arguments

- n, d:

  Positive integers; the curve depends on \\n/d\\ reduced to lowest
  terms.

- points:

  Number of points over one period.

## Value

An object of class `roulette`: a list with `curve` (a data frame with
the parameter `t` and `x`, `y`) and `meta` (with `family`, the period,
the number of petals, the symmetry order \\m\\ of the group \\D_m\\ and
the area of the closed form).

## Details

With \\k = n/d\\ in lowest terms the curve closes after \\T = d\pi\\
when \\nd\\ is odd and after \\T = 2d\pi\\ otherwise, and it has \\m =
n\\ petals when \\nd\\ is odd and \\m = 2n\\ otherwise. The point
\\z(\theta) = \cos(k\theta) e^{i\theta}\\ obeys \\z(\theta + j\pi/k) =
(-1)^j e^{i j\pi/k} z(\theta)\\, a rotation by \\j\pi(n + d)/n\\, and
these rotations form a cyclic group of order \\2n/\gcd(2n, n + d) = m\\;
with the mirror \\z(-\theta) = \overline{z(\theta)}\\ the symmetry group
is the dihedral group \\D_m\\. The integral \\\frac12\int_0^T r^2\\
d\theta = T/4\\, the area enclosed counted with the winding number,
because \\\sin(2kT) = 0\\.

## References

Lawrence, J. D. (1972). *A Catalog of Special Plane Curves*. Dover, New
York. ISBN 978-0-486-60288-2.

## See also

[`print.roulette()`](https://robustecologies.github.io/alhamRa/reference/print.roulette.md),
[`summary.roulette()`](https://robustecologies.github.io/alhamRa/reference/summary.roulette.md),
[`plot.roulette()`](https://robustecologies.github.io/alhamRa/reference/plot.roulette.md),
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md),
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md)

## Examples

``` r
r <- rose_curve(5, 3)
r
#> ℹ Rose r = cos(5/3 theta)
#>   Period 3 pi, symmetry D5, signed area 2.356194
summary(r)
#> ℹ Rose r = cos(5/3 theta)
#>   Period 3 pi: closure 3.67e-16, smallest displacement over the shorter candidate periods 1.73
#>   Signed area 2.356194 (shoelace of the sampled curve 2.356174)
#>   Symmetry D5: rotated and reflected curves within 6.44e-13 and 5.72e-13 sampling steps; finer rotations off by 65.9 steps
plot(r)

```
