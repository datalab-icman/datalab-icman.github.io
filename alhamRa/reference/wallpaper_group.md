# Wallpaper groups

Builds one of the 17 wallpaper groups on a lattice of its Bravais type,
with its coset representatives in the standard setting of the
International Tables, a set of generators and a fundamental domain.

## Usage

``` r
wallpaper_group(group = "p1", a = 1, b = NULL, angle = NULL)
```

## Arguments

- group:

  Character. The short name of the International Tables (`"p1"`, `"p2"`,
  `"pm"`, `"pg"`, `"cm"`, `"pmm"`, `"pmg"`, `"pgg"`, `"cmm"`, `"p4"`,
  `"p4m"`, `"p4g"`, `"p3"`, `"p3m1"`, `"p31m"`, `"p6"`, `"p6m"`), the
  full name (such as `"p4gm"`) or the orbifold symbol (such as `"4*2"`).

- a:

  Numeric. Length of the first basis vector of the conventional cell,
  along the x axis.

- b:

  Numeric or `NULL`. Length of the second basis vector, for the oblique
  and rectangular lattices; `NULL` takes 1.3 a (oblique) or 1.5 a
  (rectangular and centred rectangular). Ignored for the square and
  hexagonal lattices.

- angle:

  Numeric or `NULL`. Angle in radians between the basis vectors of an
  oblique lattice; `NULL` takes 75 degrees. Ignored for the other
  lattices.

## Value

An object of class `plane_group`, a list with `kind` (`"wallpaper"`),
`group`, `full`, `orbifold`, `cost`, `lattice_type`, `point_group`,
`point_group_order`, `order` (largest rotation order), `basis` (complex
vectors \\u, v\\ of the conventional cell), `lattice` (a reduced basis
of the translation lattice), `elements` (the coset representatives of
the translation subgroup, each a list with complex `a`, complex `b` and
logical `rev` for \\z \mapsto a z + b\\ or \\z \mapsto a \bar z + b\\),
`generators` (the lattice translations and the representatives that
generate the group) and `fundamental_domain` (complex vertices of a
convex fundamental domain).

## Details

A map given in lattice coordinates by \\x \mapsto M x + s\\, with \\M\\
an integer matrix, becomes \\z \mapsto B M B^{-1} z + B s\\ in the
plane, where the columns of \\B\\ are the basis vectors; the linear part
must be orthogonal, which fixes the shape of the cell for each lattice
type. The centred rectangular groups `cm` and `cmm` have the
conventional cell \\a \times b\\ and the primitive basis \\u\\ and
\\(u + v)/2\\. The coset representatives are the closure of the
generators modulo the lattice, and their number equals the order of the
point group. The fundamental domain is the Dirichlet domain \\\\z :
\|z - p_0\| \le \|z - g p_0\|\\ \forall g \in G\\\\ of a point \\p_0\\
with trivial stabiliser, so its area equals the area of a primitive cell
divided by the order of the point group; \\p_0\\ is taken from a 6 by 6
grid of the conventional cell so that the domain has the least area
outside the cell.

## References

Aroyo, M. I. (ed.) (2016). *International Tables for Crystallography,
Volume A: Space-group symmetry*, 6th edition. International Union of
Crystallography, Chester.
[doi:10.1107/97809553602060000114](https://doi.org/10.1107/97809553602060000114)

Schattschneider, D. (1978). The plane symmetry groups: their recognition
and notation. *The American Mathematical Monthly*, 85(6), 439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

## See also

[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
[`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
g <- wallpaper_group("p4g")
g
#> ℹ Wallpaper group p4g (p4gm)
#>   Orbifold symbol: 4*2, cost 2
#>   Lattice: square
#>   Point group: D4 of order 8
#>   Coset representatives: 8
#>   Area of the fundamental domain: 0.125
summary(g)
#> ℹ Wallpaper group p4g (p4gm)
#>   Orbifold symbol: 4*2, cost 2
#>   Lattice: square
#>   Point group: D4 of order 8
#>   Coset representatives: 8
#>   Area of the fundamental domain: 0.125
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 180.0 degrees about (0, 0)
#>   3. Rotation by 90.0 degrees about (0, 0)
#>   4. Glide reflection along the axis at 90.0 degrees through (-0.25, 1.531e-17), glide 0.5
#>   5. Rotation by -90.0 degrees about (0, 0)
#>   6. Glide reflection along the axis at 0.0 degrees through (0, -0.25), glide 0.5
#>   7. Reflection in the axis at 45.0 degrees through (0.25, -0.25)
#>   8. Reflection in the axis at 135.0 degrees through (-0.25, -0.25)
plot(g)

# The same group from its orbifold symbol, on a larger cell.
wallpaper_group("4*2", a = 2)
#> ℹ Wallpaper group p4g (p4gm)
#>   Orbifold symbol: 4*2, cost 2
#>   Lattice: square
#>   Point group: D4 of order 8
#>   Coset representatives: 8
#>   Area of the fundamental domain: 0.5
```
