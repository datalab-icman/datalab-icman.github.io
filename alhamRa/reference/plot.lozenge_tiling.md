# Plot a lozenge tiling

Draws the lozenges in three shades, so that the tiling reads as a stack
of cubes lit from one side.

## Usage

``` r
# S3 method for class 'lozenge_tiling'
plot(
  x,
  colours = c("#F2ECDD", "#9C9483", "#3A3832"),
  ink = "#1A1A1A",
  background = "#F5F0E6",
  linewidth = 0.25,
  ...
)
```

## Arguments

- x:

  An object of class `lozenge_tiling`.

- colours:

  Character vector of three colours for the top, left and right
  lozenges.

- ink:

  Outline colour, or `NA` for none.

- background:

  Background colour.

- linewidth:

  Outline width.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## Details

The three orientations of lozenge are the three directions of face of
the unit cubes; with a light top, a mid-tone left and a dark right face,
the eye reads the projection as a stepped surface.

## See also

[`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md),
[`summary.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.lozenge_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)

## Examples

``` r
set.seed(3)
plot(lozenge_tiling(10, 10, 10))

```
