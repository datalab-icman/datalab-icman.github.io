# Print a hyperbolic star pattern

Print a hyperbolic star pattern

## Usage

``` r
# S3 method for class 'hyperbolic_star_pattern'
print(x, ...)
```

## Arguments

- x:

  An object of class `hyperbolic_star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
  applied to a
  [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md).

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`summary.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.hyperbolic_star_pattern.md),
[`plot.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_star_pattern.md),
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)

## Examples

``` r
print(hankin(hyperbolic_tiling(6, 4, min_size = 0.05), angle = 60))
#> ℹ Hyperbolic star pattern: Hankin's method on {6,4} in the Poincare disk
#>   Contact angle: 60 degrees; angle of the star at each meeting point 226.712 degrees
#>   Tiles: 43; segments 516; hyperbolic length of each segment 0.520768
```
