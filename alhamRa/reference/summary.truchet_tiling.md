# Summarise a Truchet tiling

Summarise a Truchet tiling

## Usage

``` r
# S3 method for class 'truchet_tiling'
summary(object, rg_range = NULL, ...)
```

## Arguments

- object:

  An object of class `truchet_tiling`.

- rg_range:

  Range of radii of gyration of the closed loops used to fit the hull
  exponent; the default runs from 4 to an eighth of the shorter side of
  the rectangle.

- ...:

  Ignored.

## Value

An object of class `summary.truchet_tiling`: a list with the counts of
tiles by orientation, and for Smith tiles `n_closed`, `n_open`,
`longest`, `hull_exponent` (the slope of \\\log\\ of the number of arcs
of a closed loop against \\\log\\ of its radius of gyration over
`rg_range`, `NA` with fewer than 10 loops in the range), `n_fit` and
`rg_range`.

## Details

The exact hull exponent of critical percolation is \\7/4\\; the fit uses
the closed loops only, because an open path is cut by the boundary of
the rectangle.

## See also

[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
[`print.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/print.truchet_tiling.md),
[`plot.truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.truchet_tiling.md)

## Examples

``` r
summary(truchet_tiling(200, seed = 1))
#> ℹ Truchet tiling: 200 x 200 smith tiles
#>   Tiles by orientation 19914, 20086
#>   Closed loops 3,852, open paths 400, longest curve 7,578 arcs
#>   Hull exponent 1.745 from 45 closed loops (critical percolation: 7/4)
```
