# Print a Droste image

Print a Droste image

## Usage

``` r
# S3 method for class 'droste_image'
print(x, ...)
```

## Arguments

- x:

  An object of class `droste_image`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md),
[`plot.droste_image()`](https://robustecologies.github.io/alhamRa/reference/plot.droste_image.md)

## Examples

``` r
print(droste(array(runif(3 * 40 * 40), c(40, 40, 3)), width = 60, height = 60))
#> ℹ Droste image 60 by 60 pixels
#>   Scale of the copy r = 8; twist: counterclockwise, 1 strand
#>   Self-similarity: scaling 6.5154, rotation 35.538°
```
