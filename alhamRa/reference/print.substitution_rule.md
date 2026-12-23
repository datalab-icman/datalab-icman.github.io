# Print a substitution rule

Print a substitution rule

## Usage

``` r
# S3 method for class 'substitution_rule'
print(x, ...)
```

## Arguments

- x:

  An object of class `substitution_rule`.

- ...:

  Unused.

## Value

`x`, invisibly.

## Details

Prints the prototiles, the inflation factor and the substitution matrix.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
[`summary.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/summary.substitution_rule.md),
[`plot.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/plot.substitution_rule.md)

## Examples

``` r
print(substitution_rules("penrose_p3"))
#> ℹ Substitution rule: Penrose P3
#>   Thin and thick rhombs built from Robinson half-tiles (golden triangle and gnomon).
#>   Prototiles: thin, thick
#>   Inflation factor: 1.6180339887
#>   Substitution matrix (rows: child type, columns: parent type):
#>           thin  thick
#>    thin      1      1
#>   thick      1      2
```
