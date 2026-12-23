# Frieze groups

Builds one of the 7 frieze groups, the symmetry groups of patterns that
repeat along one direction, with the axis of the strip along the x axis.

## Usage

``` r
frieze_group(group = "p111", a = 1)
```

## Arguments

- group:

  Character. The name in the notation of the International Tables
  (`"p111"`, `"p1a1"`, `"pm11"`, `"p1m1"`, `"p112"`, `"pma2"`,
  `"pmm2"`), Conway's name (`"hop"`, `"step"`, `"sidle"`, `"jump"`,
  `"spinning hop"`, `"spinning sidle"`, `"spinning jump"`) or the
  orbifold symbol.

- a:

  Numeric. Length of the shortest translation.

## Value

An object of class `plane_group` with `kind = "frieze"`, the fields
listed in
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)
(with `lattice` the complex translation \\a\\, `basis` equal to it and
`lattice_type` `NA`) and `conway`, Conway's name; `fundamental_domain`
is a Dirichlet domain cut to the strip \\\|y\| \le a/2\\.

## Details

The axis of the strip is the line \\y = 0\\. The coset representatives
are: for `p1a1` the glide \\z \mapsto \bar z + a/2\\; for `pm11` the
mirror \\x = 0\\; for `p1m1` the mirror \\y = 0\\; for `p112` the
half-turn about 0; for `pma2` the half-turn about 0, the mirror \\x =
a/4\\ and the glide along the axis; for `pmm2` the half-turn about 0 and
the mirrors \\x = 0\\ and \\y = 0\\.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

Washburn, D. K. and Crowe, D. W. (1988). *Symmetries of Culture: Theory
and Practice of Plane Pattern Analysis*. University of Washington Press,
Seattle. ISBN 978-0-295-97084-4.

## See also

[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
[`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
g <- frieze_group("pma2")
g
#> ℹ Frieze group pma2 (spinning sidle)
#>   Orbifold symbol: 2*∞, cost 2
#>   Point group: D2 of order 4
#>   Coset representatives: 4
#>   Area of the fundamental domain: 0.25 (cut to the strip |y| <= a/2)
summary(g)
#> ℹ Frieze group pma2 (spinning sidle)
#>   Orbifold symbol: 2*∞, cost 2
#>   Point group: D2 of order 4
#>   Coset representatives: 4
#>   Area of the fundamental domain: 0.25 (cut to the strip |y| <= a/2)
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 180.0 degrees about (0, 0)
#>   3. Reflection in the axis at 90.0 degrees through (-0.25, 1.531e-17)
#>   4. Glide reflection along the axis at 0.0 degrees through (0, 0), glide 0.5
plot(g)

frieze_group("spinning jump")
#> ℹ Frieze group pmm2 (spinning jump)
#>   Orbifold symbol: *22∞, cost 2
#>   Point group: D2 of order 4
#>   Coset representatives: 4
#>   Area of the fundamental domain: 0.25 (cut to the strip |y| <= a/2)
```
