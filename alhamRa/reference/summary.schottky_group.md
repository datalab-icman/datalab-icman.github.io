# Summarise a Schottky group

Summarise a Schottky group

## Usage

``` r
# S3 method for class 'schottky_group'
summary(object, ...)
```

## Arguments

- object:

  An object of class `schottky_group`.

- ...:

  Ignored.

## Value

An object of class `summary.schottky_group`: a list with `pairing_error`
(the largest distance from \\C_a\\ of the image of a point of \\C_A\\
under \\a\\, and likewise for \\b\\), `nesting_margin` (the smallest
value of \\r\_{parent} - r - \|z - z\_{parent}\|\\ over the disks of
length at least 2, positive when every disk lies inside its parent),
`by_level` (a data frame with the number of disks and the largest radius
at each length) and the metadata.

## See also

[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md),
[`print.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/print.schottky_group.md),
[`plot.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/plot.schottky_group.md)

## Examples

``` r
summary(schottky_group(1, 0.6, depth = 5))
#> ℹ Schottky group of four circles
#>   Largest distance of a paired image from its circle 3.33e-16
#> ✔ Smallest margin of a disk inside its parent 0.000244
#>   Length 1: 4 disks, largest radius 0.6
#>   Length 2: 12 disks, largest radius 0.1317
#>   Length 3: 36 disks, largest radius 0.03948
#>   Length 4: 108 disks, largest radius 0.01213
#>   Length 5: 324 disks, largest radius 0.003733
```
