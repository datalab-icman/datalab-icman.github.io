# Summarise Newton basins

Summarise Newton basins

## Usage

``` r
# S3 method for class 'newton_basins'
summary(object, ...)
```

## Arguments

- object:

  An object of class `newton_basins`.

- ...:

  Ignored.

## Value

An object of class `summary.newton_basins`: a list with `basins` (a data
frame with the root, the fraction of grid points in its basin and the
mean number of steps), `unconverged` (the fraction of points without
convergence), `boundary` (the fraction of grid points with a neighbour
whose label, the index of its root or 0 for no convergence, differs from
their own) and `all_basins` (among the boundary points, the fraction
whose \\3 \times 3\\ neighbourhood meets every basin).

## Details

A boundary with the Wada property has every boundary point on the
boundary of all basins; on a grid this shows as a value of `all_basins`
that stays high as the grid is refined. The indicator is descriptive;
the package wadaR tests the property.

## See also

[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md),
[`print.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/print.newton_basins.md),
[`plot.newton_basins()`](https://robustecologies.github.io/alhamRa/reference/plot.newton_basins.md)

## Examples

``` r
summary(newton_basins(n = 3, res = 200))
#> ℹ Newton basins of a polynomial of degree 3
#>   Root  1.0+0.000i: fraction 0.3519, mean steps 7.65
#>   Root -0.5+0.866i: fraction 0.3240, mean steps 7.32
#>   Root -0.5-0.866i: fraction 0.3240, mean steps 7.32
#>   Boundary points 0.1053, of which 0.6187 meet every basin; points without convergence 0.0000
```
