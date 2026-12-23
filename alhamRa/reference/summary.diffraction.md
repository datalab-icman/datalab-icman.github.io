# Summarise a diffraction pattern

Locates the local maxima of the intensity.

## Usage

``` r
# S3 method for class 'diffraction'
summary(object, threshold = 0.01, ...)
```

## Arguments

- object:

  An object of class `diffraction`.

- threshold:

  Numeric. Local maxima of lower intensity are dropped.

- ...:

  Ignored.

## Value

An object of class `summary.diffraction`: a list with the source, the
number of points and a data frame `maxima` with `kx`, `ky`, `k` and
`intensity`.

## Details

A grid point is a local maximum when its intensity is at least that of
its neighbours in the grid (two in one dimension, eight in two) and
above `threshold`; the grid spacing limits the precision of the
positions.

## See also

[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md),
[`print.diffraction()`](https://robustecologies.github.io/alhamRa/reference/print.diffraction.md),
[`plot.diffraction()`](https://robustecologies.github.io/alhamRa/reference/plot.diffraction.md),
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)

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
