# Table of the Platonic and Archimedean solids

Table of the Platonic and Archimedean solids

## Usage

``` r
polyhedra()
```

## Value

A data frame with one row per solid and columns `name`, `configuration`
(the cyclic vertex configuration), `family` (`"Platonic"` or
`"Archimedean"`), `group` (`"tetrahedral"`, `"octahedral"` or
`"icosahedral"`), `n` (the group is \\(2, 3, n)\\) and `active` (the
mirrors from which the generating point of
[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md)
is equidistant, or `"snub"`).

## See also

[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md)

## Examples

``` r
polyhedra()
#>                           name configuration      family       group n active
#> 1                  tetrahedron         3.3.3    Platonic tetrahedral 3      A
#> 2                         cube         4.4.4    Platonic  octahedral 4      B
#> 3                   octahedron       3.3.3.3    Platonic  octahedral 4      A
#> 4                 dodecahedron         5.5.5    Platonic icosahedral 5      B
#> 5                  icosahedron     3.3.3.3.3    Platonic icosahedral 5      A
#> 6        truncated tetrahedron         3.6.6 Archimedean tetrahedral 3     AC
#> 7                cuboctahedron       3.4.3.4 Archimedean  octahedral 4      C
#> 8               truncated cube         3.8.8 Archimedean  octahedral 4     BC
#> 9         truncated octahedron         4.6.6 Archimedean  octahedral 4     AC
#> 10         rhombicuboctahedron       3.4.4.4 Archimedean  octahedral 4     AB
#> 11     truncated cuboctahedron         4.6.8 Archimedean  octahedral 4    ABC
#> 12                   snub cube     3.3.3.3.4 Archimedean  octahedral 4   snub
#> 13           icosidodecahedron       3.5.3.5 Archimedean icosahedral 5      C
#> 14      truncated dodecahedron       3.10.10 Archimedean icosahedral 5     BC
#> 15       truncated icosahedron         5.6.6 Archimedean icosahedral 5     AC
#> 16      rhombicosidodecahedron       3.4.5.4 Archimedean icosahedral 5     AB
#> 17 truncated icosidodecahedron        4.6.10 Archimedean icosahedral 5    ABC
#> 18           snub dodecahedron     3.3.3.3.5 Archimedean icosahedral 5   snub
```
