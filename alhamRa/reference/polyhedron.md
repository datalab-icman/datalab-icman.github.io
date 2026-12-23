# Platonic and Archimedean solids

Builds one of the 5 Platonic or 13 Archimedean solids by Wythoff's
construction: the orbit of a point of the fundamental triangle of the
reflection group \\(2, 3, n)\\ under the group, with the faces as the
convex hull of the orbit.

## Usage

``` r
polyhedron(name)
```

## Arguments

- name:

  Character: a name of
  [`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md),
  such as `"icosahedron"` or `"truncated icosahedron"`.

## Value

An object of class `polyhedron`: a list with `vertices` (a matrix with
one row per vertex, on the unit sphere), `faces` (a list of vertex
indices of each face, counterclockwise seen from outside), `edges` (a
two-column matrix of vertex indices), and `meta` (with `name`, `family`,
`group`, `n`, `active`, `configuration` (the cyclic vertex
configuration, read from the faces), `generator` (the point of the
fundamental triangle) and `group_order` (the order of the symmetry group
of the polyhedron, reflections included for every solid except the two
snubs)).

## Details

The triangle \\ABC\\ has the angles \\\pi/n\\ at \\A\\, \\\pi/3\\ at
\\B\\ and \\\pi/2\\ at \\C\\, with \\n = 3, 4, 5\\ for the tetrahedral,
octahedral and icosahedral groups of orders 24, 48 and 120; by the
spherical law of cosines for angles its sides satisfy \\\cos AB =
\cot(\pi/n)\cot(\pi/3)\\ and \\\cos AC = \cos(\pi/3)/\sin(\pi/n)\\. With
\\N\\ the matrix whose rows are the unit normals of the three mirrors,
oriented toward the opposite vertices, the generating point \\x\\ solves
\\N x = a\\ for a vector \\a\\ of zeros and ones, normalised to the unit
sphere: it lies on the mirrors with \\a_i = 0\\ and is equidistant from
the others, so that all edges of the orbit have one length. A vertex of
the triangle gives a regular or quasiregular solid, a point on one side
a truncation or a cantellation, and the incentre the omnitruncation. The
snub solids are the orbits under the rotation subgroup of the point at
which the rotations about \\A\\, \\B\\ and \\C\\ move it by equal
distances, found by Newton's method. The faces are the planes through
three vertices with all vertices on one side, found by exhaustive search
in C++.

## References

Coxeter, H. S. M., Longuet-Higgins, M. S. and Miller, J. C. P. (1954).
Uniform polyhedra. *Philosophical Transactions of the Royal Society of
London. Series A*, 246(916), 401-450.
[doi:10.1098/rsta.1954.0003](https://doi.org/10.1098/rsta.1954.0003)

Cromwell, P. R. (1997). *Polyhedra*. Cambridge University Press,
Cambridge. ISBN 978-0-521-55432-9.

## See also

[`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md),
[`print.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/print.polyhedron.md),
[`summary.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/summary.polyhedron.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md),
[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)

## Examples

``` r
p <- polyhedron("truncated icosahedron")
p
#> ℹ Polyhedron: truncated icosahedron (Archimedean, icosahedral group)
#>   Vertex configuration 5.6.6; vertices 60, edges 90, faces 32
summary(p)
#> ℹ Polyhedron: truncated icosahedron, vertex configuration 5.6.6
#>   Faces: 12 of 5 sides, 20 of 6 sides
#>   Euler characteristic 2; edge lengths 0.4035482 to 0.4035482; circumradius / edge 2.478019
plot(p)

```
