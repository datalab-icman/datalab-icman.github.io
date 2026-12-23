# Summarise a symmetric quilt

Measures how far the density of the orbit is from the symmetry of the
map, by comparing the Fourier coefficients of the density with their
images under the generators of the point group.

## Usage

``` r
# S3 method for class 'symmetric_quilt'
summary(object, kmax = 6, ...)
```

## Arguments

- object:

  An object of class `symmetric_quilt`.

- kmax:

  Radius of the disk of dual lattice vectors compared, in units of the
  shortest dual vector.

- ...:

  Ignored.

## Value

An object of class `summary.symmetric_quilt`: a list with `lyapunov`,
`occupied` (the fraction of cells visited), `asymmetry` (a data frame
with one row per generator of the point group, the rotation and the
reflection, and the relative distance \\D_g\\ defined below), `kmax` and
the metadata.

## Details

With \\A\\ the matrix whose columns are the lattice basis, a point \\x =
Au\\ of the cell has lattice coordinates \\u\\ in the unit square, and
the dual lattice vector \\k = A^{-\top} n\\, with \\n\\ an integer
vector, has \\k \cdot x = n \cdot u\\. The empirical Fourier coefficient
\\\hat h(n) = \sum_c h_c \exp(-2\pi i\\ n \cdot u_c) / \sum_c h_c\\ sums
over the grid cells \\c\\, with centres \\u_c\\ and counts \\h_c\\. A
density invariant under an orthogonal map \\g\\ of the point group has
\\\hat h(n) = \hat h(M_g n)\\ with the integer matrix \\M_g = A^\top
g^\top A^{-\top}\\, and the summary reports \$\$D_g = \frac{\sum\_{n \in
S} \|\hat h(M_g n) - \hat h(n)\|}{2 \sum\_{n \in S} \|\hat h(n)\|},\$\$
with \\S\\ the nonzero dual vectors of length at most `kmax` times the
shortest, a set that \\M_g\\ permutes. \\D_g\\ lies in \\\[0, 1\]\\.
When the measure of the attractor is invariant under \\g\\, it falls at
the rate \\N^{-1/2}\\ in the number \\N\\ of points to a floor set by
the grid: 0 on the square lattice, whose \\M_g\\ are signed
permutations, and on the hexagonal lattice a floor that falls as `res`
grows (about 0.05 at `res` = 16). When the measure is not invariant it
stays away from 0. The comparison is made in the dual lattice because
the rotation by \\\pi/3\\ of the hexagonal lattice takes cell centres to
cell boundaries, so that a comparison cell by cell would mix
neighbouring cells.

## See also

[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md),
[`print.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_quilt.md),
[`plot.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_quilt.md)

## Examples

``` r
summary(symmetric_quilt("square", weights = c(-0.59, 0.2, 0.1), shift = TRUE,
                        n_iter = 2e5, res = 100))
#> ℹ Symmetric quilt on the square lattice, map group p4m
#>   Fourier distance of the density from its image under the rotation: 0.4570
#>   Fourier distance of the density from its image under the reflection: 0.0000
#> ⚠ Largest Lyapunov exponent -0.1091; cells visited 0.1%
```
