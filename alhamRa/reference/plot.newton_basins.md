# Plot Newton basins

Colours each grid point by the root reached and darkens it with the
number of steps.

## Usage

``` r
# S3 method for class 'newton_basins'
plot(
  x,
  palette = "nazari",
  colours = NULL,
  unconverged = "#1A1A1A",
  shade = 0.6,
  show_roots = TRUE,
  background = "#F5F0E6",
  ...
)
```

## Arguments

- x:

  An object of class `newton_basins`.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
  for the basins.

- colours:

  Optional colours, one per root. By default the colours of `palette`,
  skipping those within the distance 25 in the CIE Lab space of
  `unconverged` or `background`.

- unconverged:

  Colour of the points without convergence.

- shade:

  Strength of the darkening by the number of steps, from 0 to 1.

- show_roots:

  Logical. Mark the roots.

- background:

  Colour of the plot background.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

A point reached in \\s\\ steps is drawn with its basin colour scaled
toward black by the factor \\1 - \sigma (s / s\_{\max})^{1/2}\\, with
\\\sigma\\ = `shade` and \\s\_{\max}\\ the largest number of steps of a
converged point.

## See also

[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md),
[`print.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/print.newton_basins.md),
[`summary.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/summary.newton_basins.md)

## Examples

``` r
plot(newton_basins(n = 5, res = 200), palette = "alicatado")
```
