# Print the two-colourings of a plane group

Print the two-colourings of a plane group

## Usage

``` r
# S3 method for class 'two_colourings'
print(x, ...)
```

## Arguments

- x:

  An object of class `two_colourings`, from
  [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md).

- ...:

  Unused.

## Value

`x`, invisibly.

## See also

[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md),
[`summary.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/summary.two_colourings.md),
[`plot.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/plot.two_colourings.md)

## Examples

``` r
print(two_colourings("pmm"))
#> ℹ Two-colourings of pmm (*2222)
#>   Subgroups of index 2: 15; dim Hom(G, Z2) = 4
#>    1  pmm    *2222    translations index 2
#>    2  pmm    *2222    translations index 2
#>    3  cmm    2*22     translations index 2
#>    4  pm     **       translations all
#>    5  pmm    *2222    translations index 2
#>    6  pmg    22*      translations index 2
#>    7  cmm    2*22     translations index 2
#>    8  pm     **       translations all
#>    9  pmg    22*      translations index 2
#>   10  pmm    *2222    translations index 2
#>   11  cmm    2*22     translations index 2
#>   12  p2     2222     translations all
#>   13  pmg    22*      translations index 2
#>   14  pmg    22*      translations index 2
#>   15  cmm    2*22     translations index 2
```
