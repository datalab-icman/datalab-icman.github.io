# Print the summary of a diffraction pattern

Print the summary of a diffraction pattern

## Usage

``` r
# S3 method for class 'summary.diffraction'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.diffraction`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.diffraction()`](https://robustecologies.github.io/alhamRa/reference/summary.diffraction.md),
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)

## Examples

``` r
summary(diffraction(fibonacci_chain(100), k_max = 8, resolution = 400))
#> ℹ Summary of the diffraction of a Fibonacci chain: 6 local maxima above 0.01
#>   |k| = 7.3584: intensity 0.4923
#>   |k| = 4.5514: intensity 0.1122
#>   |k| = 2.8070: intensity 0.0193
#>   |k| = 5.6140: intensity 0.01428
#>   |k| = 6.2757: intensity 0.0126
```
