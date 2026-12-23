# Print a Schottky group

Print a Schottky group

## Usage

``` r
# S3 method for class 'schottky_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `schottky_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md),
[`summary.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/summary.schottky_group.md),
[`plot.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/plot.schottky_group.md)

## Examples

``` r
print(schottky_group(1, 0.6, depth = 4))
#> ℹ Schottky group of four circles: centre 1, radius 0.6
#>   Disks 160 for the words of length 1 to 4; smallest radius 0.000732
```
