# Define a substitution rule

Creates an object of class `substitution_rule` from prototiles and the
decomposition of each prototile into smaller copies of the prototiles.

## Usage

``` r
substitution_rule(
  name,
  prototiles,
  children,
  inflation,
  merge = NULL,
  description = "",
  dissection = TRUE
)
```

## Arguments

- name:

  Character. Name of the rule.

- prototiles:

  Named list of prototiles, each given by its vertices as a complex
  vector (or a two-column matrix) in boundary order.

- children:

  Named list, one entry per prototile, each a list of children; a child
  is a list with `type` (the name of a prototile) and `vertices`
  (complex, the positions of the child's vertices inside the parent
  prototile, in the vertex order of the child's prototile).

- inflation:

  Numeric. Linear inflation factor \\\lambda \> 1\\: the children are
  copies of the prototiles scaled by \\1/\lambda\\.

- merge:

  Optional list describing how half-tiles are joined into whole tiles: a
  list of entries `list(half = <type>, edge = c(i, j), whole = <type>)`,
  where two halves of type `half` sharing the edge between their
  vertices `i` and `j` form one tile of type `whole`.

- description:

  Character. One-line description used by `print`.

- dissection:

  Logical. `TRUE` (the default) when the children of each prototile
  dissect it; `FALSE` when children may extend beyond their parent and
  part of the parent is covered by children of its neighbours, each tile
  of an iterated patch being the child of exactly one parent. The flag
  only changes how
  [`summary.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/summary.substitution_rule.md)
  and
  [`plot.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/plot.substitution_rule.md)
  report the areas of the children.

## Value

An object of class `substitution_rule`: a list with `name`, `prototiles`
(complex vertex vectors), `children` (each child with its similarity
`a`, `b`, `s` relative to its prototile), `inflation`, `matrix` (the
substitution matrix), `merge`, `description` and `dissection`.

## Details

A substitution (or inflation) rule \\\sigma\\ with prototiles \\P_1,
\ldots, P_m\\ and factor \\\lambda\\ writes each prototile as a union
with disjoint interiors \\P_i = \bigcup_k h\_{ik}(P\_{j\_{ik}})\\, where
every \\h\_{ik}\\ is a similarity of ratio \\1/\lambda\\. The
constructor recovers each \\h\_{ik}\\ from the vertex positions of the
child, testing both orientations. The substitution matrix \\M\_{ji} =
\\\\k : j\_{ik} = j\\\\ counts the children of type \\j\\ in prototile
\\i\\; for a primitive rule its Perron-Frobenius eigenvalue equals the
area inflation \\\lambda^2\\, and its right eigenvector gives the
asymptotic tile frequencies. Some rules, such as Socolar's dodecagonal
rule in
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
assign to each parent children that cross its boundary and leave part of
it to the children of its neighbours; the union is then not \\P_i\\, and
such a rule is built with `dissection = FALSE`. The children of all
parents still form a tiling when the rule is consistent, which the
constructor cannot check from one prototile and which needs a test on
iterated patches.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md),
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
[`print.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/print.substitution_rule.md),
[`summary.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/summary.substitution_rule.md),
[`plot.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/plot.substitution_rule.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)

## Examples

``` r
# The chair (L-tromino) substitution with factor 2.
L <- c(0, 2, 2 + 1i, 1 + 1i, 1 + 2i, 2i)
r <- substitution_rule(
  "Chair", prototiles = list(chair = L),
  children = list(chair = list(
    list(type = "chair", vertices = L / 2 + (0.5 + 0.5i)),
    list(type = "chair", vertices = L / 2),
    list(type = "chair", vertices = Conj(L * 1i) / 2 * (-1) + 2 + 0i),
    list(type = "chair", vertices = Conj(L * 1i) / 2 * (-1i) * 1i + 2i))),
  inflation = 2)
r
#> ℹ Substitution rule: Chair
#>   Prototiles: chair
#>   Inflation factor: 2.0000000000
#>   Substitution matrix (rows: child type, columns: parent type):
#>          chair
#>   chair      4
```
