# Diffraction pattern of a finite point set

Computes the intensity \\\|\sum_j w_j e^{-ik \cdot x_j}\|^2 / (\sum_j
w_j)^2\\, with the weights \\w_j\\ of the taper (\\w_j = 1\\ when
`taper = FALSE`), of a point set on a grid of wave vectors, in parallel
C++, for a model set, the vertices of any tiling, or a matrix of points.

## Usage

``` r
diffraction(
  x,
  k_max = 10,
  resolution = 201,
  taper = TRUE,
  threads = getOption("alhamRa.threads", 2L)
)
```

## Arguments

- x:

  An object of class `cut_project`, `fibonacci_chain` or `tiling`, or a
  matrix or data frame with columns `x` and `y`.

- k_max:

  Numeric. The grid covers \\\[-k\_{max}, k\_{max}\]^2\\, or \\\[0,
  k\_{max}\]\\ for a chain.

- resolution:

  Integer. Grid points per axis.

- taper:

  Logical. Whether to weight the points by a Gaussian of standard
  deviation one third of the radius of the set, which reduces the side
  lobes of the finite patch.

- threads:

  Integer. Number of OpenMP threads; the default is the option
  `alhamRa.threads`, or 2 when the option is unset.

## Value

An object of class `diffraction`: a list with `grid` (a data frame with
`kx`, `ky` and `intensity`), `dimension`, `n_points`, `k_max`,
`resolution`, `taper`, `k_central` (the radius of the central peak of
the finite patch) and `source`.

## Details

With weights \\w_j\\ the intensity is \\\|\sum_j w_j e^{-ik\cdot
x_j}\|^2 / (\sum_j w_j)^2\\, which equals 1 at \\k = 0\\. For a model
set the intensity at a Bragg peak converges to the value of
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
as the patch grows, and between peaks it decays, so the pattern of a
finite patch approximates the pure point diffraction of the infinite
set; the taper trades the width of each peak for lower side lobes. With
the taper of standard deviation \\s\\ the peak at \\k = 0\\ of a uniform
patch falls approximately as \\e^{-\|k\|^2 s^2}\\, so `k_central` is
\\3/s\\, where it has dropped to \\e^{-9}\\; without the taper it is
\\7.7/R\\, twice the first zero \\3.83/R\\ of the Airy pattern of a disc
of radius \\R\\ (for a chain of half-length \\R\\ the first zero is
\\\pi/R\\). A peak narrower than the grid spacing
\\2k\_{max}/(\mathrm{resolution} - 1)\\, or
\\k\_{max}/(\mathrm{resolution} - 1)\\ for a chain, is sampled off its
top, so the grid underestimates its height. The sums over points run in
parallel over the wave vectors.

## References

Shechtman, D., Blech, I., Gratias, D. and Cahn, J. W. (1984). Metallic
phase with long-range orientational order and no translational symmetry.
*Physical Review Letters*, 53(20), 1951-1953.
[doi:10.1103/PhysRevLett.53.1951](https://doi.org/10.1103/PhysRevLett.53.1951)

Levine, D. and Steinhardt, P. J. (1984). Quasicrystals: a new class of
ordered structures. *Physical Review Letters*, 53(26), 2477-2480.
[doi:10.1103/PhysRevLett.53.2477](https://doi.org/10.1103/PhysRevLett.53.2477)

Hof, A. (1995). On diffraction by aperiodic structures. *Communications
in Mathematical Physics*, 169(1), 25-43.
[doi:10.1007/BF02101595](https://doi.org/10.1007/BF02101595)

## See also

[`print.diffraction()`](https://robustecologies.github.io/alhamRa/reference/print.diffraction.md),
[`summary.diffraction()`](https://robustecologies.github.io/alhamRa/reference/summary.diffraction.md),
[`plot.diffraction()`](https://robustecologies.github.io/alhamRa/reference/plot.diffraction.md),
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md),
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)

## Examples

``` r
d <- diffraction(cut_project(5, radius = 6), k_max = 9, resolution = 81)
d
#> ℹ Diffraction of a Penrose vertex set: 144 points, 81 by 81 wave vectors in [-9, 9]^2
#>   Taper: Gaussian
#>   Strongest intensity outside the central peak (|k| > 1.51): 0.22535 at |k| = 7.7421
summary(d)
#> ℹ Summary of the diffraction of a Penrose vertex set: 63 local maxima above 0.01
#>   |k| = 7.7421: intensity 0.2254
#>   |k| = 7.7421: intensity 0.2254
#>   |k| = 7.7421: intensity 0.2242
#>   |k| = 7.7421: intensity 0.2242
#>   |k| = 7.8266: intensity 0.2108
#>   |k| = 7.8266: intensity 0.2108
#>   |k| = 7.8266: intensity 0.2053
#>   |k| = 7.8266: intensity 0.2053
plot(d)

```
