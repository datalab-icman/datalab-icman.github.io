# Print the summary of a polyhedron

Print the summary of a polyhedron

## Usage

``` r
# S3 method for class 'summary.polyhedron'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.polyhedron`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/summary.polyhedron.md),
[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md),
[`plot.polyhedron()`](https://robustecologies.github.io/alhamRa/reference/plot.polyhedron.md)

## Examples

``` r
print(summary(polyhedron("icosidodecahedron")))
#> ℹ Polyhedron: icosidodecahedron, vertex configuration 3.5.3.5
#>   Faces: 20 of 3 sides, 12 of 5 sides
#>   Euler characteristic 2; edge lengths 0.618034 to 0.618034; circumradius / edge 1.618034
```
