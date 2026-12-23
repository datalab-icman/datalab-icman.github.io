# Summarise the two-colourings of a plane group

Summarise the two-colourings of a plane group

## Usage

``` r
# S3 method for class 'two_colourings'
summary(object, ...)
```

## Arguments

- object:

  An object of class `two_colourings`, from
  [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md).

- ...:

  Unused.

## Value

An object of class `summary.two_colourings`: a list with `group`,
`count` (the number of subgroups of index 2), `dimension` and `types` (a
data frame with columns `subgroup`, `translations` and `n`, the number
of subgroups of each type).

## Details

Subgroups of one type may be inequivalent embeddings, for example the
three subgroups of type `pm` in `pm`, one that halves the translations
along the mirrors and two that halve those across them; all three keep
half of the translations, so the column `translations` separates the
subgroups that keep every translation from those that keep half, but not
these three from one another.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md),
[`print.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/print.two_colourings.md),
[`plot.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/plot.two_colourings.md)

## Examples

``` r
summary(two_colourings("p4m"))
#> ℹ Summary of the two-colourings of p4m
#>   Subgroups of index 2: 7 = 2^3 - 1
#>   cmm    translations all      1
#>   p4     translations all      1
#>   pmm    translations all      1
#>   p4g    translations index 2  2
#>   p4m    translations index 2  2
```
