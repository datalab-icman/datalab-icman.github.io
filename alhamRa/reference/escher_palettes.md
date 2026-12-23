# List the Escher-inspired palettes

List the Escher-inspired palettes

## Usage

``` r
escher_palettes()
```

## Value

A data frame with columns `name`, `n` (number of colours),
`description`, `hues` (the inks that a source names, or `NA` for a
palette that describes a family of hues) and `source`.

## See also

[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md),
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md),
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md)

## Examples

``` r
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
