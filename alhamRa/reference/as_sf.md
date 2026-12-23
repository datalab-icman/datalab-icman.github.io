# Convert a tiling to a simple feature collection

Returns the tiles of a tiling as an `sf` data frame with one polygon per
tile, for spatial operations, joins and the GIS formats that sf writes.

## Usage

``` r
as_sf(x, crs = NULL)
```

## Arguments

- x:

  An object of class `tiling`.

- crs:

  Optional coordinate reference system passed to
  [`sf::st_sfc()`](https://r-spatial.github.io/sf/reference/sfc.html);
  `NULL` (the default) leaves it missing, for the plane of the tiling.

## Value

An object of class `sf`: the columns of `x$tiles` and a geometry column
`geometry` of class `sfc_POLYGON`, in the order of the tiles.

## Details

Each ring is closed by repeating its first vertex, as the simple
features standard requires, and keeps the orientation stored in the
tiling;
[`sf::st_area()`](https://r-spatial.github.io/sf/reference/geos_measures.html)
of a tile equals its area in
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)
when `crs` is `NULL`. Tiles are not merged or validated;
[`sf::st_is_valid()`](https://r-spatial.github.io/sf/reference/valid.html)
reports any tile that crosses itself.

## References

Pebesma, E. (2018). Simple features for R: standardized support for
spatial vector data. *The R Journal*, 10(1), 439-446.
[doi:10.32614/RJ-2018-009](https://doi.org/10.32614/RJ-2018-009)

## See also

[`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md),
[`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md),
[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)

## Examples

``` r
if (requireNamespace("sf", quietly = TRUE)) {
  s <- as_sf(nasrid_mosaic("hueso", window = 3))
  head(s)
  sum(sf::st_area(s))
}
#> [1] 49
```
