# Plot a diffraction pattern

Draws the logarithm of the intensity over the grid of wave vectors, or
the intensity against the wave number for a chain.

## Usage

``` r
# S3 method for class 'diffraction'
plot(
  x,
  floor = 1e-05,
  colours = c("#0B1026", "#1F3B73", "#2E6E9E", "#D9A441", "#F7F1E1"),
  background = "#F5F0E6",
  ...
)
```

## Arguments

- x:

  An object of class `diffraction`.

- floor:

  Numeric. Intensities below this value are drawn at it, on the
  logarithmic scale.

- colours:

  Colours of the gradient from low to high intensity.

- background:

  Background colour of the figure around the panel.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The two-dimensional pattern is drawn as \\\log\_{10} \max(I,
I\_{floor})\\, so that the weak peaks of a quasicrystal remain visible
beside the strong ones; the chain is drawn on a logarithmic intensity
axis.

## See also

[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md),
[`print.diffraction()`](https://robustecologies.github.io/alhamRa/reference/print.diffraction.md),
[`summary.diffraction()`](https://robustecologies.github.io/alhamRa/reference/summary.diffraction.md),
[`plot.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/plot.bragg_peaks.md)

## Examples

``` r
plot(diffraction(cut_project(5, radius = 6), k_max = 9, resolution = 81))

```
