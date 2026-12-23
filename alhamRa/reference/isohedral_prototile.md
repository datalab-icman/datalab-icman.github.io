# Prototile of an isohedral tiling

Computes the prototile of an isohedral type for given tiling-vertex
parameters and edge shapes, with the lattice and the aspect
transformations that lay copies of it over the plane.

## Usage

``` r
isohedral_prototile(type, params = NULL, edges = NULL, check = TRUE)
```

## Arguments

- type:

  Integer or string such as `"IH7"`: the isohedral type.

- params:

  Numeric vector of length `n_params` (see
  [`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)),
  or `NULL` for Tactile's default values.

- edges:

  `NULL` for straight edges, the result of
  [`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md),
  or a list with one path per edge shape (complex vectors, two-column
  matrices or data frames with `x` and `y`, each running from 0 to 1).
  The symmetry of each edge shape is imposed by orthogonal projection.

- check:

  Logical. Whether to shrink the edge deformations, by factors of 0.8,
  until the outline does not cross itself.

## Value

An object of class `isohedral_prototile`, a list with `type`, `params`,
`edges` (the symmetrised paths), `shapes` (the letter of each edge
shape), `edge_shape_ids`, `vertices` (the tiling vertices, complex),
`outline` (the closed outline, complex, counter-clockwise), `aspects` (a
matrix with one row \\(a, b, c, d, e, f)\\ per aspect, the affine map
\\x' = ax + by + c\\, \\y' = dx + ey + f\\), `t1`, `t2` (the translation
vectors, complex), `colouring` (Tactile's colouring table), `orient`
(for each tiling edge, the index 0 to 3 of its isometry \\\sigma_k\\ in
the order \\w\\, \\1 - w\\, \\1 - \bar w\\, \\\bar w\\ of the details),
`reversed` (whether that isometry exchanges the endpoints, so that the
path is traversed backwards) and `area`.

## Details

The tiling vertices are affine functions of the parameters. Tiling edge
\\k\\ runs from vertex \\v_k\\ to \\v\_{k+1}\\; it takes the canonical
path \\w\\ of its edge shape to \\v_k + (v\_{k+1} - v_k)\\
\sigma_k(w)\\, where \\\sigma_k\\ is one of the isometries \\w\\, \\1 -
w\\, \\1 - \bar w\\, \\\bar w\\ fixed by the type, and the path is
traversed backwards when \\\sigma_k\\ exchanges the endpoints. The
aspects \\A_1, \dots, A_m\\ place the \\m\\ tiles of one translational
unit, and every tile of the tiling is the image of the prototile under
\\x \mapsto A_k x + a\\ t_1 + b\\ t_2\\, with \\k \in \\1, \dots, m\\\\
and \\a, b \in \mathbb{Z}\\.

Because the copies of an edge interlock exactly, the deformation of the
edges does not change the area of the tile: \\m\\ tiles fill one cell of
the lattice, so the area is \\\|t_1 \times t_2\| / m\\ whatever the edge
shapes. [`summary()`](https://rdrr.io/r/base/summary.html) reports this
identity.

## References

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`print.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/print.isohedral_prototile.md),
[`summary.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/summary.isohedral_prototile.md),
[`plot.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/plot.isohedral_prototile.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md),
[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)

## Examples

``` r
p <- isohedral_prototile("IH7", edges = isohedral_edges("IH7", seed = 3))
p
#> ℹ Isohedral prototile IH7
#>   Tiling vertices: 6; edge shapes: J J J (word aabbcc)
#>   Parameters: 0.6000, 0.1964
#>   Aspects: 3; area: 0.866025; outline points: 192
summary(p)
#> ℹ Summary of isohedral prototile IH7
#>   Lattice: |t1| = 1.7321, |t2| = 1.7321, angle 120°
#>   Tile area 0.8660254; cell area / aspects 0.8660254
#> ✔ Area identity holds to relative error 4.35e-12
#> ✔ Self-crossings of the outline: 0
#>   Aspects: translation, rotation 120°, rotation -120°
plot(p)

```
