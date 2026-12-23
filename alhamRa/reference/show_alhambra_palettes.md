# Swatch chart of the Alhambra palettes

Draws every palette, or a chosen subset, as a row of colour swatches.

## Usage

``` r
show_alhambra_palettes(names = NULL, labels = TRUE)
```

## Arguments

- names:

  Character vector or `NULL`. Palettes to draw; `NULL` draws all 30.

- labels:

  Logical. Whether to print the hex code inside each swatch.

## Value

A `ggplot` object.

## Details

Rows follow the order of
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md);
swatch text is drawn in black or white according to the luma \\Y' =
0.2126 R' + 0.7152 G' + 0.0722 B'\\ of the fill, with the ITU-R BT.709
weights applied to the gamma-encoded sRGB components \\R', G', B'\\ in
\\\[0, 1\]\\ (black ink when \\Y' \> 0.5\\).

## References

Cardell-Fernández, C. and Navarrete-Aguilera, C. (2006). Pigment and
plasterwork analyses of Nasrid polychromed lacework stucco in the
Alhambra (Granada, Spain). *Studies in Conservation*, 51(3), 161-176.
[doi:10.1179/sic.2006.51.3.161](https://doi.org/10.1179/sic.2006.51.3.161)

## See also

[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md),
[`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)

## Examples

``` r
show_alhambra_palettes(c("nazari", "zellige", "alicatado"))

```
