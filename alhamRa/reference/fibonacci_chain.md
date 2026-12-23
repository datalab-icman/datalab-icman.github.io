# Fibonacci chain and Sturmian model sets

Builds the one-dimensional model set of \\\mathbb{Z}^2\\ cut by a strip
of slope \\\alpha\\: a sequence of long and short gaps that, for
\\\alpha = 1/\tau\\ with \\\tau\\ the golden ratio, is the Fibonacci
chain.

## Usage

``` r
fibonacci_chain(length = 50, shift = 0, alpha = NULL)
```

## Arguments

- length:

  Numeric. Length of the interval \\\[0, \ell\]\\ of the physical line
  in which the points are returned.

- shift:

  Numeric. Offset \\c\\ of the window.

- alpha:

  Numeric in \\(0, 1)\\: the slope of the physical line; the default is
  \\1/\tau\\.

## Value

An object of class `c("fibonacci_chain", "cut_project")`: a list with
`points` (a data frame with the physical coordinate `x`, `y` = 0, the
internal coordinate `u`, `v` = 0, `level` = `NA`, the lattice indices
`n1`, `n2` and the gap `gap` to the next point, `"L"` or `"S"`), `word`
(the gaps as one string), `window` (the interval), `density`, `alpha`,
`shift`, `length`, `n` and `meta`.

## Details

A lattice point \\(n_1, n_2)\\ has physical coordinate \\x = n_1 +
\alpha n_2\\ and internal coordinate \\u = n_2 - \alpha n_1\\,
coordinates along the line of slope \\\alpha\\ and across it, both
scaled by \\\sqrt{1 + \alpha^2}\\. The point belongs to the set when \\u
\in W = \[c - \alpha, c + 1)\\, the projection of the half-open unit
square shifted by \\c\\; consecutive points then differ by \\(1, 0)\\ or
\\(0, 1)\\, gaps \\L = 1\\ and \\S = \alpha\\. The density is \\\|W\| /
(1 + \alpha^2) = (1 + \alpha)/(1 + \alpha^2)\\. For irrational
\\\alpha\\ the gap sequence is a Sturmian word, with exactly \\k + 1\\
distinct factors of each length \\k\\ (Morse and Hedlund); for \\\alpha
= 1/\tau\\ its factors are those of the Fibonacci word, the fixed point
of \\L \mapsto LS\\, \\S \mapsto L\\.

## References

Morse, M. and Hedlund, G. A. (1940). Symbolic dynamics II. Sturmian
trajectories. *American Journal of Mathematics*, 62(1), 1-42.
[doi:10.2307/2371431](https://doi.org/10.2307/2371431)

Lothaire, M. (2002). *Algebraic Combinatorics on Words*. Cambridge
University Press.
[doi:10.1017/CBO9781107326019](https://doi.org/10.1017/CBO9781107326019)

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`print.cut_project()`](https://robustecologies.github.io/alhamRa/reference/print.cut_project.md),
[`summary.cut_project()`](https://robustecologies.github.io/alhamRa/reference/summary.cut_project.md),
[`plot.cut_project()`](https://robustecologies.github.io/alhamRa/reference/plot.cut_project.md),
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)

## Examples

``` r
fc <- fibonacci_chain(30)
fc
#> ℹ Fibonacci chain: 35 points in [0, 30]
#>   Slope alpha: 0.618034, gaps L = 1 and S = 0.618034
#>   Window: [-0.618034, 1)
#>   Gap word: LSLSLLSLSLLSLLSLSLLSLSLLSLLSLSLLSL
#>   Analytic density: 1.17082
substr(fc$word, 1, 21)
#> [1] "LSLSLLSLSLLSLLSLSLLSL"
summary(fc)
#> ℹ Summary of Fibonacci chain: 35 points
#>   Density: 1.16667 observed, 1.17082 from the window
#>   Gap L: frequency 0.61765 observed, 0.61803 from the window
#>   Gap S: frequency 0.38235 observed, 0.38197 from the window
#> ✔ Factor complexity 2, 3, 4 for lengths 1 to 3 (Sturmian: k + 1)
plot(fc)

```
