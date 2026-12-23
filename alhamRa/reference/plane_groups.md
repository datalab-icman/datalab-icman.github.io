# Catalogue of the plane symmetry groups

Lists the 17 wallpaper groups and the 7 frieze groups with their names
in the notation of the International Tables, Conway's orbifold symbols,
their lattices and point groups, and the cost of each orbifold symbol.

## Usage

``` r
plane_groups(kind = c("all", "wallpaper", "frieze"))
```

## Arguments

- kind:

  Character. `"wallpaper"`, `"frieze"` or `"all"`.

## Value

A data frame with one row per group and columns `kind`, `group` (short
name of the International Tables), `full` (full name), `orbifold`
(Conway's symbol, with `o` for a handle, `x` for a cross-cap and the
infinity sign U+221E for a cone point of infinite order), `conway`
(Conway's name of a frieze group), `lattice` (Bravais lattice of a
wallpaper group), `point_group` (\\C_n\\ or \\D_n\\),
`point_group_order`, `rotation_order` (largest order of a rotation) and
`cost` (the value of
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md),
equal to 2 for every row).

## Details

A plane group \\G\\ contains a normal subgroup \\T\\ of translations, a
lattice of rank 2 for a wallpaper group and of rank 1 for a frieze
group, and the quotient \\G/T\\ is isomorphic to the point group, the
group of the linear parts of the elements of \\G\\. The point group is
cyclic, \\C_n\\, or dihedral, \\D_n\\, of order \\n\\ or \\2n\\, and the
crystallographic restriction allows only \\n \in \\1, 2, 3, 4, 6\\\\ for
a wallpaper group and \\n \in \\1, 2\\\\ for a frieze group. The
orbifold symbol describes the quotient surface \\\mathbb{R}^2/G\\:
digits before a star are cone points, digits after a star are corner
points on a mirror boundary, a star is a mirror boundary, `x` a
cross-cap and `o` a handle.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

Schattschneider, D. (1978). The plane symmetry groups: their recognition
and notation. *The American Mathematical Monthly*, 85(6), 439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

## See also

[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
plane_groups()
#>         kind group full orbifold         conway             lattice point_group
#> 1  wallpaper    p1   p1        o           <NA>             oblique          C1
#> 2  wallpaper    p2   p2     2222           <NA>             oblique          C2
#> 3  wallpaper    pm p1m1       **           <NA>         rectangular          D1
#> 4  wallpaper    pg p1g1       xx           <NA>         rectangular          D1
#> 5  wallpaper    cm c1m1       *x           <NA> centred rectangular          D1
#> 6  wallpaper   pmm p2mm    *2222           <NA>         rectangular          D2
#> 7  wallpaper   pmg p2mg      22*           <NA>         rectangular          D2
#> 8  wallpaper   pgg p2gg      22x           <NA>         rectangular          D2
#> 9  wallpaper   cmm c2mm     2*22           <NA> centred rectangular          D2
#> 10 wallpaper    p4   p4      442           <NA>              square          C4
#> 11 wallpaper   p4m p4mm     *442           <NA>              square          D4
#> 12 wallpaper   p4g p4gm      4*2           <NA>              square          D4
#> 13 wallpaper    p3   p3      333           <NA>           hexagonal          C3
#> 14 wallpaper  p3m1 p3m1     *333           <NA>           hexagonal          D3
#> 15 wallpaper  p31m p31m      3*3           <NA>           hexagonal          D3
#> 16 wallpaper    p6   p6      632           <NA>           hexagonal          C6
#> 17 wallpaper   p6m p6mm     *632           <NA>           hexagonal          D6
#> 18    frieze  p111 p111       ∞∞            hop                <NA>          C1
#> 19    frieze  p1a1 p1a1       ∞x           step                <NA>          D1
#> 20    frieze  pm11 pm11      *∞∞          sidle                <NA>          D1
#> 21    frieze  p1m1 p1m1       ∞*           jump                <NA>          D1
#> 22    frieze  p112 p112      22∞   spinning hop                <NA>          C2
#> 23    frieze  pma2 pma2      2*∞ spinning sidle                <NA>          D2
#> 24    frieze  pmm2 pmm2     *22∞  spinning jump                <NA>          D2
#>    point_group_order rotation_order cost
#> 1                  1              1    2
#> 2                  2              2    2
#> 3                  2              1    2
#> 4                  2              1    2
#> 5                  2              1    2
#> 6                  4              2    2
#> 7                  4              2    2
#> 8                  4              2    2
#> 9                  4              2    2
#> 10                 4              4    2
#> 11                 8              4    2
#> 12                 8              4    2
#> 13                 3              3    2
#> 14                 6              3    2
#> 15                 6              3    2
#> 16                 6              6    2
#> 17                12              6    2
#> 18                 1              1    2
#> 19                 2              1    2
#> 20                 2              1    2
#> 21                 2              1    2
#> 22                 2              2    2
#> 23                 4              2    2
#> 24                 4              2    2
plane_groups("frieze")
#>     kind group full orbifold         conway lattice point_group
#> 1 frieze  p111 p111       ∞∞            hop    <NA>          C1
#> 2 frieze  p1a1 p1a1       ∞x           step    <NA>          D1
#> 3 frieze  pm11 pm11      *∞∞          sidle    <NA>          D1
#> 4 frieze  p1m1 p1m1       ∞*           jump    <NA>          D1
#> 5 frieze  p112 p112      22∞   spinning hop    <NA>          C2
#> 6 frieze  pma2 pma2      2*∞ spinning sidle    <NA>          D2
#> 7 frieze  pmm2 pmm2     *22∞  spinning jump    <NA>          D2
#>   point_group_order rotation_order cost
#> 1                 1              1    2
#> 2                 2              1    2
#> 3                 2              1    2
#> 4                 2              1    2
#> 5                 2              2    2
#> 6                 4              2    2
#> 7                 4              2    2
```
