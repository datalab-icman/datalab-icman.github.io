# Summarise a phyllotaxis

Summarise a phyllotaxis

## Usage

``` r
# S3 method for class 'phyllotaxis'
summary(object, bins = 8L, ...)
```

## Arguments

- object:

  An object of class `phyllotaxis`.

- bins:

  Number of geometric bins of the index \\k\\.

- ...:

  Ignored.

## Value

An object of class `summary.phyllotaxis`: a list with `parastichies` (a
data frame per bin of \\k\\ with the two most frequent index differences
`low` and `high` between a floret and its four nearest neighbours, and
the share of neighbours they account for), `fibonacci` (whether every
pair is a pair of consecutive Fibonacci numbers) and the metadata.

## See also

[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md),
[`print.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/print.phyllotaxis.md),
[`plot.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/plot.phyllotaxis.md)

## Examples

``` r
summary(phyllotaxis(2000))
#> ℹ Phyllotaxis: 2,000 florets, divergence angle 137.5078 degrees
#>   Florets 41 to 65: parastichies 13 and 21 (100 % of the neighbours)
#>   Florets 66 to 106: parastichies 21 and 34 (83 % of the neighbours)
#>   Florets 107 to 173: parastichies 21 and 34 (100 % of the neighbours)
#>   Florets 174 to 283: parastichies 34 and 55 (85 % of the neighbours)
#>   Florets 284 to 461: parastichies 34 and 55 (100 % of the neighbours)
#>   Florets 462 to 752: parastichies 55 and 89 (87 % of the neighbours)
#>   Florets 753 to 1226: parastichies 55 and 89 (100 % of the neighbours)
#>   Florets 1227 to 2000: parastichies 89 and 144 (81 % of the neighbours)
#> ✔ Every pair is a pair of consecutive Fibonacci numbers
```
