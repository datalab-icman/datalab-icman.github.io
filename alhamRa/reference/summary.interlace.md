# Summarise an interlace

Summarise an interlace

## Usage

``` r
# S3 method for class 'interlace'
summary(object, ...)
```

## Arguments

- object:

  An object of class `interlace`, from
  [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md).

- ...:

  Unused.

## Value

An object of class `summary.interlace`: a list with `n_strands`,
`n_closed`, `n_crossings`, `lengths` (summary of the strand lengths),
`angles` (a table of the crossing angles rounded to 0.1 degree),
`alternating` (logical: whether no strand passes over or under twice in
a row), `unclear` (the number of crossings not drawn as a band over a
gap) and `meta`.

## Details

The alternation is checked again from the stored crossings: along every
strand the crossings sorted by position must alternate between over and
under, the last and the first included on a closed strand, which
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
guarantees when its constraint graph is bipartite.

## References

Bonner, J. (2017). *Islamic Geometric Patterns: Their Historical
Development and Traditional Methods of Construction*. Springer, New
York.
[doi:10.1007/978-1-4419-0217-7](https://doi.org/10.1007/978-1-4419-0217-7)

## See also

[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`print.interlace()`](https://robustecologies.github.io/alhamRa/reference/print.interlace.md),
[`plot.interlace()`](https://robustecologies.github.io/alhamRa/reference/plot.interlace.md)

## Examples

``` r
summary(interlace(hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)))
#> ℹ Summary of interlace: Interlace of the star pattern on the truncated square tiling 4.8^2
#>   Strands 54 (0 closed), crossings 71
#>   Strand length: median 1.3066, range 0.7654 to 16.89
#>   Crossing angles (degrees): 45 x 71
#>   ✔ Alternating
```
