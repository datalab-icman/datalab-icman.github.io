# Isohedral types of the Nasrid mosaics

Lists the isohedral tiling types whose tiles can be obtained from a
regular triangle, square or hexagon by deforming its edges, the
construction of the single-tile mosaics of the Nasrid tradition.

## Usage

``` r
nasrid_types(polygon = NULL)
```

## Arguments

- polygon:

  Character or `NULL`: restrict the table to `"triangle"`, `"square"` or
  `"hexagon"`.

## Value

A `data.frame` with one row per type: `type` (the number of the
isohedral type), `polygon`, `edges` (the edge shapes, one letter per
class of edges: J free, U symmetric about the perpendicular bisector, S
centrally symmetric, I straight), `group` (the wallpaper group of the
mosaic for generic edges) and `stabilizer` (the number of symmetries of
the mosaic that fix one tile) and `deformable` (whether some class of
edges can be cut; `FALSE` for the three regular tilings themselves,
IH20, IH76 and IH93, whose edges are all mirrors).

## Details

A tile of a Nasrid mosaic is a regular polygon whose edges are cut and
the cuts moved to the neighbouring edges by the symmetries of the
mosaic, so that copies of one tile fill the plane. Such a mosaic is an
isohedral tiling whose tiling vertices are the vertices of a regular
tiling \\\\3, 6\\\\, \\\\4, 4\\\\ or \\\\6, 3\\\\. The table was
computed over the 81 isohedral types of tilings by unmarked tiles as
follows. The tiling vertices of a type are affine in its parameters, \\v
= v_0 + J p\\, and they form a regular \\n\\-gon if and only if
\\v\_{k+1} - v_k = \omega (v_k - v\_{k-1})\\ for every \\k\\, with
\\\omega = e^{\pm 2\pi i/n}\\: a linear system in \\p\\, solved by least
squares, whose residual (below \\10^{-9}\\) decides; 57 types admit a
solution. For each, the symmetry group was identified by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
twice, with random edges on random parameters and with random edges on
the regular parameters, comparing the wallpaper group and the order of
the stabiliser of a tile. They agree for 56 types; for IH72, whose
rectangle with straight edges becomes a square, the regular case is the
tiling IH76, and IH72 is dropped. The 56 types are 8 on the triangle, 29
on the square and 19 on the hexagon. Three of them (IH20, IH76, IH93)
have only straight edges and are the regular tilings themselves, with
groups \\p6m\\ and \\p4m\\; the other 53 types (7, 28 and 18) admit cut
edges and realise 13 wallpaper groups, every group except \\pmm\\,
\\p3m1\\, \\p4m\\ and \\p6m\\. A group whose mirrors contain every edge
forces straight edges, which excludes \\p4m\\ and \\p6m\\; \\pmm\\ needs
a rectangle that is not a square; and every isohedral type with group
\\p3m1\\ needs marked tiles. Each type with a cut edge is an infinite
family of tile shapes, so the count is of families and not of tiles.

## References

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md),
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)

## Examples

``` r
nasrid_types("square")
#>    type polygon edges group stabilizer deformable
#> 1    41  square    JJ    p1          1       TRUE
#> 2    42  square   JII    pm          1       TRUE
#> 3    43  square    JJ    pg          1       TRUE
#> 4    44  square    JJ    pg          1       TRUE
#> 5    45  square   JII    cm          1       TRUE
#> 6    46  square  SSSS    p2          1       TRUE
#> 7    47  square   JSS    p2          1       TRUE
#> 8    49  square  ISIS   pmg          1       TRUE
#> 9    50  square   JIS   pmg          1       TRUE
#> 10   51  square   JSS   pgg          1       TRUE
#> 11   52  square    JJ   pgg          1       TRUE
#> 12   53  square   JSS   pgg          1       TRUE
#> 13   54  square  IIIS   cmm          1       TRUE
#> 14   55  square    JJ    p4          1       TRUE
#> 15   56  square   JII   p4g          1       TRUE
#> 16   57  square    SS    p2          2       TRUE
#> 17   58  square    SI   pmg          2       TRUE
#> 18   59  square     J   pgg          2       TRUE
#> 19   61  square     J    p4          2       TRUE
#> 20   62  square     S    p4          4       TRUE
#> 21   64  square    UI    pm          2       TRUE
#> 22   66  square    US   pmg          2       TRUE
#> 23   67  square   SII   cmm          2       TRUE
#> 24   68  square     J    cm          2       TRUE
#> 25   69  square    SS   pmg          2       TRUE
#> 26   71  square     J   p4g          2       TRUE
#> 27   73  square     U   p4g          4       TRUE
#> 28   74  square     S   cmm          4       TRUE
#> 29   76  square     I   p4m          8      FALSE
table(nasrid_types()$group)
#> 
#>   cm  cmm   p1   p2   p3 p31m   p4  p4g  p4m   p6  p6m   pg  pgg   pm  pmg 
#>    5    5    2    6    2    2    3    3    1    3    2    4    8    2    8 
```
