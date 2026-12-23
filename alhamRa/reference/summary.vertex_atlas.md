# Summarise a vertex atlas

Summarise a vertex atlas

## Usage

``` r
# S3 method for class 'vertex_atlas'
summary(object, ...)
```

## Arguments

- object:

  An object of class `vertex_atlas`.

- ...:

  Unused.

## Value

An object of class `summary.vertex_atlas`: a list with `n_classes`,
`n_interior`, `atlas`, `angle_ok` (whether every interior angle sum
equals \\2\pi\\ within \\10^{-6}\\), `degree_table` (the distribution of
the number of tiles at interior vertices) and `entropy` (the Shannon
entropy of the class frequencies, in bits).

## Details

The entropy \\H = -\sum_k f_k \log_2 f_k\\ measures how evenly the
vertex classes are used; it is zero for a tiling with a single vertex
star, such as a regular tiling.

## References

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
[`print.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/print.vertex_atlas.md),
[`plot.vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/plot.vertex_atlas.md)

## Examples

``` r
summary(vertex_atlas(ammann_beenker_tiling(3)))
#> ℹ Summary of the vertex atlas of Ammann-Beenker tiling
#>   Interior vertices: 1,185; classes: 6
#>   Tiles per vertex: 3:520, 4:392, 5:160, 6:80, 7:8, 8:25
#>   Entropy of the class frequencies: 1.8681 bits
#>   ✔ Every interior angle sum equals 360 degrees
```
