# Print a polyhedron

Print a polyhedron

## Usage

``` r
# S3 method for class 'polyhedron'
print(x, ...)
```

## Arguments

- x:

  An object of class `polyhedron`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`summary.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/summary.polyhedron.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md)

## Examples

``` r
print(polyhedron("cuboctahedron"))
#> ℹ Polyhedron: cuboctahedron (Archimedean, octahedral group)
#>   Vertex configuration 3.4.3.4; vertices 12, edges 24, faces 14
```
