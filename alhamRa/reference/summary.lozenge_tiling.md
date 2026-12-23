# Summarise a lozenge tiling

Summarise a lozenge tiling

## Usage

``` r
# S3 method for class 'lozenge_tiling'
summary(object, ...)
```

## Arguments

- object:

  An object of class `lozenge_tiling`.

- ...:

  Ignored.

## Value

An object of class `summary.lozenge_tiling` with the box, the weight,
the volume and its expectation under the uniform measure (\\abc/2\\),
the counts of the three lozenge orientations (always \\ab\\, \\bc\\,
\\ca\\), the coupling time and the logarithm of the number of tilings.

## Details

Under the uniform measure the complement \\\pi\_{ij} \mapsto c -
\pi\_{a+1-i, b+1-j}\\ is a bijection that sends volume \\V\\ to \\abc -
V\\, so the expected volume is \\abc/2\\.

## See also

[`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md),
[`plot.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.lozenge_tiling.md),
[`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md)

## Examples

``` r
set.seed(2)
summary(lozenge_tiling(6, 6, 6))
#> ℹ Lozenge tiling of the hexagon 6, 6, 6
#>   Weight per cube q = 1
#>   Volume: 94 (uniform mean 108)
#>   Lozenges: top 36, left 36, right 36
#>   Coupling time: 9,216 single-site moves
#>   Number of tilings: exp(28.0221)
```
