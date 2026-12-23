# Phyllotaxis after Vogel

Places the florets of a model capitulum on Vogel's spiral: floret \\k\\
at radius \\c\sqrt k\\ and angle \\k\alpha\\.

## Usage

``` r
phyllotaxis(n = 1000, angle = NULL, scale = 1)
```

## Arguments

- n:

  Number of florets.

- angle:

  Divergence angle \\\alpha\\ in degrees; `NULL` gives the golden angle
  \\360(2 - \varphi) \approx 137.5078\\.

- scale:

  The constant \\c\\.

## Value

An object of class `phyllotaxis`: a list with `points` (a data frame
with the index `k`, `x`, `y`, the radius `r` and the angle `theta` in
radians) and `meta` (`n`, `angle`, `scale`, `golden`).

## Details

The radius \\c\sqrt k\\ gives \\N(r) = r^2/c^2\\ florets within radius
\\r\\, a constant density of \\1/(\pi c^2)\\ per unit area. The angle
between consecutive florets is the divergence angle; for the golden
angle the fractional parts of \\k\alpha/360\\ are as evenly spread as
possible, and the nearest neighbours of a floret differ from it in index
by Fibonacci numbers, which grow with the radius: the visible spirals,
the parastichies, come in two families whose numbers are consecutive
Fibonacci numbers (Vogel 1979).
[`summary()`](https://rdrr.io/r/base/summary.html) measures these
numbers from the nearest neighbours.

## References

Vogel, H. (1979). A better way to construct the sunflower head.
*Mathematical Biosciences*, 44(3-4), 179-189.
[doi:10.1016/0025-5564(79)90080-4](https://doi.org/10.1016/0025-5564%2879%2990080-4)

## See also

[`print.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/print.phyllotaxis.md),
[`summary.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/summary.phyllotaxis.md),
[`plot.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/plot.phyllotaxis.md),
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)

## Examples

``` r
ph <- phyllotaxis(800)
ph
#> ℹ Phyllotaxis: 800 florets, divergence angle 137.5078 degrees (golden angle)
summary(ph)
#> ℹ Phyllotaxis: 800 florets, divergence angle 137.5078 degrees
#>   Florets 21 to 32: parastichies 8 and 13 (81 % of the neighbours)
#>   Florets 33 to 50: parastichies 13 and 21 (92 % of the neighbours)
#>   Florets 51 to 80: parastichies 13 and 21 (89 % of the neighbours)
#>   Florets 81 to 126: parastichies 21 and 34 (94 % of the neighbours)
#>   Florets 127 to 201: parastichies 21 and 34 (95 % of the neighbours)
#>   Florets 202 to 318: parastichies 34 and 55 (95 % of the neighbours)
#>   Florets 319 to 504: parastichies 34 and 55 (100 % of the neighbours)
#>   Florets 505 to 800: parastichies 55 and 89 (82 % of the neighbours)
#> ✔ Every pair is a pair of consecutive Fibonacci numbers
plot(ph)

```
