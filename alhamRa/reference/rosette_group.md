# Rosette groups

Builds the cyclic group \\C_n\\ of the rotations about the origin by
multiples of \\2\pi/n\\, or the dihedral group \\D_n\\, which adds \\n\\
mirrors through the origin.

## Usage

``` r
rosette_group(n = 1, dihedral = FALSE)
```

## Arguments

- n:

  Integer, at least 1. Order of the rotation subgroup.

- dihedral:

  Logical. Whether to add the mirrors.

## Value

An object of class `plane_group` with `kind = "rosette"`, `group`
(`"Cn"` or `"Dn"`), `orbifold` (the symbol \\nn\\ or \\{\*}nn\\ of the
group acting on the sphere), `cost`, `point_group`, `point_group_order`
(the order of the group), `order` (\\n\\), `elements` and
`fundamental_domain` (a sector of the unit disc, of angle \\2\pi/n\\ for
\\C_n\\ and \\\pi/n\\ for \\D_n\\).

## Details

The rotations are \\z \mapsto e^{2\pi i k/n} z\\ and the mirrors \\z
\mapsto e^{2\pi i k/n} \bar z\\, whose axes make the angles \\\pi k/n\\
with the x axis, for \\k = 0, \dots, n - 1\\. Leonardo's theorem states
that every finite group of isometries of the plane is conjugate to one
of these.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

Weyl, H. (1952). *Symmetry*. Princeton University Press, Princeton.
Paperback reissue, ISBN 978-0-691-02374-8.

## See also

[`print.plane_group()`](https://robustecologies.github.io/alhamRa/reference/print.plane_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md),
[`plot.plane_group()`](https://robustecologies.github.io/alhamRa/reference/plot.plane_group.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
g <- rosette_group(8, dihedral = TRUE)
g
#> ℹ Rosette group D8
#>   Orbifold symbol: *88, cost 1.875
#>   Point group: D8 of order 16
summary(g)
#> ℹ Rosette group D8
#>   Orbifold symbol: *88, cost 1.875
#>   Point group: D8 of order 16
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 45.0 degrees about (-0, 0)
#>   3. Rotation by 90.0 degrees about (-0, 0)
#>   4. Rotation by 135.0 degrees about (0, 0)
#>   5. Rotation by 180.0 degrees about (0, 0)
#>   6. Rotation by -135.0 degrees about (0, 0)
#>   7. Rotation by -90.0 degrees about (0, 0)
#>   8. Rotation by -45.0 degrees about (0, 0)
#>   9. Reflection in the axis at 0.0 degrees through (0, 0)
#>   10. Reflection in the axis at 22.5 degrees through (0, 0)
#>   11. Reflection in the axis at 45.0 degrees through (0, 0)
#>   12. Reflection in the axis at 67.5 degrees through (0, 0)
#>   13. Reflection in the axis at 90.0 degrees through (0, 0)
#>   14. Reflection in the axis at 112.5 degrees through (0, 0)
#>   15. Reflection in the axis at 135.0 degrees through (0, 0)
#>   16. Reflection in the axis at 157.5 degrees through (0, 0)
plot(g)

```
