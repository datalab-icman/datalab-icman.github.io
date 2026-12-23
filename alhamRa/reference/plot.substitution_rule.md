# Plot a substitution rule

Draws each prototile next to its decomposition into children.

## Usage

``` r
# S3 method for class 'substitution_rule'
plot(x, palette = "nazari", ...)
```

## Arguments

- x:

  An object of class `substitution_rule`.

- palette:

  Character. Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- ...:

  Unused.

## Value

A `ggplot` object, invisibly.

## Details

Each row shows one prototile on the left and its children on the right,
coloured by child type, with the parent outline drawn over the children.
For a rule built with `dissection = FALSE` some children cross the
outline and part of the parent stays uncovered, to be filled by children
of its neighbours.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
[`print.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/print.substitution_rule.md),
[`summary.substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/summary.substitution_rule.md),
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)

## Examples

``` r
plot(substitution_rules("penrose_p2"))
```
