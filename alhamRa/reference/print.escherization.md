# Print an Escherization

Print an Escherization

## Usage

``` r
# S3 method for class 'escherization'
print(x, ...)
```

## Arguments

- x:

  An object of class `escherization`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`summary.escherization()`](https://robustecologies.github.io/alhamRa/reference/summary.escherization.md),
[`plot.escherization()`](https://robustecologies.github.io/alhamRa/reference/plot.escherization.md)

## Examples

``` r
# \donttest{
print(escherize(escher_motif("hueso"), types = c(1, 41, 52, 71)))
#> ℹ Escherization of hueso: isohedral type IH1 (mirror image)
#>   Error (residual over scatter): 0.003044; samples per edge: 21
#>   Edge shapes: J J J; aspects: 1
# }
```
