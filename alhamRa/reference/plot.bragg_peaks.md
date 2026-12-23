# Plot Bragg peaks

Draws each peak as a disc of area proportional to its intensity on a
dark ground, the usual picture of a diffraction pattern, or as stems for
a chain.

## Usage

``` r
# S3 method for class 'bragg_peaks'
plot(x, colour = "#F2D27A", background = "#0B1026", max_size = 6, ...)
```

## Arguments

- x:

  An object of class `bragg_peaks`.

- colour:

  Colour of the peaks.

- background:

  Background colour.

- max_size:

  Numeric. Point size of the strongest peak besides \\k = 0\\.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The peak at \\k = 0\\, of intensity 1, is drawn at the size of the
strongest other peak so that it does not hide the pattern.

## See also

[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`print.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/print.bragg_peaks.md),
[`summary.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/summary.bragg_peaks.md),
[`plot.diffraction()`](https://robustecologies.github.io/alhamRa/reference/plot.diffraction.md)

## Examples

``` r
plot(bragg_peaks(cut_project(5, radius = 5), k_max = 12, min_intensity = 1e-4))

```
