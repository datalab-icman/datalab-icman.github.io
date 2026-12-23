# Summarise a Celtic knot

Summarise a Celtic knot

## Usage

``` r
# S3 method for class 'celtic_knot'
summary(object, ...)
```

## Arguments

- object:

  An object of class `celtic_knot`.

- ...:

  Ignored.

## Value

An object of class `summary.celtic_knot`: a list with `cols`, `rows`,
`n_crossings`, `n_breaks`, `n_strands` (traced), `n_strands_formula`
(from the bicycle space), `formula_route` and `strand_crossings` (the
number of crossings passed by each strand, counted with multiplicity).

## See also

[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md),
[`print.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/print.celtic_knot.md),
[`plot.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/plot.celtic_knot.md)

## Examples

``` r
summary(celtic_knot(5, 3, p_break = 0.25, seed = 1))
#> ℹ Celtic knot on 5 x 3 cells
#>   Crossings 28, breaks 10
#>   Strands traced 2; crossings passed per strand 28, 28
#> ✔ Bicycle-space count 2 on the primal graph, equal to the traced count
```
