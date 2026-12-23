# Isohedral tiling types

Lists the 81 types of isohedral tilings of the plane, with the data that
control the shape of their prototile.

## Usage

``` r
isohedral_types()
```

## Value

A data frame with one row per type and columns `type` (the number in the
IH numbering of Grünbaum and Shephard), `label` (`"IH1"` to `"IH93"`),
`n_params` (free parameters of the tiling vertices), `n_aspects` (tiles
in one translational unit, equal to the order of the point group of the
tiling divided by the order of the stabiliser of a tile), `n_vertices`
(tiling vertices of the prototile), `n_edge_shapes` (distinct edge
shapes), `edge_shapes` (their letters: J free, U mirror symmetric, S
centrally symmetric, I straight), `edge_word` (the edge shape of each
tiling edge in order around the tile, as letters `a`, `b`, ...) and
`n_colours` (colours of the default colouring of Tactile).

## Details

A tiling is isohedral when its symmetry group acts transitively on its
tiles: every tile is mapped onto every other by a symmetry of the whole
tiling. Grünbaum and Shephard (1977, 1987) classified such tilings into
93 types, numbered IH1 to IH93 and distinguished by how the symmetries
act on the edges and vertices of the tiles. In 12 of them the relation
between adjacent tiles can only be realised by markings that fix the
orientation of each tile; the other 81 are the types of their 1977 paper
on unmarked tiles, and are the types listed here. These are the tilings
that Escher explored in his periodic drawings: a tile whose edges may be
deformed, subject to the symmetry of each edge, while the copies keep
fitting together.

The prototile of a type is a polygon whose corners, the tiling vertices,
depend affinely on `n_params` parameters. Its sides are tiling edges;
edges that the tiling's symmetries map onto one another must have the
same shape, which is why one edge shape can serve several sides. An edge
shape is a path from 0 to 1 in the complex plane; a J path is free, a U
path is symmetric under reflection in the perpendicular bisector \\w
\mapsto 1 - \bar w\\, an S path under the half-turn \\w \mapsto 1 - w\\
about its midpoint, and an I path under both, so it is straight.

The tables come from Kaplan's Tactile library (BSD-3 licence, see
`inst/COPYRIGHTS`).

## References

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)

## Examples

``` r
ih <- isohedral_types()
head(ih)
#>   type label n_params n_aspects n_vertices n_edge_shapes edge_shapes edge_word
#> 1    1   IH1        4         1          6             3         JJJ    abcabc
#> 2    2   IH2        4         2          6             3         JJJ    aabccb
#> 3    3   IH3        4         2          6             3         JJJ    abacbc
#> 4    4   IH4        6         2          6             5       SJSSS    abcdbe
#> 5    5   IH5        5         4          6             4        SJJS    abccbd
#> 6    6   IH6        5         4          6             4        SJSJ    abcdbd
#>   n_colours
#> 1         3
#> 2         3
#> 3         3
#> 4         3
#> 5         3
#> 6         3
table(ih$n_aspects)
#> 
#>  1  2  3  4  6  8 12 
#> 17 27  6 20  8  2  1 
```
