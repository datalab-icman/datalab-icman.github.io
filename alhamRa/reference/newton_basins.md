# Basins of attraction of Newton's method

Runs Newton's method for a polynomial with given roots from every point
of a grid of the complex plane and records the root reached and the
number of steps.

## Usage

``` r
newton_basins(
  roots = NULL,
  n = 3L,
  xlim = c(-2, 2),
  ylim = c(-2, 2),
  res = 600L,
  maxit = 80L,
  tol = 1e-09,
  relax = 1,
  threads = getOption("alhamRa.threads", 2L)
)
```

## Arguments

- roots:

  Complex vector of the roots of the polynomial; by default the \\n\\-th
  roots of unity.

- n:

  Integer. Degree of \\z^n - 1\\ when `roots` is not given.

- xlim, ylim:

  Ranges of the real and imaginary parts.

- res:

  Integer. Number of grid points along the real axis; the number along
  the imaginary axis keeps the aspect ratio.

- maxit:

  Integer. Largest number of steps.

- tol:

  Distance to a root at which a point counts as converged.

- relax:

  Complex relaxation factor \\a\\ of the step.

- threads:

  Integer. Number of OpenMP threads; the default is the option
  `alhamRa.threads`, or 2 when the option is unset.

## Value

An object of class `newton_basins`: a list with `root` (an integer
matrix with one row per grid line of constant imaginary part, holding
the index of the root reached or 0), `iterations` (the number of steps),
`x` and `y` (the grid), `roots` and `meta` (with `maxit`, `tol` and
`relax`).

## Details

For \\p(z) = \prod_k (z - r_k)\\, \\p'(z)/p(z) = \sum_k 1/(z - r_k)\\,
so the relaxed Newton step is \\z \mapsto z - a / \sum_k (z -
r_k)^{-1}\\, which avoids the evaluation of large powers. With \\a = 1\\
the convergence near a simple root is quadratic. The boundary of the
basins is the Julia set of the Newton map, and for \\z^3 - 1\\ every
point of the boundary of one basin lies on the boundary of all three
(the Wada property).
[`summary.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/summary.newton_basins.md)
reports a grid-level indicator of this property; the package wadaR tests
it by refining the grid. A grid point that has not converged after
`maxit` steps lies near the Julia set or in the basin of an attracting
cycle of the Newton map, as at 0 and 1 for \\z^3 - 2z + 2\\.

## References

Peitgen, H.-O., Jürgens, H. and Saupe, D. (2004). *Chaos and Fractals:
New Frontiers of Science*. Second edition. Springer, New York.
[doi:10.1007/b97624](https://doi.org/10.1007/b97624)

## See also

[`print.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/print.newton_basins.md),
[`summary.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/summary.newton_basins.md),
[`plot.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/plot.newton_basins.md),
[`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md),
[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md)

## Examples

``` r
b <- newton_basins(n = 3, res = 200)
b
#> ℹ Newton basins of a polynomial of degree 3
#>   Grid 200 by 200; points without convergence after 80 steps: 0.000%
summary(b)
#> ℹ Newton basins of a polynomial of degree 3
#>   Root  1.0+0.000i: fraction 0.3519, mean steps 7.65
#>   Root -0.5+0.866i: fraction 0.3240, mean steps 7.32
#>   Root -0.5-0.866i: fraction 0.3240, mean steps 7.32
#>   Boundary points 0.1053, of which 0.6187 meet every basin; points without convergence 0.0000
plot(b)

```
