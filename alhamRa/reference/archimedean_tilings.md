# Catalogue of the Archimedean tilings and their Laves duals

Lists the 11 edge-to-edge tilings of the plane by regular polygons whose
vertices are all alike (the 3 regular and the 8 semiregular tilings),
with their names, their Laves duals and their wallpaper groups.

## Usage

``` r
archimedean_tilings()
```

## Value

A data frame with one row per tiling and columns `config` (the vertex
configuration as a dotted list), `symbol` (the same with exponents),
`name`, `dual` (the name of the Laves dual), `regular` (logical, `TRUE`
for the three regular tilings), `chiral` (logical, `TRUE` for the snub
hexagonal tiling, which exists in two mirror-image forms), `symmetry`
(the wallpaper group in IUC notation, shared by the tiling and its
dual), and the counts `polygons` and `vertices` of a translational unit.

## Details

The vertex configuration lists the numbers of sides of the polygons met
in cyclic order around a vertex: in `3.4.6.4` a triangle, a square, a
hexagon and a square surround every vertex. The interior angles \\(1 -
2/n_i)\pi\\ of the polygons around a vertex sum to \\2\pi\\, which
leaves 21 configurations up to rotation and reflection (17 sets of
polygons). Six of them (\\3.7.42\\, \\3.8.24\\, \\3.9.18\\, \\3.10.15\\,
\\4.5.20\\ and \\5.5.10\\) fit around a single vertex but occur in no
edge-to-edge tiling by regular polygons, four more occur only in tilings
with vertices of more than one kind, and exactly 11 extend to tilings in
which every vertex has the same configuration. The Laves tiling of a
configuration is the dual tiling whose vertices are the centres of the
polygons and whose tiles, one per vertex of the Archimedean tiling, are
all congruent.

## References

Grünbaum, B. and Shephard, G. C. (1977). Tilings by regular polygons.
*Mathematics Magazine*, 50(5), 227-247.
[doi:10.1080/0025570X.1977.11976655](https://doi.org/10.1080/0025570X.1977.11976655)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
[`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
archimedean_tilings()
#>         config    symbol                   name                   dual regular
#> 1  3.3.3.3.3.3       3^6             Triangular              Hexagonal    TRUE
#> 2      4.4.4.4       4^4                 Square                 Square    TRUE
#> 3        6.6.6       6^3              Hexagonal             Triangular    TRUE
#> 4    3.3.3.3.6     3^4.6         Snub hexagonal      Floret pentagonal   FALSE
#> 5    3.3.3.4.4   3^3.4^2   Elongated triangular   Prismatic pentagonal   FALSE
#> 6    3.3.4.3.4 3^2.4.3.4            Snub square       Cairo pentagonal   FALSE
#> 7      3.4.6.4   3.4.6.4     Rhombitrihexagonal Deltoidal trihexagonal   FALSE
#> 8      3.6.3.6   3.6.3.6           Trihexagonal              Rhombille   FALSE
#> 9      3.12.12    3.12^2    Truncated hexagonal     Triakis triangular   FALSE
#> 10      4.6.12    4.6.12 Truncated trihexagonal           Kisrhombille   FALSE
#> 11       4.8.8     4.8^2       Truncated square        Tetrakis square   FALSE
#>    chiral symmetry polygons vertices
#> 1   FALSE      p6m        2        1
#> 2   FALSE      p4m        1        1
#> 3   FALSE      p6m        1        2
#> 4    TRUE       p6        9        6
#> 5   FALSE      cmm        3        2
#> 6   FALSE      p4g        6        4
#> 7   FALSE      p6m        6        6
#> 8   FALSE      p6m        3        3
#> 9   FALSE      p6m        3        6
#> 10  FALSE      p6m        6       12
#> 11  FALSE      p4m        2        4
```
