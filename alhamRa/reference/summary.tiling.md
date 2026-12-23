# Summarise a tiling

Computes the counts, areas and frequencies of the prototiles, the edge
multiplicities and the vertex-degree distribution of a tiling.

## Usage

``` r
# S3 method for class 'tiling'
summary(object, topology = NULL, ...)
```

## Arguments

- object:

  An object of class `tiling`.

- topology:

  Logical. Whether to compute the edge and vertex statistics through
  [`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md);
  it costs one pass of vertex identification and is skipped for patches
  above two million vertex rows unless set to `TRUE`.

- ...:

  Unused.

## Value

An object of class `summary.tiling`: a list with `name`, `n_tiles`,
`by_type` (a data frame with `type`, `count`, `frequency`, `area` and
`area_fraction`), `total_area`, `edges` (a table of edge multiplicities,
or `NULL`), `degrees` (a table of interior vertex degrees, or `NULL`),
`edge_to_edge` (logical, or `NA` when the topology is skipped) and
`meta`.

## Details

The frequency of a prototile is its share of the tile count and the area
fraction its share of the covered area. For the Penrose rhomb tiling the
ratio of thick to thin rhombs tends to the golden ratio \\\varphi = (1 +
\sqrt{5})/2\\, since the substitution matrix has Perron-Frobenius
eigenvalue \\\varphi^2\\ with eigenvector proportional to \\(\varphi,
1)\\. A patch is reported as edge-to-edge when no edge has multiplicity
above 2 and no vertex lies in the relative interior of an edge (no
T-junction, as in a brick wall); in a tiling without overlaps such a
vertex can only lie on an edge of multiplicity 1, so only those edges
are tested.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
[`print.tiling()`](https://robustecologies.github.io/alhamRa/reference/print.tiling.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)

## Examples

``` r
s <- summary(penrose_tiling("P3", generations = 5))
s
#> ℹ Summary of tiling: Penrose rhomb tiling (P3)
#>   Tiles: 430; total area 2.8377042
#>   thick          count 265, frequency 0.616279, area fraction 0.722119
#>   thin           count 165, frequency 0.383721, area fraction 0.277881
#>   Count ratio thick / thin: 1.606061
#>   Edge multiplicities: 1 x 90, 2 x 815
#>   Interior vertex degrees: 3:215, 4:35, 5:101, 6:10, 7:25
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
s$by_type
#>    type count frequency      area area_fraction
#> 1 thick   265 0.6162791 2.0491597     0.7221188
#> 2  thin   165 0.3837209 0.7885445     0.2778812
```
