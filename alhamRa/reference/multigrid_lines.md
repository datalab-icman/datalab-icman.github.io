# Lines of a multigrid

Returns the lines of the multigrid whose dual is built by
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md),
clipped to a disc, for plotting the grid beside its tiling.

## Usage

``` r
multigrid_lines(n = 5, gamma = NULL, radius = 5)
```

## Arguments

- n:

  Integer, at least 3. Number of grids.

- gamma:

  Numeric vector of length `n`, or `NULL` for the defaults of
  [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md).

- radius:

  Numeric. Radius of the disc to which the lines are clipped.

## Value

A data frame with one row per line segment: `grid`, `k` (the line
index), `x`, `y`, `xend`, `yend`.

## Details

Line \\k\\ of grid \\j\\ is \\\\x : \langle x, e_j\rangle = k -
\gamma_j\\\\; its chord in the disc of radius \\R\\ has half-length
\\\sqrt{R^2 - (k - \gamma_j)^2}\\.

## References

de Bruijn, N. G. (1981). Algebraic theory of Penrose's non-periodic
tilings of the plane. I. *Indagationes Mathematicae (Proceedings)*,
84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258%2881%2990016-0)

## See also

[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)

## Examples

``` r
l <- multigrid_lines(5, radius = 3)
head(l)
#>   grid  k          x         y       xend     yend
#> 1    1 -2 -2.4313708 -1.757395 -2.4313708 1.757395
#> 2    1 -1 -1.4313708 -2.636509 -1.4313708 2.636509
#> 3    1  0 -0.4313708 -2.968825 -0.4313708 2.968825
#> 4    1  1  0.5686292 -2.945617  0.5686292 2.945617
#> 5    1  2  1.5686292 -2.557226  1.5686292 2.557226
#> 6    1  3  2.5686292 -1.549885  2.5686292 1.549885
library(ggplot2)
ggplot(l, aes(x, y, xend = xend, yend = yend, colour = factor(grid))) +
  geom_segment() + coord_equal()

```
