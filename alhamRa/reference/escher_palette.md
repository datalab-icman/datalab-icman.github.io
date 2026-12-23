# Escher-inspired palettes

Returns palettes inspired by the restrained colour of Escher's prints
and periodic drawings: flat earth reds, slate blues and ochres on ivory,
black ink, and the grey scale of his lithographs; and palettes that
follow the inks named by the sources for six prints.

## Usage

``` r
escher_palette(name = "tessellation", n = NULL, reverse = FALSE)
```

## Arguments

- name:

  Character: one of `escher_palettes()$name`.

- n:

  Integer or `NULL`. Number of colours; palettes are recycled through
  interpolation when more are requested.

- reverse:

  Logical. Whether to reverse the order.

## Value

A character vector of hexadecimal colours.

## Details

Two families of palettes are provided. The five palettes `tessellation`,
`woodcut`, `hyperbolic`, `metamorphosis` and `lithograph` describe
families of hues and not the colours of any work. The six palettes named
after prints follow the inks that a source names for that print, in the
order in which the source lists them: Circle Limit II in black, white
and red (Dunham 2003); Circle Limit III in yellow, green, blue, brown
and black, printed from five blocks; Smaller and Smaller in black and
red; Whirlpools in red, grey and black; Snakes in green, orange and
black (catalogue captions of Escher in Het Paleis, The Hague); and the
sketch of Square Limit sent to Coxeter in red and blue coloured pencil
with white tiles (Schattschneider 2010). The sources name hues only.
Every hex value of both families was chosen for this package by eye and
is not measured from any print or drawing;
[`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md)
lists the named hues and their source.

## References

Dunham, D. (2003). Families of Escher patterns. In D. Schattschneider
and M. Emmer (Eds.), *M. C. Escher's Legacy: A Centennial Celebration*
(pp. 286-296). Springer.
[doi:10.1007/3-540-28849-x](https://doi.org/10.1007/3-540-28849-x)

Schattschneider, D. (2010). The mathematical side of M. C. Escher.
*Notices of the American Mathematical Society*, 57(6), 706-718.
<https://www.ams.org/notices/201006/rtx100600706p.pdf>

## See also

[`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md),
[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
[`plot.escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_tiling.md),
[`plot.hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_tiling.md)

## Examples

``` r
escher_palette("tessellation")
#> [1] "#B4463A" "#2F5D8A" "#D9A441" "#E9E1CF"
escher_palette("hyperbolic", n = 8)
#> [1] "#2F5D8A" "#908560" "#C59E40" "#75863E" "#6B6B3C" "#A54D3A" "#72332C"
#> [8] "#1A1A1A"
escher_palette("circle_limit_iii")
#> [1] "#D8B13A" "#4F7A3F" "#2E5A8C" "#7B4F2C" "#1A1A1A"
escher_palettes()
#>                   name n
#> 1         tessellation 4
#> 2              woodcut 4
#> 3           hyperbolic 5
#> 4        metamorphosis 5
#> 5           lithograph 5
#> 6      circle_limit_ii 3
#> 7     circle_limit_iii 5
#> 8  smaller_and_smaller 2
#> 9           whirlpools 3
#> 10              snakes 3
#> 11        square_limit 3
#>                                                     description
#> 1  Flat red, slate blue, ochre and ivory for perfect colourings
#> 2                    Black ink, ivory paper and two earth tones
#> 3                     Four hues on black for hyperbolic tilings
#> 4                          Sepia scale for metamorphosis strips
#> 5                                    Grey scale of a lithograph
#> 6                                Inks named for Circle Limit II
#> 7                               Inks named for Circle Limit III
#> 8                            Inks named for Smaller and Smaller
#> 9                                     Inks named for Whirlpools
#> 10                                        Inks named for Snakes
#> 11             Pencil colours named for the Square Limit sketch
#>                                 hues                                  source
#> 1                               <NA>                                    <NA>
#> 2                               <NA>                                    <NA>
#> 3                               <NA>                                    <NA>
#> 4                               <NA>                                    <NA>
#> 5                               <NA>                                    <NA>
#> 6                  black, white, red                   Dunham (2003), p. 292
#> 7  yellow, green, blue, brown, black Escher in Het Paleis, catalogue caption
#> 8                         black, red Escher in Het Paleis, catalogue caption
#> 9                   red, grey, black Escher in Het Paleis, catalogue caption
#> 10              green, orange, black Escher in Het Paleis, catalogue caption
#> 11                  red, blue, white          Schattschneider (2010), p. 713
```
