# Colour palettes inspired by the Alhambra

Returns the hex colours of one of the 30 palettes inspired by the
decorative techniques, spaces and colour families of the Nasrid palaces,
optionally interpolated to `n` colours.

## Usage

``` r
alhambra_palette(name = "nazari", n = NULL, reverse = FALSE)
```

## Arguments

- name:

  Character. Palette name, one of the `name` column of
  [`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md).
  A leading `"alhambra_"`, as in the koloRo names, is accepted and
  removed.

- n:

  Integer or `NULL`. Number of colours. `NULL` returns the palette as
  stored; a larger `n` interpolates in RGB space and a smaller `n`
  returns the first `n` colours.

- reverse:

  Logical. Whether to reverse the order of the colours.

## Value

A character vector of hex colour codes, of class `character`.

## Details

The 30 palettes fall in four groups: decorative technique and space
(`nazari`, `zellige`, `alicatado`, `yeseria`, `artesonado`,
`patio_leones`, `sala_abencerrajes`, `dos_hermanas`, `embajadores`,
`generalife`, `mudejar`), colour family (`blues`, `greens`, `reds`,
`golds`, `whites`, `darks`), design function (`geometric`, `earth`,
`cool`, `warm`, `sunset`, `spectrum` and three two-colour palettes) and
period (`early_nasrid`, `peak_nasrid`, `late_nasrid`, `restoration`).
They are interpretive palettes chosen by eye to evoke the monument, with
values shared with the koloRo package; they are not colorimetric
measurements of the original pigments, whose identification by materials
analysis is reported in the references below. When `n` exceeds the
stored length, colours are interpolated linearly in RGB space with
[`grDevices::colorRampPalette()`](https://rdrr.io/r/grDevices/colorRamp.html).

## References

Cardell-Fernández, C. and Navarrete-Aguilera, C. (2006). Pigment and
plasterwork analyses of Nasrid polychromed lacework stucco in the
Alhambra (Granada, Spain). *Studies in Conservation*, 51(3), 161-176.
[doi:10.1179/sic.2006.51.3.161](https://doi.org/10.1179/sic.2006.51.3.161)

García Bueno, A. and Medina Flórez, V. J. (2004). The Nasrid plasterwork
at "qubba Dar al-Manjara l-kubra" in Granada: characterisation of
materials and techniques. *Journal of Cultural Heritage*, 5(1), 75-89.
[doi:10.1016/j.culher.2003.02.002](https://doi.org/10.1016/j.culher.2003.02.002)

## See also

[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md),
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md),
[`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md),
[`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
alhambra_palette("nazari")
#> [1] "#1E4D8C" "#C9A227" "#F5F0E6" "#2D5A3D" "#8B3A3A"
alhambra_palette("zellige", n = 12)
#>  [1] "#1E4D8C" "#16546E" "#0E5C50" "#619382" "#CAD5C9" "#B9B5AE" "#555451"
#>  [8] "#36251F" "#7E432D" "#B9613C" "#BF7E54" "#C69C6D"
alhambra_palette("alhambra_blues", reverse = TRUE)
#> [1] "#1A7F8E" "#4A7BA7" "#1E4D8C" "#0F3057"
```
