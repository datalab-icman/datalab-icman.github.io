# Print the summary of a cut-and-project set

Print the summary of a cut-and-project set

## Usage

``` r
# S3 method for class 'summary.cut_project'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.cut_project`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.cut_project()`](https://robustecologies.github.io/alhamRa/reference/summary.cut_project.md),
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md)

## Examples

``` r
summary(cut_project(5, radius = 10))
#> ℹ Summary of Penrose vertex set: 390 points
#>   Density: 1.20643 observed, 1.231073 from the window
#>   Level 4: frequency 0.14359 observed, 0.13820 from the window
#>   Level 5: frequency 0.35897 observed, 0.36180 from the window
#>   Level 6: frequency 0.37179 observed, 0.36180 from the window
#>   Level 7: frequency 0.12564 observed, 0.13820 from the window
```
