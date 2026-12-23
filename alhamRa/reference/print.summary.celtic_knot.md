# Print the summary of a Celtic knot

Print the summary of a Celtic knot

## Usage

``` r
# S3 method for class 'summary.celtic_knot'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.celtic_knot`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/summary.celtic_knot.md),
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)

## Examples

``` r
print(summary(celtic_knot(4, 4)))
#> ℹ Celtic knot on 4 x 4 cells
#>   Crossings 40, breaks 0
#>   Strands traced 5; crossings passed per strand 16, 16, 16, 16, 16
#> ✔ Bicycle-space count 5 on the primal graph, equal to the traced count
```
