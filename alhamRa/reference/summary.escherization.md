# Summarise an Escherization

Summarise an Escherization

## Usage

``` r
# S3 method for class 'escherization'
summary(object, ...)

# S3 method for class 'summary.escherization'
print(x, ...)
```

## Arguments

- object:

  An object of class `escherization`.

- ...:

  Ignored.

- x:

  An object of class `summary.escherization`.

## Value

An object of class `summary.escherization` with `type`, `error`,
`crossings`, `area_identity` (from
[`summary.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/summary.isohedral_prototile.md))
and `ranking`.

## See also

[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`print.escherization()`](https://robustecologies.github.io/alhamRa/reference/print.escherization.md),
[`plot.escherization()`](https://robustecologies.github.io/alhamRa/reference/plot.escherization.md)

## Examples

``` r
# \donttest{
summary(escherize(escher_motif("pajarita"), types = c(1, 21, 39)))
#> ℹ Summary of the Escherization of pajarita
#>   Best type IH21 with error 0.0006677
#> ✔ Self-crossings of the fitted outline: 0
#> ✔ Area identity of the tile: relative error 1.93e-13
#>   Ranking of refined types:
#>     IH21: 0.00114
#>     IH21 (mirror): 0.002505
#>     IH1 (mirror): 0.005136
#>     IH1: 0.005186
#>     IH39: 0.1473
#>     IH39 (mirror): 0.1474
# }
```
