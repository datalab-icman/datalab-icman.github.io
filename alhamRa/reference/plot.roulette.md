# Plot a roulette

Plot a roulette

## Usage

``` r
# S3 method for class 'roulette'
plot(
  x,
  palette = "nazari",
  colours = NULL,
  linewidth = 0.6,
  background = "#F5F0E6",
  mode = c("art", "math"),
  title = NULL,
  subtitle = NULL,
  caption = NULL,
  ...
)
```

## Arguments

- x:

  An object of class `roulette`.

- palette:

  Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
  for the colour ramp along the parameter.

- colours:

  Optional colours in place of `palette`.

- linewidth:

  Width of the curve.

- background:

  Background colour.

- mode:

  `"art"` or `"math"`.

- title, subtitle, caption:

  Optional labels.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md),
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md),
[`print.roulette()`](https://robustecologies.github.io/alhamRa/reference/print.roulette.md),
[`summary.roulette()`](https://robustecologies.github.io/alhamRa/reference/summary.roulette.md)

## Examples

``` r
plot(rose_curve(4, 7))

plot(trochoid(9, 4, 6), mode = "math")
```
