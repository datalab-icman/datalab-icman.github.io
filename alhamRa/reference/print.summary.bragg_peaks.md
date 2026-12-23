# Print the summary of Bragg peaks

Print the summary of Bragg peaks

## Usage

``` r
# S3 method for class 'summary.bragg_peaks'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.bragg_peaks`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/summary.bragg_peaks.md),
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)

## Examples

``` r
summary(bragg_peaks(cut_project(4, radius = 5), k_max = 9))
#> ℹ Summary of Bragg peaks of the Ammann-Beenker vertex set: 137 peaks in 13 shells
#>   Shell |k| = 7.58448: 8 peaks of intensity 0.50067
#>   Shell |k| = 5.80491: 8 peaks of intensity 0.0536865
#>   Shell |k| = 4.44288: 8 peaks of intensity 0.015631
#>   Shell |k| = 8.78996: 16 peaks of intensity 0.0117424
#>   Shell |k| = 7.02481: 16 peaks of intensity 0.00580659
#>   Shell |k| = 8.20938: 8 peaks of intensity 0.0045644
#>   Shell |k| = 8.55426: 16 peaks of intensity 0.00307201
#>   Shell |k| = 8.88577: 8 peaks of intensity 0.00201895
```
