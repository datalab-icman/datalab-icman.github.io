# Print an Escherization motif

Print an Escherization motif

## Usage

``` r
# S3 method for class 'escher_motif'
print(x, ...)
```

## Arguments

- x:

  An object of class `escher_motif`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md),
[`plot.escher_motif()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_motif.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)

## Examples

``` r
print(escher_motif("bird"))
#> ℹ Escherization motif: Bird
#>   Outline points: 400; area 0.87703; features: 6
```
