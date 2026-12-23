# Summarise a substitution rule

Computes the Perron-Frobenius data of the substitution matrix and checks
it against the inflation factor and the prototile areas.

## Usage

``` r
# S3 method for class 'substitution_rule'
summary(object, ...)
```

## Arguments

- object:

  An object of class `substitution_rule`.

- ...:

  Unused.

## Value

An object of class `summary.substitution_rule`: a list with `name`,
`eigenvalue` (the Perron-Frobenius eigenvalue of the substitution
matrix), `area_inflation` (\\\lambda^2\\), `frequencies` (normalised
right eigenvector, the asymptotic tile frequencies), `areas` (prototile
areas), `area_check` (maximum relative error between each prototile area
and the summed areas of its children), `dissection` (the flag of the
rule) and `primitive` (whether some power of the matrix is strictly
positive).

## Details

Area conservation requires \\\|P_i\| = \lambda^{-2} \sum_j M\_{ji}
\|P_j\|\\, that is, the vector of areas is a left eigenvector of \\M\\
with eigenvalue \\\lambda^2\\; for a primitive matrix that eigenvalue is
the Perron-Frobenius one. Primitivity is tested on \\M^{(m-1)^2 + 1}\\
for \\m\\ prototiles, which by Wielandt's theorem is strictly positive
exactly when some power of \\M\\ is; a rule whose types alternate, such
as A to B and B to A, is irreducible but not primitive. For a rule built
with `dissection = FALSE` the areas of the children differ from those of
their parents, so `area_check` is not zero; the print method then
reports the differences without flagging them, and only the eigenvalue
is compared with \\\lambda^2\\.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
[`print.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/print.substitution_rule.md),
[`plot.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/plot.substitution_rule.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)

## Examples

``` r
summary(substitution_rules("penrose_p3"))
#> ℹ Summary of substitution rule: Penrose P3
#>   Perron-Frobenius eigenvalue: 2.6180339887
#>   Area inflation lambda^2:     2.6180339887
#>   Asymptotic frequencies: thin 0.38196601, thick 0.61803399
#>   Area conservation, maximum relative error: 1.89e-16
#>   ✔ Eigenvalue equals the area inflation
#>   Primitive: TRUE
```
