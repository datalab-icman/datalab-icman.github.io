# Plot the limit set of a Kleinian group

Plot the limit set of a Kleinian group

## Usage

``` r
# S3 method for class 'kleinian_group'
plot(
  x,
  colour_by = c("generator", "depth"),
  colours = c("#1E4D8C", "#C9A227", "#2E6B4F", "#8C2F1F"),
  lim = NULL,
  background = "#F5F0E6",
  linewidth = 0.25,
  ...
)
```

## Arguments

- x:

  An object of class `kleinian_group`.

- colour_by:

  `"generator"`, the first letter of the word, so that the four images
  of the limit set under \\a\\, \\b\\, \\A\\ and \\B\\ take the four
  colours, or `"depth"`, the word length, read from a ramp through the
  colours.

- colours:

  Four colours for `colour_by = "generator"`, in the order \\a\\, \\b\\,
  \\A\\, \\B\\, or the colours of the ramp for `colour_by = "depth"`,
  from the shortest to the longest words.

- lim:

  Optional numeric vector `c(xmin, xmax, ymin, ymax)` of the window; by
  default the range of the points within their 0.5 and 99.5 percent
  quantiles, widened by 5 percent.

- background:

  Colour of the plot background.

- linewidth:

  Width of the segments.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md),
[`print.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/print.kleinian_group.md),
[`summary.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/summary.kleinian_group.md)

## Examples

``` r
plot(kleinian_group(2, 2, epsilon = 0.005))
```
