# Print Bragg peaks

Print Bragg peaks

## Usage

``` r
# S3 method for class 'bragg_peaks'
print(x, ...)
```

## Arguments

- x:

  An object of class `bragg_peaks`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`summary.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/summary.bragg_peaks.md),
[`plot.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/plot.bragg_peaks.md)

## Examples

``` r
bragg_peaks(fibonacci_chain(50), k_max = 8)
#> ℹ Bragg peaks of the Fibonacci chain: 27 with intensity at least 0.001 and |k| <= 8
#>   Strongest peaks besides k = 0:
#>     |k| = 7.35648, angle 180 degrees, intensity 0.4928
#>     |k| = 7.35648, angle 0 degrees, intensity 0.4928
#>     |k| = 4.54656, angle 180 degrees, intensity 0.11272
#>     |k| = 4.54656, angle 0 degrees, intensity 0.11272
#>     |k| = 2.80993, angle 180 degrees, intensity 0.01932
#>     |k| = 2.80993, angle 0 degrees, intensity 0.01932
```
