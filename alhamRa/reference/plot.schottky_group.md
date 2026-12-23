# Plot a Schottky group

Draws the nested disks of the reduced words, coloured by the first
letter of the word, with the disks of even length lightened towards the
background.

## Usage

``` r
# S3 method for class 'schottky_group'
plot(
  x,
  colours = c("#1E4D8C", "#C9A227", "#2E6B4F", "#8C2F1F"),
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.4,
  ...
)
```

## Arguments

- x:

  An object of class `schottky_group`.

- colours:

  Four colours, for the words beginning with \\a\\, \\b\\, \\A\\ and
  \\B\\.

- ink:

  Colour of the outlines.

- background:

  Colour of the plot background.

- linewidth:

  Width of the outlines of the four base circles.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md),
[`print.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/print.schottky_group.md),
[`summary.schottky_group()`](https://robustecologies.github.io/alhamRa/reference/summary.schottky_group.md)

## Examples

``` r
plot(schottky_group(1, 0.65, depth = 6))
```
