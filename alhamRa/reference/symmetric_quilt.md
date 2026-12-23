# Symmetric quilt

Iterates a map of the torus of a square or hexagonal lattice that
commutes with the point group of the lattice, or with its rotation
subgroup when `omega` is not zero, and returns the density of its orbit
on one lattice cell, a periodic pattern with the wallpaper group
\\p4m\\, \\p4\\, \\p6m\\ or \\p6\\.

## Usage

``` r
symmetric_quilt(
  lattice = c("square", "hexagonal"),
  weights,
  omega = 0,
  m = 1L,
  shift = FALSE,
  n_iter = 2e+06,
  burn = 1000,
  res = 400L,
  start = c(0.1, 0.27)
)
```

## Arguments

- lattice:

  `"square"` or `"hexagonal"`.

- weights:

  Numeric vector: the coefficient of each shell of dual lattice vectors,
  from the shortest. Only complete shells are used, so the number of
  weights is bounded (the bound is given in the error message).

- omega:

  Coefficient of the rotated term, which breaks the mirror symmetry.

- m:

  Integer. Linear coefficient of the map.

- shift:

  Logical. On the square lattice, add the constant \\(1/2, 1/2)\\.

- n_iter:

  Number of iterations counted after the transient.

- burn:

  Number of transient iterations discarded.

- res:

  Integer. Number of grid cells along each lattice direction.

- start:

  Numeric vector of length 2: the initial point in lattice coordinates.

## Value

An object of class `symmetric_quilt`: a list with `hits` (a matrix of
visit counts over the cell, indexed by the two lattice coordinates),
`lyapunov` (the largest Lyapunov exponent per iteration), `spec` (the
lattice basis `A`, the dual vectors `K`, their `shell`, the coefficients
`a` and `b`, `m`, `shift`, and the matrices `rotation` and `reflection`
of the point group) and `meta` (the parameters, the number of counted
points and the wallpaper group of the map).

## Details

Let \\L\\ be the lattice and \\L^\*\\ its dual. For a shell \\K_s\\ of
dual vectors of one length, closed under the point group \\G\\ of \\L\\,
the trigonometric polynomial \\V_s(x) = \sum\_{k \in K_s} \cos(2\pi
k\cdot x)\\ is invariant under \\G\\ and under the translations of
\\L\\, so that its gradient commutes with \\G\\. The map is \$\$F(x) = m
x + c + \sum_s w_s \sum\_{k \in K_s^+} \hat k\\ \sin(2\pi k\cdot x) +
\omega J \sum\_{k \in K_1^+} \hat k\\\sin(2\pi k\cdot x),\$\$ where
\\K_s^+\\ holds one vector of each pair \\\pm k\\, \\\hat k = k/\|k\|\\,
\\J\\ is the rotation by a right angle and the sums over \\K_s^+\\ are
\\-\nabla V_s/(4\pi\|k\|)\\. Since \\m\\ is an integer, \\F(x + e) =
F(x) + m e\\ for \\e \in L\\, so that \\F\\ induces a map of the torus
\\\mathbb{R}^2/L\\; it commutes with every \\g \in G\\ because \\m x\\
and the gradients do and \\c \in \\0, (1/2, 1/2)\\\\ is fixed by \\G\\
modulo \\L\\, and \\J\\ commutes with rotations and anticommutes with
reflections, so the last term keeps only the rotation subgroup. The
torus maps of Field and Golubitsky are of this kind; this family is the
package's own.

## References

Field, M. and Golubitsky, M. (2009). *Symmetry in Chaos: A Search for
Pattern in Mathematics, Art, and Nature*. Second edition. Society for
Industrial and Applied Mathematics, Philadelphia.
[doi:10.1137/1.9780898717709](https://doi.org/10.1137/1.9780898717709)

## See also

[`print.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_quilt.md),
[`summary.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_quilt.md),
[`plot.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_quilt.md),
[`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md),
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)

## Examples

``` r
q <- symmetric_quilt("square", weights = c(-0.59, 0.2, 0.1), omega = 0, m = 1, shift = TRUE,
                     n_iter = 2e5, res = 200)
q
#> ℹ Symmetric quilt: square lattice, map with group p4m
#>   Points 2e+05; largest Lyapunov exponent -0.1091; cells visited 0.0%
summary(q)
#> ℹ Symmetric quilt on the square lattice, map group p4m
#>   Fourier distance of the density from its image under the rotation: 0.4383
#>   Fourier distance of the density from its image under the reflection: 0.0000
#> ⚠ Largest Lyapunov exponent -0.1091; cells visited 0.0%
plot(q)

```
