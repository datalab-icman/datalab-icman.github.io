# Print the summary of a Schottky group

Print the summary of a Schottky group

## Usage

``` r
# S3 method for class 'summary.schottky_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.schottky_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/summary.schottky_group.md),
[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md)

## Examples

``` r
print(summary(schottky_group(1, 0.6, depth = 4)))
#> ℹ Schottky group of four circles
#>   Largest distance of a paired image from its circle 3.33e-16
#> ✔ Smallest margin of a disk inside its parent 0.00219
#>   Length 1: 4 disks, largest radius 0.6
#>   Length 2: 12 disks, largest radius 0.1317
#>   Length 3: 36 disks, largest radius 0.03948
#>   Length 4: 108 disks, largest radius 0.01213
```
