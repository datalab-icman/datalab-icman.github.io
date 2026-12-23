# Rhomb tilings dual to a multigrid

Builds the rhomb tiling dual to de Bruijn's multigrid: \\n\\ families of
parallel lines whose intersections become rhombs. With \\n = 5\\ and
shifts summing to an integer the result is a Penrose rhomb tiling; with
\\n = 4\\ it is an Ammann-Beenker tiling of rhombs and squares.

## Usage

``` r
multigrid_tiling(n = 5, gamma = NULL, radius = 5, verbose = FALSE)
```

## Arguments

- n:

  Integer, at least 3. Number of grids.

- gamma:

  Numeric vector of length `n`, the shifts \\\gamma_j\\. `NULL` uses
  generic shifts whose sum is an integer (the Penrose condition for \\n
  = 5\\).

- radius:

  Numeric. Intersections are kept within this distance \\R\\ of the
  origin in grid space; the tiling then covers a region of radius about
  \\nR/2\\ in units of the tile edge.

- verbose:

  Logical. Whether to report the number of rhombs.

## Value

An object of class `tiling` whose tiles are rhombs with columns `type`
(`"thin"` and `"thick"` for \\n = 5\\, `"rhomb"` and `"square"` for \\n
= 4\\, otherwise `"rhomb<angle>"` with the acute angle in degrees),
`grid_r`, `grid_s` (the two grids whose lines cross), `line_r`, `line_s`
(the line indices) and `px`, `py` (the intersection point in grid
space). The metadata records `n`, `gamma`, `theta` and the number of
singular intersections.

## Details

Grid \\j\\ is the set of lines \\\\x \in \mathbb{R}^2 : \langle x, e_j
\rangle + \gamma_j \in \mathbb{Z}\\\\, with unit normals \\e_j =
(\cos\theta_j, \sin\theta_j)\\, \\\theta_j = 2\pi j/n\\ for odd \\n\\
and \\\pi j/n\\ for even \\n\\. Every point \\x\\ not on a line lies in
strips with indices \\K_j(x) = \lceil \langle x, e_j\rangle + \gamma_j
\rceil\\, and the map \\x \mapsto \sum_j K_j(x)\\ e_j\\ sends each mesh
of the multigrid to a vertex of the tiling. The intersection of line
\\k_r\\ of grid \\r\\ with line \\k_s\\ of grid \\s\\ is surrounded by
four meshes, whose images are the corners of a rhomb spanned by \\e_r\\
and \\e_s\\; the rhomb's angles are the angle \\\theta\\ between the two
normals and its supplement \\\pi - \theta\\, so its acute angle is
\\\min(\theta, \pi - \theta)\\.

The multigrid is regular when no three lines meet in a point; then the
rhombs tile the plane without gaps or overlaps. For \\n = 5\\, de Bruijn
proved that the dual of a regular pentagrid with \\\sum_j \gamma_j \in
\mathbb{Z}\\ is a Penrose rhomb tiling, and that every Penrose rhomb
tiling arises this way or, for singular pentagrids, as a limit of such
duals; other sums give generalised Penrose tilings, with vertex stars
that Penrose's matching rules forbid. Moving the shifts while keeping
their sum fixed (a phason shift) flips rhombs locally while the tiling
stays a Penrose tiling.

## References

de Bruijn, N. G. (1981). Algebraic theory of Penrose's non-periodic
tilings of the plane. I. *Indagationes Mathematicae (Proceedings)*,
84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258%2881%2990016-0)

de Bruijn, N. G. (1981). Algebraic theory of Penrose's non-periodic
tilings of the plane. II. *Indagationes Mathematicae (Proceedings)*,
84(1), 53-66.
[doi:10.1016/1385-7258(81)90017-2](https://doi.org/10.1016/1385-7258%2881%2990017-2)

Gähler, F. and Rhyner, J. (1986). Equivalence of the generalised grid
and projection methods for the construction of quasiperiodic tilings.
*Journal of Physics A: Mathematical and General*, 19(2), 267-277.
[doi:10.1088/0305-4470/19/2/020](https://doi.org/10.1088/0305-4470/19/2/020)

## See also

[`multigrid_lines()`](https://robustecologies.github.io/alhamRa/reference/multigrid_lines.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md),
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
t <- multigrid_tiling(5, radius = 4)
t
#> ℹ Tiling: Pentagrid dual (Penrose rhomb tiling)
#>   Construction: dual of the 5-grid, shifts summing to 3
#>   Tiles: 391 (thick 242, thin 149)
#>   Bounding box: x [-10.28, 10.9], y [-11.14, 10.55]
summary(t)
#> ℹ Summary of tiling: Pentagrid dual (Penrose rhomb tiling)
#>   Tiles: 391; total area 317.73568
#>   thick          count 242, frequency 0.618926, area fraction 0.724362
#>   thin           count 149, frequency 0.381074, area fraction 0.275638
#>   Count ratio thick / thin: 1.624161
#>   Edge multiplicities: 1 x 80, 2 x 742
#>   Interior vertex degrees: 3:194, 4:33, 5:97, 6:11, 7:17
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(t)

plot(multigrid_tiling(7, radius = 3), palette = "zellige")

```
