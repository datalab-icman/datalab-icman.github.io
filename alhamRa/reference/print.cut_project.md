# Print a cut-and-project set

Print a cut-and-project set

## Usage

``` r
# S3 method for class 'cut_project'
print(x, ...)
```

## Arguments

- x:

  An object of class `cut_project` or `fibonacci_chain`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
[`summary.cut_project()`](https://robustecologies.github.io/alhamRa/reference/summary.cut_project.md),
[`plot.cut_project()`](https://robustecologies.github.io/alhamRa/reference/plot.cut_project.md)

## Examples

``` r
cut_project(5, radius = 5)
#> ℹ Penrose vertex set: 100 points within radius 5
#>   Lattice: Z^5, internal space of dimension 3
#>   Shifts sum to 3
#>   Window: 4 level slices of total area 17.20477
#>   Analytic density: 1.231073
```
