# Escherization: the isohedral tile closest to a motif

Finds, among the isohedral types, the tile that tiles the plane and is
closest to a given closed outline, following the Escherization method of
Kaplan and Salesin (2000).

## Usage

``` r
escherize(
  target,
  types = NULL,
  n = 21,
  smooth = 2,
  mirror = TRUE,
  offsets = 12,
  keep = 10,
  maxit = 600,
  verbose = FALSE
)
```

## Arguments

- target:

  An object from
  [`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md),
  or an outline accepted by `escher_motif(outline = )`.

- types:

  Integer vector of isohedral types to search, or `NULL` for all 81.

- n:

  Integer. Samples per tiling edge (odd; rounded up).

- smooth:

  Numeric, non-negative. Weight \\\lambda\\ of the penalty on second
  differences of the edge paths; 0 gives the plain least-squares fit,
  which can leave spikes where the copies of an edge disagree.

- mirror:

  Logical. Whether to try the mirror image of the target as well.

- offsets:

  Integer. Number of starting positions of the first tiling vertex along
  the target in the screening stage.

- keep:

  Integer. Number of best screened configurations refined by numerical
  optimisation.

- maxit:

  Integer. Iterations of each Nelder-Mead run.

- verbose:

  Logical. Whether to report progress.

## Value

An object of class `escherization`, a list with `type`, `params`,
`edges` (the fitted canonical paths), `prototile` (an
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md)
object in the tile's own frame), `similarity` (the complex pair \\(a,
b)\\ of the map \\z \mapsto a z + b\\ from the tile frame to the
normalised target frame, followed by complex conjugation when `mirror`
is `TRUE`), `mirror`, `offset`, `error` (the residual sum of squares
divided by the scatter of the samples), `fitted` and `samples` (the
fitted outline and the target samples in the normalised frame),
`normalise` (centre and scale of the target), `ranking` (a data frame
with columns `type`, `mirror` and `objective`, the refined objective of
the best configuration of each type and mirror: the error plus the
smoothing penalty and 0.05 times the number of crossings), `crossings`,
`n` and `motif`.

## Details

The target is translated to its centroid and scaled to unit area. For an
isohedral type with tiling vertices \\v_k(p)\\, affine in the parameters
\\p\\, and a similarity \\z \mapsto az + b\\, the target is sampled
along its arc length from a starting offset, each tiling edge receiving
a share of the perimeter proportional to its chord and \\n\\ interior
samples \\T\_{k,i}\\. Edge \\k\\ takes the canonical path \\w\\ of its
edge shape \\s\\ to \\a v_k + b + d_k \sigma_k(w)\\, with \\d_k\\ the
chord and \\\sigma_k\\ an isometry of the plane, so the squared distance
to the samples is \$\$\sum\_{k: s(k) = s} \|d_k\|^2 \sum_i \|w\_{j(i)} -
\sigma_k^{-1}((T\_{k,i} - a v_k - b)/d_k)\|^2,\$\$ which the weighted
mean of the pulled-back samples minimises; the symmetry of the edge
shape is then imposed by orthogonal projection onto the symmetric paths,
which is exact because each term is isotropic. With `smooth` \\\lambda
\> 0\\ the weighted mean \\\hat w\\ is replaced by \\(I + \lambda D^\top
D)^{-1} \hat w\\, where \\D\\ takes second differences of the path with
its ends fixed at 0 and 1; this operator commutes with the reversal of
the path and fixes straight paths, so it commutes with the symmetry
projections, and the objective adds \\\lambda \sum_s c_s \\D w_s\\^2\\,
\\c_s = \sum\_{k: s(k) = s} \|d_k\|^2\\, to the residual. The remaining
variables \\(p, a, b)\\ and the offset are found by a screening over
types, mirror images and offsets at Tactile's default parameters with
\\a, b\\ from a Procrustes fit of the vertices, followed by Nelder-Mead
refinement of the best `keep` configurations, with a penalty on
self-crossing outlines. Kaplan and Salesin (2000) compared shapes with
the turning-function metric of Arkin et al. and searched by simulated
annealing; the squared distance between corresponding samples used here
differs from theirs and gives the closed-form edge update above.

The error is scale free: 0 means that the target is itself a tile of the
type found, as for the Nasrid pajarita and hueso returned by
[`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md).

## References

Kaplan, C. S. and Salesin, D. H. (2000). Escherization. *Proceedings of
the 27th Annual Conference on Computer Graphics and Interactive
Techniques (SIGGRAPH 2000)*, 499-510.
[doi:10.1145/344779.345022](https://doi.org/10.1145/344779.345022)

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

## See also

[`print.escherization()`](https://robustecologies.github.io/alhamRa/reference/print.escherization.md),
[`summary.escherization()`](https://robustecologies.github.io/alhamRa/reference/summary.escherization.md),
[`plot.escherization()`](https://robustecologies.github.io/alhamRa/reference/plot.escherization.md),
[`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)

## Examples

``` r
# \donttest{
fit <- escherize(escher_motif("pajarita"), types = c(1, 21, 28, 39))
fit
#> ℹ Escherization of pajarita: isohedral type IH21
#>   Error (residual over scatter): 0.0006677; samples per edge: 21
#>   Edge shapes: S J J; aspects: 6
summary(fit)
#> ℹ Summary of the Escherization of pajarita
#>   Best type IH21 with error 0.0006677
#> ✔ Self-crossings of the fitted outline: 0
#> ✔ Area identity of the tile: relative error 1.93e-13
#>   Ranking of refined types:
#>     IH21: 0.00114
#>     IH21 (mirror): 0.002505
#>     IH1 (mirror): 0.005136
#>     IH1: 0.005186
#>     IH28: 0.01484
#>     IH28 (mirror): 0.01614
#>     IH39: 0.1473
#>     IH39 (mirror): 0.1474
plot(fit)

# }
```
