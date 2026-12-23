# Plot a phyllotaxis

Plot a phyllotaxis

## Usage

``` r
# S3 method for class 'phyllotaxis'
plot(
  x,
  type = c("disks", "parastichies"),
  family = NULL,
  palette = "nazari",
  colours = NULL,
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

  An object of class `phyllotaxis`.

- type:

  `"disks"` draws every floret as a disk coloured by its index modulo a
  parastichy number, which paints the spirals of that family;
  `"parastichies"` joins every floret to its neighbours of the two
  parastichy numbers at the rim.

- family:

  Parastichy number of the colouring of `"disks"`; `NULL` takes the
  larger number at the rim.

- palette:

  Name of an
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

- colours:

  Optional colours in place of `palette`.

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

[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md),
[`print.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/print.phyllotaxis.md),
[`summary.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/summary.phyllotaxis.md)

## Examples

``` r
ph <- phyllotaxis(1000)
plot(ph)

plot(ph, type = "parastichies", mode = "math")
```
