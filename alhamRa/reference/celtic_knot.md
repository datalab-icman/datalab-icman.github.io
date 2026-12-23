# Celtic knot on a rectangular grid

Builds the knot of Celtic knotwork on a rectangle of \\P \times Q\\
cells as the medial graph of the grid graph, with breaks that replace
crossings by turns, and returns it as a pattern that
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
turns into over and under bands.

## Usage

``` r
celtic_knot(
  cols = 6,
  rows = 4,
  breaks = NULL,
  p_break = 0,
  symmetric = TRUE,
  seed = NULL
)
```

## Arguments

- cols, rows:

  Numbers of cells \\P\\ and \\Q\\ of the grid along \\x\\ and \\y\\.

- breaks:

  Optional data frame with columns `x`, `y` (a crossing: integers with
  \\0 \le x \le 2P\\, \\0 \le y \le 2Q\\ and \\x + y\\ odd) and `wall`
  (`"h"` or `"v"`, the direction of the barrier through the crossing off
  which the strands turn).

- p_break:

  Probability of a random break at every crossing not given in `breaks`,
  with a random wall direction.

- symmetric:

  If `TRUE`, the random breaks are repeated in the two mirror lines of
  the rectangle, so that the knot has the symmetry group of the
  rectangle.

- seed:

  Optional integer seed of the random breaks.

## Value

An object of class `c("celtic_knot", "star_pattern")`: a list with
`segments` (the polylines of the strands as segments, in the columns of
a star pattern), `crossings` (a data frame with `x`, `y`, `state`
(`"cross"`, `"h"` or `"v"`) and `edge` (`"h"` or `"v"`, the direction of
the grid edge through the point)), `tiling` (the cells of the grid, side
2), and `meta` (with the number of strands traced, the number given by
the bicycle-space formula, and the route of the formula).

## Details

The grid graph \\S\\ has the vertices \\(2p, 2q)\\, \\0 \le p \le P\\,
\\0 \le q \le Q\\, and its edges have their midpoints at the integer
points with \\x + y\\ odd. The medial graph of \\S\\ has one vertex at
every edge midpoint and one edge for every corner of a face, joining the
midpoints of the two edges of the face that meet at the corner, the
outer face included; it is 4-regular, and reading every vertex as a
crossing gives the plain plait, whose \\\gcd(P + 1, Q + 1)\\ strands are
the closed billiard orbits at 45 degrees in a rectangle of \\(P + 1)
\times (Q + 1)\\ cells (Hemmer 2026, Theorem 3.3). A break at a crossing
replaces it by one of its two smoothings: the strands turn off a
horizontal or a vertical wall through the crossing. On the graph the two
smoothings delete or contract the edge of \\S\\ through the crossing (a
wall across the edge deletes it, a wall along the edge contracts it), so
a knot with breaks is the medial graph of the minor \\H = (S \setminus
D) / C\\, where \\D\\ is the set of deleted edges and \\C\\ the set of
contracted edges, and every medial graph is alternating, which is why
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
finds a consistent over and under.

The strands are the straight-ahead circuits of the medial graph of
\\H\\. For a connected plane graph their number is \\1 + \dim B\\, where
\\B\\ is the bicycle space, the intersection of the cycle space and the
cut space over the field with two elements; with the incidence matrix
\\N\\ of \\H\\ over that field, \\\dim B = \mathrm{rank}\\ N -
\mathrm{rank}\\ N N^{\mathsf T}\\ (Godsil and Royle 2001, chapter 17;
Lamey, Silver and Williams 2016, Theorem 4.4). The function counts the
strands by tracing them and again by this formula summed over the
components of \\H\\, an isolated vertex counting as a component with one
strand, the circle that surrounds it. The formula is applied to \\H\\
when the contracted edges form a forest, to the dual graph when the
duals of the deleted edges form a forest of the dual graph \\S^\*\\ (no
set of deleted edges is a cut of \\S\\), and is `NA` otherwise.

## References

Cromwell, P. R. (1993). Celtic knotwork: mathematical art. *The
Mathematical Intelligencer*, 15(1), 36-47.
[doi:10.1007/BF03025256](https://doi.org/10.1007/BF03025256)

Godsil, C., and Royle, G. (2001). Knots and Eulerian cycles. In
*Algebraic Graph Theory*, chapter 17. Springer, New York.
[doi:10.1007/978-1-4613-0163-9_17](https://doi.org/10.1007/978-1-4613-0163-9_17)

Lamey, K. R., Silver, D. S., and Williams, S. G. (2016). Vertex-colored
graphs, bicycle spaces and Mahler measure. *Journal of Knot Theory and
Its Ramifications*, 25(6), 1650033.
[doi:10.1142/S0218216516500334](https://doi.org/10.1142/S0218216516500334)

Hemmer, D. J. (2026). Billiard orbits in Young diagrams: medial links,
bicycle spaces, and domino tilings. arXiv:2609.16533.
[doi:10.48550/arXiv.2609.16533](https://doi.org/10.48550/arXiv.2609.16533)

## See also

[`print.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/print.celtic_knot.md),
[`summary.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/summary.celtic_knot.md),
[`plot.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/plot.celtic_knot.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)

## Examples

``` r
k <- celtic_knot(6, 4, p_break = 0.3, seed = 3)
k
#> ℹ Celtic knot on 6 x 4 cells
#>   Crossings 46, breaks 12, strands 5
summary(k)
#> ℹ Celtic knot on 6 x 4 cells
#>   Crossings 46, breaks 12
#>   Strands traced 5; crossings passed per strand 14, 22, 22, 20, 14
#> ✔ Bicycle-space count 5 on the primal graph, equal to the traced count
plot(k)

```
