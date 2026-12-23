# Print a star pattern

Print a star pattern

## Usage

``` r
# S3 method for class 'star_pattern'
print(x, ...)
```

## Arguments

- x:

  An object of class `star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

- ...:

  Unused.

## Value

`x`, invisibly.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`summary.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.star_pattern.md),
[`plot.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.star_pattern.md)

## Examples

``` r
print(hankin(archimedean_tiling("6.6.6", window = 3), angle = 60))
#> ℹ Star pattern: Star pattern on the Hexagonal tiling 6^3
#>   Contact angle: 60 degrees; delta 0; pairing shortest
#>   Tiles: 27; segments 324; total length 162
#>   ✔ Every ray is paired
```
