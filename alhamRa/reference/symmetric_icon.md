# Symmetric icon

Iterates the planar map of Field and Golubitsky that commutes with the
dihedral group \\D_n\\, or with the cyclic group \\Z_n\\ when `omega` is
not zero, and returns the density of its orbit on a grid together with
its largest Lyapunov exponent and the symmetry of the attractor detected
from its moments.

## Usage

``` r
symmetric_icon(
  lambda,
  alpha,
  beta,
  gamma,
  omega = 0,
  n,
  n_iter = 2e+06,
  burn = 1000,
  res = 600L,
  z0 = c(0.01, 0.003),
  lim = NULL,
  tol = 0.02
)
```

## Arguments

- lambda, alpha, beta, gamma, omega:

  Real parameters of the map.

- n:

  Integer of at least 2. Order of the rotation symmetry.

- n_iter:

  Number of iterations counted after the transient.

- burn:

  Number of transient iterations discarded.

- res:

  Integer. Number of grid cells along each axis.

- z0:

  Numeric vector of length 2: the initial point.

- lim:

  Half-width of the square window centred at 0; by default 1.08 times
  the largest modulus over the last 19,500 points of a pilot orbit of
  20,000 iterations.

- tol:

  Threshold of the scaled moments below which a moment counts as zero in
  the detection of the symmetry of the attractor.

## Value

An object of class `symmetric_icon`: a list with `hits` (a matrix of
visit counts with rows along \\x\\ and columns along \\y\\), `x` and `y`
(the centres of the grid cells), `lyapunov` (the largest Lyapunov
exponent per iteration, natural logarithm), `detective` (a list with the
scaled moments \\\|\langle z^k \rangle\| / \langle \|z\|^k \rangle\\ for
\\k = 1, \dots, n\\, the detected rotation order `order`, the angle
`mirror` of a detected mirror line or `NA`, and the group name `group`,
such as `"D3"` or `"Z5"`), and `meta` (the parameters, `lim`, `tol`, the
number of counted points `counted` and the group of the map
`map_group`).

## Details

The map is \$\$F(z) = \left(\lambda + \alpha\|z\|^2 +
\beta\\\mathrm{Re}(z^n) + i\omega\right) z + \gamma\\\bar z^{\\n -
1}.\$\$ With \\\rho = e^{2\pi i/n}\\, \\\|\rho z\|^2 = \|z\|^2\\,
\\\mathrm{Re}((\rho z)^n) = \mathrm{Re}(z^n)\\ and \\\overline{\rho
z}^{\\n-1} = \rho\\\bar z^{\\n-1}\\, so that \\F(\rho z) = \rho F(z)\\;
and \\F(\bar z) = \overline{F(z)}\\ exactly when \\\omega = 0\\. The map
therefore commutes with \\D_n\\ for \\\omega = 0\\ and with \\Z_n\\
otherwise. The Lyapunov exponent is the mean of \\\log\lVert
DF\\v\rVert\\ along the orbit for a tangent vector \\v\\ renormalised at
each step, with \\DF\\v = F_z v + F\_{\bar z}\bar v\\. An attractor
whose natural measure is invariant under the rotation by \\2\pi/d\\ has
\\\langle z^k\rangle = 0\\ unless \\d\\ divides \\k\\, and one invariant
under the reflection in the line at angle \\\varphi\\ has \\\langle
z^k\rangle e^{-ik\varphi}\\ real; these moments are the detectives of
Barany, Dellnitz and Golubitsky, and the detected group is the largest
one whose conditions hold to `tol`.

## References

Field, M. and Golubitsky, M. (2009). *Symmetry in Chaos: A Search for
Pattern in Mathematics, Art, and Nature*. Second edition. Society for
Industrial and Applied Mathematics, Philadelphia.
[doi:10.1137/1.9780898717709](https://doi.org/10.1137/1.9780898717709)

Barany, E., Dellnitz, M. and Golubitsky, M. (1993). Detecting the
symmetry of attractors. *Physica D: Nonlinear Phenomena*, 67(1-3),
66-87.
[doi:10.1016/0167-2789(93)90198-A](https://doi.org/10.1016/0167-2789%2893%2990198-A)

## See also

[`print.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_icon.md),
[`summary.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_icon.md),
[`plot.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_icon.md),
[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md),
[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)

## Examples

``` r
ic <- symmetric_icon(lambda = -2.08, alpha = 1, beta = -0.1, gamma = 0.167, n = 7,
                     n_iter = 2e5, res = 300)
ic
#> ℹ Symmetric icon: map with group D7, attractor with group D7
#>   Points 2e+05; largest Lyapunov exponent 0.2413; window half-width 1.286
summary(ic)
#> ℹ Symmetric icon: lambda -2.08, alpha 1, beta -0.1, gamma 0.167, omega 0, n 7
#>   Scaled moments: 0.0003 0.0135 0.0007 0.0024 0.0042 0.0036 0.4347
#> ✔ Largest Lyapunov exponent 0.2413; attractor group D7 within map group D7; cells visited 27.7%
plot(ic)

```
