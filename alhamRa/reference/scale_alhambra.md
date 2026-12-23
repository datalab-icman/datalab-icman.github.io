# Alhambra colour scales for ggplot2

Discrete and continuous fill and colour scales built on
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md).

## Usage

``` r
scale_fill_alhambra(palette = "nazari", discrete = TRUE, reverse = FALSE, ...)

scale_colour_alhambra(
  palette = "nazari",
  discrete = TRUE,
  reverse = FALSE,
  ...
)

scale_color_alhambra(palette = "nazari", discrete = TRUE, reverse = FALSE, ...)
```

## Arguments

- palette:

  Character. Palette name.

- discrete:

  Logical. Discrete scale (`TRUE`) or continuous gradient (`FALSE`).

- reverse:

  Logical. Whether to reverse the palette.

- ...:

  Further arguments passed to
  [`ggplot2::discrete_scale()`](https://ggplot2.tidyverse.org/reference/discrete_scale.html)
  or
  [`ggplot2::scale_fill_gradientn()`](https://ggplot2.tidyverse.org/reference/scale_gradient.html)
  and its colour analogue.

## Value

A ggplot2 `Scale` object.

## Details

A discrete scale with more levels than stored colours interpolates the
palette in RGB space; a continuous scale passes the stored colours to
`scale_*_gradientn()` as equally spaced stops.

## References

Cardell-Fernández, C. and Navarrete-Aguilera, C. (2006). Pigment and
plasterwork analyses of Nasrid polychromed lacework stucco in the
Alhambra (Granada, Spain). *Studies in Conservation*, 51(3), 161-176.
[doi:10.1179/sic.2006.51.3.161](https://doi.org/10.1179/sic.2006.51.3.161)

## See also

[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md),
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
library(ggplot2)
df <- data.frame(x = 1:6, y = 1, g = letters[1:6])
ggplot(df, aes(x, y, fill = g)) + geom_tile() + scale_fill_alhambra("zellige")

```
