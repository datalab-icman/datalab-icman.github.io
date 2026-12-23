# Summarise Bragg peaks

Groups the peaks into shells of equal modulus and intensity and reports
the rotational order of each shell.

## Usage

``` r
# S3 method for class 'bragg_peaks'
summary(object, ...)
```

## Arguments

- object:

  An object of class `bragg_peaks`.

- ...:

  Ignored.

## Value

An object of class `summary.bragg_peaks`: a list with the source, the
number of peaks and a data frame `shells` with the modulus, the
intensity and the number of peaks of each shell.

## Details

A shell is a set of peaks whose modulus and intensity agree to six
significant digits; for a Penrose vertex set the strongest shells hold
10 peaks, for an Ammann-Beenker set 8, as the rotational symmetry of the
diffraction requires.

## See also

[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`print.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/print.bragg_peaks.md),
[`plot.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/plot.bragg_peaks.md)

## Examples

``` r
summary(bragg_peaks(cut_project(5, radius = 5), k_max = 9))
#> ℹ Summary of Bragg peaks of the Penrose vertex set: 221 peaks in 15 shells
#>   Shell |k| = 7.73506: 10 peaks of intensity 0.21428
#>   Shell |k| = 6.57984: 10 peaks of intensity 0.145792
#>   Shell |k| = 6.27618: 20 peaks of intensity 0.010156
#>   Shell |k| = 8.73889: 20 peaks of intensity 0.00865221
#>   Shell |k| = 5.40093: 20 peaks of intensity 0.00502378
#>   Shell |k| = 8.13313: 10 peaks of intensity 0.00421488
#>   Shell |k| = 4.06656: 10 peaks of intensity 0.00410474
#>   Shell |k| = 4.78053: 10 peaks of intensity 0.00362303
```
