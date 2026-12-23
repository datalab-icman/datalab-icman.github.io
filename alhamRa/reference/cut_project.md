# Cut-and-project sets of the n-fold multigrid

Builds the model set of \\\mathbb{Z}^n\\ whose points are the vertices
of the dual of the \\n\\-fold multigrid: for \\n = 5\\ the vertex set of
a Penrose rhomb tiling, for \\n = 4\\ that of an Ammann-Beenker tiling.
Each point is returned with its internal coordinates, so the window of
the construction can be drawn beside the points.

## Usage

``` r
cut_project(n = 5, radius = 10, gamma = NULL)
```

## Arguments

- n:

  Integer from 3 to 60. Rank of the lattice and number of grids.

- radius:

  Numeric. Radius of the disc of physical space in which the points are
  returned.

- gamma:

  Numeric vector of length `n`: the shifts of the grids, as in
  [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md).
  The default has \\\sum_j \gamma_j \in \mathbb{Z}\\.

## Value

An object of class `cut_project`: a list with `points` (a data frame
with the physical coordinates `x`, `y`, the internal coordinates `u`,
`v` and the `level` \\\sum_j K_j\\), `K` (the integer matrix of lattice
points), `edges` (the pairs of points that differ by a unit vector
\\e_j\\), `windows` (for \\n = 4, 5\\, the window polygons by level),
`density` (the analytic density, for \\n = 4, 5\\), and the arguments.

## Details

Let \\e_j = (\cos\theta_j, \sin\theta_j)\\, with \\\theta_j = 2\pi j/n\\
for odd \\n\\ and \\\pi j/n\\ for even \\n\\, be the physical star, and
\\A K = \sum_j K_j e_j\\ the physical image of \\K \in \mathbb{Z}^n\\. A
lattice point belongs to the model set when the strips \\\\x : K_j - 1
\< \langle x, e_j\rangle + \gamma_j \< K_j\\\\ have a common point, that
is, when the projection of \\K - \gamma\\ onto the orthogonal complement
of the physical plane lies in the projection of the open unit cube
\\(0,1)^n\\: the window. Gähler and Rhyner showed that this set equals
the vertex set of the dual of the multigrid, which de Bruijn built for
\\n = 5\\; the points are enumerated in C++ by recursion over the grids,
clipping the region of consistent \\x\\ by one strip at a time.

The internal coordinates are \\(u, v) = \sum_j K_j e^\*\_j\\ with
\\e^\*\_j = (\cos m\theta_j, \sin m\theta_j)\\, \\m = 2\\ for odd \\n\\
and \\m = 3\\ for even \\n\\, a star orthogonal to the physical one; for
\\n = 3\\, where that star is not orthogonal, the orthogonal complement
is the line spanned by \\(1, 1, 1)\\, and \\u = \sum_j K_j - \sum_j
\gamma_j\\, \\v = 0\\. For \\n = 4\\ the window is the octagon
\\\\\sum_j t_j e^\*\_j : t \in (0,1)^4\\\\ shifted by \\\sum_j \gamma_j
e^\*\_j\\. For \\n = 5\\ the complement has dimension 3 and the third
coordinate is the level \\\sum_j K_j\\; the points of level \\m\\ lie in
the slice of the window at \\\sum_j t_j = m - \sum_j \gamma_j\\, a
pentagon when \\\sum_j \gamma_j \in \mathbb{Z}\\, with areas in the
ratio \\1 : \tau^2 : \tau^2 : 1\\. The density is the total window area
divided by the covolume of the lattice of one level in physical times
internal space.

## References

de Bruijn, N. G. (1981). Algebraic theory of Penrose's non-periodic
tilings of the plane. I. *Indagationes Mathematicae (Proceedings)*,
84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258%2881%2990016-0)

Duneau, M. and Katz, A. (1985). Quasiperiodic patterns. *Physical Review
Letters*, 54(25), 2688-2691.
[doi:10.1103/PhysRevLett.54.2688](https://doi.org/10.1103/PhysRevLett.54.2688)

Gähler, F. and Rhyner, J. (1986). Equivalence of the generalised grid
and projection methods for the construction of quasiperiodic tilings.
*Journal of Physics A: Mathematical and General*, 19(2), 267-277.
[doi:10.1088/0305-4470/19/2/020](https://doi.org/10.1088/0305-4470/19/2/020)

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`print.cut_project()`](https://robustecologies.github.io/alhamRa/reference/print.cut_project.md),
[`summary.cut_project()`](https://robustecologies.github.io/alhamRa/reference/summary.cut_project.md),
[`plot.cut_project()`](https://robustecologies.github.io/alhamRa/reference/plot.cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md),
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)

## Examples

``` r
cp <- cut_project(5, radius = 8)
cp
#> ℹ Penrose vertex set: 243 points within radius 8
#>   Lattice: Z^5, internal space of dimension 3
#>   Shifts sum to 3
#>   Window: 4 level slices of total area 17.20477
#>   Analytic density: 1.231073
summary(cp)
#> ℹ Summary of Penrose vertex set: 243 points
#>   Density: 1.24726 observed, 1.231073 from the window
#>   Level 4: frequency 0.15226 observed, 0.13820 from the window
#>   Level 5: frequency 0.32922 observed, 0.36180 from the window
#>   Level 6: frequency 0.39506 observed, 0.36180 from the window
#>   Level 7: frequency 0.12346 observed, 0.13820 from the window
plot(cp)

```
