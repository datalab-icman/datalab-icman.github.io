# Summarise a cut-and-project set

Compares the observed density and the frequencies of levels or gaps with
their values from the window.

## Usage

``` r
# S3 method for class 'cut_project'
summary(object, ...)
```

## Arguments

- object:

  An object of class `cut_project` or `fibonacci_chain`.

- ...:

  Ignored.

## Value

An object of class `summary.cut_project`: a list with the `name`, the
number of points, the analytic and observed `density`, and a data frame
`frequencies` (by level for \\n = 5\\, by gap for a chain) with observed
and window-predicted frequencies, plus the factor complexity of the gap
word for a chain.

## Details

The observed density counts the points within distance \\R - 1\\ of the
origin, \\R\\ the radius, divided by the area of that disc, or the
points of a chain divided by its length. The predicted frequency of a
level is the area of its slice divided by the total area of the window;
that of the long gap of a chain is \\1/(1 + \alpha)\\, and for
irrational \\\alpha\\ the gap word has \\k + 1\\ distinct factors of
length \\k\\ (for rational \\\alpha\\ it is periodic).

## See also

[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
[`print.cut_project()`](https://robustecologies.github.io/alhamRa/reference/print.cut_project.md),
[`plot.cut_project()`](https://robustecologies.github.io/alhamRa/reference/plot.cut_project.md)

## Examples

``` r
summary(cut_project(5, radius = 10))
#> ℹ Summary of Penrose vertex set: 390 points
#>   Density: 1.20643 observed, 1.231073 from the window
#>   Level 4: frequency 0.14359 observed, 0.13820 from the window
#>   Level 5: frequency 0.35897 observed, 0.36180 from the window
#>   Level 6: frequency 0.37179 observed, 0.36180 from the window
#>   Level 7: frequency 0.12564 observed, 0.13820 from the window
summary(fibonacci_chain(200))
#> ℹ Summary of Fibonacci chain: 234 points
#>   Density: 1.17 observed, 1.17082 from the window
#>   Gap L: frequency 0.61803 observed, 0.61803 from the window
#>   Gap S: frequency 0.38197 observed, 0.38197 from the window
#> ✔ Factor complexity 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 for lengths 1 to 12 (Sturmian: k + 1)
```
