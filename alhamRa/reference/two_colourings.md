# Two-colourings of a plane group

Enumerates the subgroups of index 2 of a wallpaper, frieze or rosette
group, each with the perfect two-colouring of a pattern of the group
that it defines, and identifies the type of every subgroup.

## Usage

``` r
two_colourings(group, window = NULL)
```

## Arguments

- group:

  A group name accepted by
  [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
  (`"p4g"`, `"pmm2"`, `"D4"`, ...) or an object of class `plane_group`.

- window:

  Numeric or `NULL`. Window of the pattern built by
  [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md);
  `NULL` takes four times the longest basis vector for a wallpaper group
  and eight times the translation length for a frieze group.

## Value

An object of class `two_colourings`: a list with `table` (a data frame
with one row per subgroup of index 2 and columns `colouring`, `subgroup`
(the type of the subgroup in IUC notation), `orbifold`, `translations`
(`"all"` when the subgroup keeps every translation, `"index 2"`
otherwise) and `phi`, the values of the homomorphism onto
\\\mathbb{Z}\_2\\ on the lattice vectors and on the coset
representatives), `pattern` (the pattern of
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
with one column `colouring_k` per subgroup), `group`, and `dimension`,
the dimension of \\\mathrm{Hom}(G, \mathbb{Z}\_2)\\ over
\\\mathbb{Z}\_2\\.

## Details

A subgroup \\H\\ of index 2 in \\G\\ is normal, and it is the kernel of
a unique homomorphism \\\phi: G \to \mathbb{Z}\_2\\ onto; colouring the
tile \\t\_{ij} g_e T_0\\ of a pattern with a free orbit of tiles by
\\\phi(t\_{ij} g_e) = i\\\phi(t_u) + j\\\phi(t_v) + \phi(g_e)\\ gives a
perfect colouring whose colour-preserving group is \\H\\, and
conversely. Every candidate assignment of 0 or 1 to the lattice vectors
\\t_u, t_v\\ and to the coset representatives \\g_e\\ is tested: it is a
homomorphism exactly when each generator either keeps or swaps all
colours of the pattern. The homomorphisms form the vector space
\\\mathrm{Hom}(G, \mathbb{Z}\_2) \cong \mathrm{Hom}(G^{ab}/2G^{ab},
\mathbb{Z}\_2)\\, so their number is \\2^d\\ and the number of subgroups
of index 2 is \\2^d - 1\\; for example \\d = 2\\ for \\p1 \cong
\mathbb{Z}^2\\, \\d = 3\\ for \\p2\\, whose abelianisation is
\\\mathbb{Z}\_2^3\\, and \\d = 0\\ for \\p3\\, whose abelianisation
\\\mathbb{Z}\_3 \times \mathbb{Z}\_3\\ has no quotient of order 2. The
type of each subgroup is found by `identify_symmetry(colour = TRUE)` on
the coloured pattern; subgroups are listed one by one, not up to
conjugacy or affine equivalence.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[`print.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/print.two_colourings.md),
[`summary.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/summary.two_colourings.md),
[`plot.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/plot.two_colourings.md),
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)

## Examples

``` r
tc <- two_colourings("p4")
tc
#> ℹ Two-colourings of p4 (442)
#>   Subgroups of index 2: 3; dim Hom(G, Z2) = 2
#>    1  p4     442      translations index 2
#>    2  p2     2222     translations all
#>    3  p4     442      translations index 2
summary(tc)
#> ℹ Summary of the two-colourings of p4
#>   Subgroups of index 2: 3 = 2^2 - 1
#>   p2     translations all      1
#>   p4     translations index 2  2
plot(tc)

```
