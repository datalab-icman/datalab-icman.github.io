# Print the summary of a hyperbolic star pattern

Print the summary of a hyperbolic star pattern

## Usage

``` r
# S3 method for class 'summary.hyperbolic_star_pattern'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.hyperbolic_star_pattern`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.hyperbolic_star_pattern.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_star_pattern.md)

## Examples

``` r
print(summary(hankin(hyperbolic_tiling(6, 4, min_size = 0.05), angle = 60)))
#> ℹ Hyperbolic star pattern on {6,4} at 60 degrees, 43 tiles
#>   Contact angle (degrees)                        closed form 60           measured 60          
#>   Angle between edge and centre line (degrees)   closed form 90           measured 90          
#>   Angle of the star at a meeting point (degrees) closed form 226.7124     measured 226.7124    
#>   Segment length                                 closed form 0.5207681    measured 0.5207681   
#>   Inradius                                       closed form 0.8813736    measured 0.8813736   
#>   Distance from centre to meeting point          closed form 0.5207681    measured 0.5207681   
#> ✔ Largest difference 5.68e-14
```
