# Two-generator Kleinian group with a parabolic commutator

Builds the generators \\a\\ and \\b\\ of a group with given traces by
Grandma's recipe of Mumford, Series and Wright, so that the commutator
\\abAB\\ is parabolic, and draws its limit set.

## Usage

``` r
kleinian_group(
  ta,
  tb,
  root = 1L,
  epsilon = 0.002,
  max_depth = 3000L,
  max_points = 3e+06
)
```

## Arguments

- ta, tb:

  Complex traces of the generators \\a\\ and \\b\\.

- root:

  Integer 1 or 2: which root of the quadratic equation for the trace of
  \\ab\\ is used.

- epsilon:

  Distance below which a piece of the limit set is drawn as a segment.

- max_depth:

  Integer. Largest length of the words of the search; near a parabolic
  fixed point the words needed grow as the inverse of `epsilon`, and the
  default leaves no piece stopped by it for the groups of the examples
  at `epsilon = 0.002`.

- max_points:

  Largest number of points of the limit set.

## Value

An object of class `kleinian_group`: a list with `a` and `b` (complex
\\2 \times 2\\ matrices of determinant 1), `traces` (the traces of
\\a\\, \\b\\, \\ab\\ and \\abAB\\), `limit_set` (a data frame with the
points `x`, `y`, the `piece` they belong to, the `depth` of the word,
its `first` letter, 1 to 4 for \\a\\, \\b\\, \\A\\, \\B\\, and `capped`,
true for the pieces of words that reached `max_depth` before their
points came within `epsilon`) and `meta`.

## Details

A Moebius map \\z \mapsto (\alpha z + \beta)/(\gamma z + \delta)\\ is
represented by the matrix of determinant 1 with these entries, and a
word in \\a\\, \\b\\ and their inverses \\A\\, \\B\\ by the product of
the matrices. For traces \\t_a\\, \\t_b\\ the recipe takes \\t\_{ab}\\
as a root of \\x^2 - t_a t_b x + t_a^2 + t_b^2 = 0\\, which by the trace
identities of \\SL(2, \mathbb{C})\\ is the condition \\\mathrm{tr}\\
abAB = -2\\, sets \\z_0 = (t\_{ab} - 2) t_b / (t_b t\_{ab} - 2 t_a + 2i
t\_{ab})\\ and \$\$a = \begin{pmatrix} t_a/2 & \frac{t_a t\_{ab} -
2t_b + 4i}{(2t\_{ab} + 4) z_0} \\ \frac{(t_a t\_{ab} - 2t_b - 4i)
z_0}{2t\_{ab} - 4} & t_a/2 \end{pmatrix}, \qquad b = \begin{pmatrix}
(t_b - 2i)/2 & t_b/2 \\ t_b/2 & (t_b + 2i)/2 \end{pmatrix}.\$\$ The
limit set, the closure of the accumulation points of an orbit, is drawn
by a depth-first search over the reduced words: at a word \\W\\ ending
in the generator \\g\\, the fixed points of \\g\\ and of the two cyclic
permutations of the commutator and of its inverse that end in \\g\\ are
mapped by \\W\\, and the branch stops when consecutive images lie within
`epsilon`, or within `epsilon / 100` in the chordal metric of the
Riemann sphere, which ends the branches of a limit set that passes
through infinity. The search stops with a warning when it has visited
`50 * max_points` words, as it does for a group that is not discrete.
With \\t_a = t_b = 2\\ both generators are parabolic and the limit set
is an Apollonian gasket. The recipe needs \\t\_{ab} \ne \pm 2\\, \\t_b
\ne 0\\ (so that \\z_0 \ne 0\\) and a nonzero denominator of \\z_0\\.
Discreteness of the group is not tested: for traces at which the group
is not discrete the points drawn are not a limit set.

## References

Mumford, D., Series, C. and Wright, D. (2002). *Indra's Pearls: The
Vision of Felix Klein*. Cambridge University Press, Cambridge. ISBN
978-0-521-35253-6.

## See also

[`print.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/print.kleinian_group.md),
[`summary.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/summary.kleinian_group.md),
[`plot.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/plot.kleinian_group.md),
[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md),
[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md)

## Examples

``` r
g <- kleinian_group(2, 2, epsilon = 0.01)
g
#> ℹ Kleinian group with parabolic commutator: tr a = 2+0i, tr b = 2+0i
#>   Limit set 32,070 points in 10,690 pieces, epsilon 0.01
summary(g)
#> ℹ Kleinian group with parabolic commutator
#>   Trace of a: 2+0i (required 2+0i)
#>   Trace of b: 2+0i (required 2+0i)
#>   Trace of ab: 2-2i (required 2-2i)
#>   Trace of abAB: -2+0i (required -2+0i)
#> ✔ Largest difference of traces and determinants from the recipe 0; words of length 5 to 201 in the limit set
plot(g)

```
