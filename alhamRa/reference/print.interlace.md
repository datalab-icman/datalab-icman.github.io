# Print an interlace

Print an interlace

## Usage

``` r
# S3 method for class 'interlace'
print(x, ...)
```

## Arguments

- x:

  An object of class `interlace`, from
  [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md).

- ...:

  Unused.

## Value

`x`, invisibly.

## See also

[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`summary.interlace()`](https://robustecologies.github.io/alhamRa/reference/summary.interlace.md),
[`plot.interlace()`](https://robustecologies.github.io/alhamRa/reference/plot.interlace.md)

## Examples

``` r
print(interlace(hankin(archimedean_tiling("6.6.6", window = 3), angle = 60)))
#> ℹ Interlace: Interlace of the star pattern on the hexagonal tiling 6^3
#>   Band width 0.08333333, gap 0.02777778
#>   Strands: 40 (0 closed); crossings 61
#>   ✔ Over and under alternate along every strand
```
