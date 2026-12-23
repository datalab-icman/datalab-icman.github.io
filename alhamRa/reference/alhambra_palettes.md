# Table of the Alhambra palettes

Lists the palettes available to
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
with their group, number of colours and hex values.

## Usage

``` r
alhambra_palettes(group = NULL)
```

## Arguments

- group:

  Character or `NULL`. Restrict the table to one group:
  `"Technique and space"`, `"Colour family"`, `"Design function"` or
  `"Period"`.

## Value

A `data.frame` with columns `name`, `group`, `n` and `colours` (hex
codes joined by spaces), one row per palette.

## Details

The table is the index of the palette data; its row order is the order
used by
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md).
The palettes are interpretive and shared with the koloRo package.

## References

Cardell-Fernández, C. and Navarrete-Aguilera, C. (2006). Pigment and
plasterwork analyses of Nasrid polychromed lacework stucco in the
Alhambra (Granada, Spain). *Studies in Conservation*, 51(3), 161-176.
[doi:10.1179/sic.2006.51.3.161](https://doi.org/10.1179/sic.2006.51.3.161)

## See also

[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md),
[`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)

## Examples

``` r
head(alhambra_palettes())
#>           name               group n
#> 1       nazari Technique and space 5
#> 2      zellige Technique and space 6
#> 3    alicatado Technique and space 6
#> 4      yeseria Technique and space 5
#> 5   artesonado Technique and space 6
#> 6 patio_leones Technique and space 5
#>                                           colours
#> 1         #1E4D8C #C9A227 #F5F0E6 #2D5A3D #8B3A3A
#> 2 #1E4D8C #0D5E4A #F5F0E6 #1A1A1A #B85C38 #C69C6D
#> 3 #0F3057 #EDE8DC #2D5A3D #D4A956 #2D2D2D #8B3A3A
#> 4         #EDE8DC #F0E6D3 #C69C6D #A67B2F #6B5344
#> 5 #4A3C31 #6B5344 #C9A227 #8B3A3A #5C6B4A #0F3057
#> 6         #F5F0E6 #1E4D8C #C9A227 #4A8C6F #F0E6D3
alhambra_palettes("Period")
#>           name  group n                                         colours
#> 1 early_nasrid Period 5         #0F3057 #2D5A3D #8B3A3A #F5F0E6 #4A3C31
#> 2  peak_nasrid Period 6 #1E4D8C #C9A227 #2D5A3D #8B3A3A #F5F0E6 #6B3A5C
#> 3  late_nasrid Period 5         #4A7BA7 #A67B2F #4A8C6F #C69C6D #EDE8DC
#> 4  restoration Period 6 #1E4D8C #C9A227 #2D5A3D #8B3A3A #F5F0E6 #1A1A1A
```
