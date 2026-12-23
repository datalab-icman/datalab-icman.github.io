# Plot a symmetric quilt

Draws the periodic density over several lattice cells.

## Usage

``` r
# S3 method for class 'symmetric_quilt'
plot(
  x,
  cells = 2,
  colours = .chaos_colours(),
  background = "#F5F0E6",
  pixels = 800L,
  ...
)
```

## Arguments

- x:

  An object of class `symmetric_quilt`.

- cells:

  Number of lattice cells along each side of the window.

- colours:

  Colours of the ramp from the least to the most visited cells.

- background:

  Colour of the cells never visited.

- pixels:

  Number of pixels along each side of the image.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

Each pixel with centre \\x\\ takes the count of the grid cell that
contains \\A^{-1}x\\ modulo 1, where \\A\\ has the lattice basis as
columns; the colour scale is logarithmic, as in
[`plot.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_icon.md).

## See also

[`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md),
[`print.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/print.symmetric_quilt.md),
[`summary.symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetric_quilt.md),
[`plot.symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetric_icon.md)

## Examples

``` r
plot(symmetric_quilt("square", weights = c(-0.59, 0.2, 0.1), shift = TRUE, n_iter = 2e5, res = 200))
```
