# Bragg peaks of a model set

Computes the positions and intensities of the Bragg peaks of a Fibonacci
chain, a Penrose vertex set or an Ammann-Beenker vertex set from the
Fourier transform of the window.

## Usage

``` r
bragg_peaks(x, k_max = 10, min_intensity = 0.001)
```

## Arguments

- x:

  An object of class `fibonacci_chain`, or of class `cut_project` with
  \\n = 4\\ or \\n = 5\\.

- k_max:

  Numeric. Largest modulus of the physical wave vector.

- min_intensity:

  Numeric. Peaks of lower intensity are dropped.

## Value

An object of class `c("bragg_peaks", "data.frame")` with the wave vector
`kx`, `ky`, its modulus `k`, its internal partner `kx_int`, `ky_int`,
and the `intensity`, sorted by decreasing intensity; the attribute
`dimension` is 1 or 2.

## Details

Write the embedding of a lattice point as \\C K\\, with physical part
\\A K\\ and internal part \\Q(K)\\. The wave vectors \\(k, k^\*) = 2\pi
C^{-\top} h\\, \\h \in \mathbb{Z}^n\\, satisfy \\k \cdot A K + k^\*
\cdot Q(K) \in 2\pi\mathbb{Z}\\, so \\e^{-ik \cdot x} = e^{ik^\* \cdot
Q(K)}\\ on the model set, and uniform distribution of \\Q(K)\\ in the
window \\W\\ gives the amplitude \$\$A(k) = \frac{1}{\|W\|} \int_W e^{i
k^\* \cdot y}\\ dy\$\$ and the intensity \\I(k) = \|A(k)\|^2\\, with
\\I(0) = 1\\ (Hof). For \\n = 5\\ the window is the union of the level
slices, and the level \\m\\ contributes the phase \\e^{i k_u m}\\, where
\\k_u\\ is the component of the dual vector along the level; \\h\\ and
\\h + (1, \dots, 1)\\ give the same peak, and one representative with
\\k_u \in \[-\pi, \pi)\\ is kept. The transform of a polygon is a sum
over its edges, and that of an interval a sinc function. The bound
\\\|A(k)\| \le P / (\|k^\*\| \|W\|)\\, \\P\\ the perimeter of the
window, restricts the peaks that reach `min_intensity` to \\\|k^\*\| \le
P / (\|W\| \sqrt{I\_{min}})\\; the lattice points of this cylinder lie
in an ellipsoid of the dual lattice, whose points are enumerated in C++
by the method of Fincke and Pohst.

## References

Hof, A. (1995). On diffraction by aperiodic structures. *Communications
in Mathematical Physics*, 169(1), 25-43.
[doi:10.1007/BF02101595](https://doi.org/10.1007/BF02101595)

Fincke, U. and Pohst, M. (1985). Improved methods for calculating
vectors of short length in a lattice, including a complexity analysis.
*Mathematics of Computation*, 44(170), 463-471.
[doi:10.1090/S0025-5718-1985-0777278-8](https://doi.org/10.1090/S0025-5718-1985-0777278-8)

Elser, V. (1986). The diffraction pattern of projected structures. *Acta
Crystallographica Section A*, 42(1), 36-43.
[doi:10.1107/S0108767386099932](https://doi.org/10.1107/S0108767386099932)

Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

## See also

[`print.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/print.bragg_peaks.md),
[`summary.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/summary.bragg_peaks.md),
[`plot.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/plot.bragg_peaks.md),
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md),
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md)

## Examples

``` r
pk <- bragg_peaks(cut_project(5, radius = 5), k_max = 9)
pk
#> ℹ Bragg peaks of the Penrose vertex set: 221 with intensity at least 0.001 and |k| <= 9
#>   Strongest peaks besides k = 0:
#>     |k| = 7.73506, angle 54 degrees, intensity 0.21428
#>     |k| = 7.73506, angle -126 degrees, intensity 0.21428
#>     |k| = 7.73506, angle 162 degrees, intensity 0.21428
#>     |k| = 7.73506, angle -18 degrees, intensity 0.21428
#>     |k| = 7.73506, angle 90 degrees, intensity 0.21428
#>     |k| = 7.73506, angle -90 degrees, intensity 0.21428
summary(pk)
#> ℹ Summary of Bragg peaks of the Penrose vertex set: 221 peaks in 15 shells
#>   Shell |k| = 7.73506: 10 peaks of intensity 0.21428
#>   Shell |k| = 6.57984: 10 peaks of intensity 0.145792
#>   Shell |k| = 6.27618: 20 peaks of intensity 0.010156
#>   Shell |k| = 8.73889: 20 peaks of intensity 0.00865221
#>   Shell |k| = 5.40093: 20 peaks of intensity 0.00502378
#>   Shell |k| = 8.13313: 10 peaks of intensity 0.00421488
#>   Shell |k| = 4.06656: 10 peaks of intensity 0.00410474
#>   Shell |k| = 4.78053: 10 peaks of intensity 0.00362303
plot(pk)

```
