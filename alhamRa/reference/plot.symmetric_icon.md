# Plot a symmetric icon

Draws the density of the orbit with a logarithmic colour scale.

## Usage

``` r
# S3 method for class 'symmetric_icon'
plot(x, colours = .chaos_colours(), background = "#F5F0E6", ...)
```

## Arguments

- x:

  An object of class `symmetric_icon`.

- colours:

  Colours of the ramp from the least to the most visited cells.

- background:

  Colour of the cells never visited.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

A cell visited \\h\\ times takes the colour at position \\\log(1 +
h)/\log(1 + h\_{\max})\\ of the ramp.

## See also

[`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md),
[`print.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_icon.md),
[`summary.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_icon.md),
[`plot.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_quilt.md)

## Examples

``` r
plot(symmetric_icon(-2.08, 1, -0.1, 0.167, n = 7, n_iter = 2e5, res = 300))
```
