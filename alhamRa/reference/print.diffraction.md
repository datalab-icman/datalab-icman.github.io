# Print a diffraction pattern

Print a diffraction pattern

## Usage

``` r
# S3 method for class 'diffraction'
print(x, ...)
```

## Arguments

- x:

  An object of class `diffraction`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md),
[`summary.diffraction()`](https://robustecologies.github.io/alhamRa/reference/summary.diffraction.md),
[`plot.diffraction()`](https://robustecologies.github.io/alhamRa/reference/plot.diffraction.md)

## Examples

``` r
diffraction(fibonacci_chain(100), k_max = 8, resolution = 400)
#> ℹ Diffraction of a Fibonacci chain: 118 points, 400 wave numbers in [0, 8]
#>   Taper: Gaussian
#>   Strongest intensity outside the central peak (|k| > 0.18): 0.49227 at |k| = 7.3584
```
