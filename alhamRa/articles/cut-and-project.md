# Cut-and-project sets and their diffraction

  

## 1 Order without periodicity

A pattern of the plane that is invariant under a lattice of translations
admits rotations of order 1, 2, 3, 4 and 6 only, since a rotation that
maps a lattice onto itself has an integer trace in a basis of the
lattice, and \\2\cos(2\pi/m)\\ is an integer for no other order \\m\\.
This crystallographic restriction governs every periodic wall of the
Alhambra: the eight-pointed stars of its tile dados and stucco panels
are local centres of eightfold symmetry inside patterns whose global
symmetry group has rotations of order at most four. In 1984 Shechtman,
Blech, Gratias and Cahn reported an alloy of aluminium with 14 at.%
manganese, formed from the melt, whose diffraction spots were “as sharp
as those of crystals but cannot be indexed to any Bravais lattice”, with
an icosahedral point group [\[1\]](#ref1), and Levine and Steinhardt
showed that its pattern is closely related to that of an icosahedral
quasicrystal, an ordered structure with quasiperiodic translational
order whose diffraction they computed analytically [\[2\]](#ref2).
Whether medieval Islamic ornament anticipated such order is disputed: Lu
and Steinhardt argued that by the fifteenth century girih tiles combined
with self-similar transformations produced nearly perfect
quasi-crystalline Penrose patterns [\[3\]](#ref3), Makovicky replied
that the Darb-i Imam pattern is periodic [\[4\]](#ref4), and Cromwell
reviews the search for quasi-periodicity in Islamic fivefold ornament
[\[5\]](#ref5).

Penrose tilings [\[6\]](#ref6) and the Ammann-Beenker tilings
[\[7\]](#ref7) are the planar examples of this kind of order, and
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md)
and
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
build them by substitution and by de Bruijn’s multigrid [\[8\]](#ref8).
This article builds their vertex sets a third way, as cut-and-project
sets of a lattice of higher dimension [\[9\]](#ref9), [\[10\]](#ref10),
which is the construction that explains their diffraction. Each step is
checked: the cut-and-project set against the multigrid vertex for
vertex, densities and frequencies against the measure of a window, the
Bragg intensities computed from the window against the structure factor
of a large patch, and the diffraction of a periodic Nasrid mosaic
against its closed form.

  

## 2 Model sets

A cut-and-project scheme consists of a physical space \\\mathbb{R}^d\\,
an internal space \\H\\, and a lattice \\\mathcal{L} \subset
\mathbb{R}^d \times H\\ whose projection \\\pi\\ to the physical space
is injective on \\\mathcal{L}\\ and whose projection \\\pi^{\perp}\\ to
the internal space has dense image. For a window \\W \subset H\\, a
relatively compact set with non-empty interior, the model set \\
\Lambda(W) = \left\\\\ \pi(x) : x \in \mathcal{L},\\ \pi^{\perp}(x) \in
W \\\right\\ \\ is uniformly discrete and relatively dense, and when the
boundary of \\W\\ has measure zero its points are uniformly distributed
in the window, so that the density of \\\Lambda(W)\\ is
\\\operatorname{vol}(W)/\operatorname{covol}(\mathcal{L})\\, the measure
of the window divided by the volume of a fundamental domain of the
lattice [\[10\]](#ref10). A period \\t = \pi(x)\\ of a regular model set
requires \\\pi^{\perp}(x)\\ to be a period of the window, which a
bounded window does not admit, so the model set is aperiodic, and its
local configurations repeat with frequencies fixed by the measures of
parts of the window [\[10\]](#ref10).

`alhamRa` provides three schemes.
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md)
takes \\\mathcal{L} = \mathbb{Z}^2\\, a physical line of slope
\\\alpha\\ and the internal line across it; `cut_project(n)` takes
\\\mathcal{L} = \mathbb{Z}^n\\ with the physical plane spanned by the
star \\e_j = (\cos\theta_j, \sin\theta_j)\\, \\j = 1, \dots, n\\, where
\\\theta_j = 2\pi j/n\\ for odd \\n\\ and \\\pi j/n\\ for even \\n\\;
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
and
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
compute the diffraction of the results, the first from the window and
the second from the points.

  

## 3 The Fibonacci chain

A lattice point \\(n_1, n_2)\\ of \\\mathbb{Z}^2\\ has physical
coordinate \\x = n_1 + \alpha n_2\\ and internal coordinate \\u = n_2 -
\alpha n_1\\, and the chain keeps the points with \\u\\ in the window
\\W = \[c - \alpha, c + 1)\\, the projection of the half-open unit
square shifted by \\c\\. Consecutive points then differ by \\(1, 0)\\ or
\\(0, 1)\\, so the gaps of the chain are \\L = 1\\ and \\S = \alpha\\,
and its density is \\\|W\|/(1 + \alpha^2) = (1 + \alpha)/(1 +
\alpha^2)\\. For \\\alpha = 1/\tau\\, with \\\tau = (1 + \sqrt{5})/2\\
the golden ratio, the gap sequence is the Fibonacci word, the fixed
point of the substitution \\L \mapsto LS\\, \\S \mapsto L\\; for any
irrational \\\alpha\\ it is a Sturmian word, which by the theorem of
Morse and Hedlund has exactly \\k + 1\\ distinct factors of each length
\\k\\, the least number possible for a sequence that is not eventually
periodic [\[11\]](#ref11), [\[12\]](#ref12).

``` r
fc <- fibonacci_chain(3000)
fs <- summary(fc)
fs
#> ℹ Summary of Fibonacci chain: 3,513 points
#>   Density: 1.171 observed, 1.17082 from the window
#>   Gap L: frequency 0.61788 observed, 0.61803 from the window
#>   Gap S: frequency 0.38212 observed, 0.38197 from the window
#> ✔ Factor complexity 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 for lengths 1 to 12 (Sturmian: k + 1)
# Factors of length 12 of the chain against those of the fixed point of L -> LS, S -> L.
fib_word <- "L"
for (i in 1:20) fib_word <- paste(vapply(strsplit(fib_word, "")[[1]],
                                         function(ch) if (ch == "L") "LS" else "L", ""), collapse = "")
factors <- function(s, k) unique(substring(s, 1:(nchar(s) - k + 1), k:nchar(s)))
same_factors <- setequal(factors(fc$word, 12), factors(substr(fib_word, 1, 6000), 12))
rational <- summary(fibonacci_chain(600, alpha = 3 / 5))
```

The chain on \\\[0, 3000\]\\ has 3513 points, of observed density
1.17100 against 1.17082 from the window. Long gaps make up a fraction
0.61788 of the gaps, against \\1/(1 + \alpha) = 1/\tau = 0.61803\\; the
gap word has 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 distinct factors of
lengths 1 to 12; and its set of factors of length 12 coincides with that
of the fixed point of the substitution. A rational slope \\\alpha =
3/5\\ gives a periodic word of period 8, whose factor counts 2, 3, 4, 5,
6, 7, 8, 8, 8, 8, 8, 8 stop growing at 8, as the theorem of Morse and
Hedlund requires of an eventually periodic sequence.

``` r
plot(fibonacci_chain(14))
```

![Fibonacci chain as a strip of the square
lattice](figure/cut-and-project/fibonacci-plot-1.png)

Fibonacci chain as a strip of the square lattice

  

## 4 Penrose and Ammann-Beenker vertex sets

For \\\mathcal{L} = \mathbb{Z}^n\\ a lattice point \\K\\ has physical
image \\AK = \sum_j K_j e_j\\, and it belongs to the model set when the
strips \\ \left\\ x \in \mathbb{R}^2 : K_j - 1 \< \langle x, e_j
\rangle + \gamma_j \< K_j \right\\, \qquad j = 1, \dots, n, \\ have a
common point, where \\\gamma = (\gamma_1, \dots, \gamma_n)\\ are the
shifts of the grids. The condition reads \\K - \gamma \in \mathbb{R}^2 +
(0, 1)^n\\ after the plane is embedded by \\x \mapsto (\langle x, e_j
\rangle)\_j\\, so the window is the projection of the open unit cube
onto the orthogonal complement of the physical plane. The common points
of the strips form a mesh of de Bruijn’s multigrid, and Gähler and
Rhyner showed that the model set is the vertex set of the tiling dual to
the multigrid [\[13\]](#ref13); for \\n = 5\\ and \\\sum_j \gamma_j \in
\mathbb{Z}\\ that tiling is a Penrose rhomb tiling [\[8\]](#ref8), and
for \\n = 4\\ an Ammann-Beenker tiling of squares and rhombs
[\[7\]](#ref7).
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md)
enumerates the model set in C++ by recursion over the grids: the region
of common points of the first \\j\\ strips is a convex polygon, clipped
by each strip of grid \\j + 1\\ that meets it, and a leaf of positive
area yields the point \\AK\\. The construction uses neither the
multigrid intersections nor the rhombs, so a comparison with
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
tests both.

``` r
duality <- do.call(rbind, lapply(c(4L, 5L, 7L), function(n) {
  do.call(rbind, lapply(list(NULL, c(0.13, 0.41, -0.27, 0.36, 0.05, -0.19, 0.22)[seq_len(n)]), function(gam) {
    cp <- cut_project(n, radius = 22, gamma = gam)
    mg <- multigrid_tiling(n, gamma = cp$gamma, radius = (2 / n) * 22 + 4)
    key <- function(x, y) {
      k <- unique(round(cbind(x, y), 6))
      k <- k[rowSums(k^2) <= 20^2, , drop = FALSE]
      paste(k[, 1], k[, 2])
    }
    a <- key(cp$points$x, cp$points$y)
    b <- key(mg$coords$x, mg$coords$y)
    data.frame(n = n, shifts = if (is.null(gam)) "Default" else "Generic", sum = sum(cp$gamma),
               cut_project = length(a), multigrid = length(b), differing = sum(!a %in% b) + sum(!b %in% a))
  }))
}))
knitr::kable(duality, digits = 3, col.names = c("n", "Shifts", "Sum of shifts", "Cut and project",
                                                "Multigrid", "Points in one set only"),
             caption = "Vertices within radius 20 from cut_project() and multigrid_tiling()")
```

|   n | Shifts  | Sum of shifts | Cut and project | Multigrid | Points in one set only |
|----:|:--------|--------------:|----------------:|----------:|-----------------------:|
|   4 | Default |          2.00 |            1518 |      1518 |                      0 |
|   4 | Generic |          0.63 |            1520 |      1520 |                      0 |
|   5 | Default |          3.00 |            1540 |      1540 |                      0 |
|   5 | Generic |          0.68 |            1554 |      1554 |                      0 |
|   7 | Default |          3.00 |            1559 |      1559 |                      0 |
|   7 | Generic |          0.71 |            1578 |      1578 |                      0 |

Vertices within radius 20 from cut_project() and multigrid_tiling()

The two constructions agree point for point in all six cases, including
\\n = 7\\, for which no window is computed, and the generic shifts,
whose sum is not an integer.

``` r
cp5 <- cut_project(5, radius = 10)
cp4 <- cut_project(4, radius = 14)
```

``` r
plot(cp5)
```

![Penrose vertex set and its window
slices](figure/cut-and-project/penrose-plot-1.png)

Penrose vertex set and its window slices

  

## 5 Windows, densities and frequencies

For \\n = 4\\ the orthogonal complement of the physical plane is a
plane, and the star \\e^\*\_j = (\cos 3\theta_j, \sin 3\theta_j)\\ spans
it, orthogonal to the physical star in \\\mathbb{R}^4\\; the internal
coordinates of \\K\\ are \\\sum_j K_j e^\*\_j\\, and the window is the
octagon \\\\\sum_j t_j e^\*\_j : t \in (0, 1)^4\\\\ shifted by \\\sum_j
\gamma_j e^\*\_j\\. For \\n = 5\\ the complement has dimension three.
The star \\e^\*\_j = (\cos 2\theta_j, \sin 2\theta_j)\\ spans two of its
directions, and the third is the diagonal \\(1, \dots, 1)\\, along which
a lattice point has the integer coordinate \\m = \sum_j K_j\\, its
level. The window is therefore a stack of plane slices: the points of
level \\m\\ have internal coordinates in the projection of \\\\t \in
\[0, 1\]^5 : \sum_j t_j = m - \sum_j \gamma_j\\\\, a pentagon when
\\\sum_j \gamma_j \in \mathbb{Z}\\, and the density is the total area of
the slices divided by the covolume of the lattice of one level in
physical times internal coordinates.

``` r
big5 <- cut_project(5, radius = 80)
s5 <- summary(big5)
big4 <- cut_project(4, radius = 80)
s4 <- summary(big4)
generic5 <- cut_project(5, radius = 6, gamma = c(0.13, 0.41, -0.27, 0.36, 0.05))
slice_sides <- vapply(generic5$windows, function(w) nrow(w$polygon), 1L)
s5
#> ℹ Summary of Penrose vertex set: 24,758 points
#>   Density: 1.23188 observed, 1.231073 from the window
#>   Level 4: frequency 0.13886 observed, 0.13820 from the window
#>   Level 5: frequency 0.36061 observed, 0.36180 from the window
#>   Level 6: frequency 0.36311 observed, 0.36180 from the window
#>   Level 7: frequency 0.13741 observed, 0.13820 from the window
knitr::kable(data.frame(Level = s5$frequencies$level, Area = s5$frequencies$area,
                        Predicted = s5$frequencies$predicted, Observed = s5$frequencies$observed),
             digits = 5, caption = "Window slices of the Penrose vertex set within radius 80")
```

| Level |    Area | Predicted | Observed |
|------:|--------:|----------:|---------:|
|     4 | 2.37764 |    0.1382 |  0.13886 |
|     5 | 6.22475 |    0.3618 |  0.36061 |
|     6 | 6.22475 |    0.3618 |  0.36311 |
|     7 | 2.37764 |    0.1382 |  0.13741 |

Window slices of the Penrose vertex set within radius 80

The four slices have areas in the ratio \\1 : \tau^2 : \tau^2 : 1\\,
with a computed ratio 2.6180339887 against \\\tau^2 = 2.6180339887\\,
and among the 24,758 points within radius 80 the frequencies of the
levels differ from the area fractions by at most 0.0013. The observed
density in the disc of radius 79 is 1.23188 against 1.23107 from the
window; for the Ammann-Beenker set it is 1.20811 against 1.207107, which
equals \\(1 + \sqrt{2})/2\\. With the generic shifts of the previous
table the slices have 5, 10, 10, 10, 5 sides and the density is
unchanged, 1.231073; the rhomb tilings are then no longer Penrose
tilings, whose identification with the case \\\sum_j \gamma_j \in
\mathbb{Z}\\ is de Bruijn’s [\[8\]](#ref8).

The window also decides the local configurations. In the Ammann-Beenker
set coloured by the number of edges at each point, the points of each
coordination occupy polygonal parts of the octagon (figure below), as
the vertex types of any model set with a polygonal window do
[\[10\]](#ref10).

``` r
p4 <- big4$points
deg4 <- tabulate(c(big4$edges$from, big4$edges$to), nrow(p4))
inner4 <- p4$x^2 + p4$y^2 < 75^2
W4 <- big4$windows[[1]]$polygon
ctr4 <- colMeans(W4)
R4 <- max(sqrt(rowSums(sweep(W4, 2, ctr4)^2)))
r8 <- sqrt((p4$u - ctr4[1])^2 + (p4$v - ctr4[2])^2)[inner4 & deg4 == 8] / R4
lambda <- 1 + sqrt(2)
f8 <- mean(deg4[inner4] == 8)
se8 <- sqrt(lambda^-4 * (1 - lambda^-4) / sum(inner4))
```

The points with eight edges lie at most 0.1704 circumradii of the window
from its centre, inside the octagon scaled by \\\lambda^{-2} = 0.1716\\,
where \\\lambda = 1 + \sqrt{2}\\ is the silver ratio; their frequency
among the 21,339 points within radius 75 is 0.02938, against the area
ratio \\\lambda^{-4} = 17 - 12\sqrt{2} = 0.02944\\ of that octagon, a
difference of 0.05 binomial standard errors.

``` r
plot(cp4)
```

![Ammann-Beenker vertex set coloured by
coordination](figure/cut-and-project/ammann-beenker-plot-1.png)

Ammann-Beenker vertex set coloured by coordination

  

## 6 Diffraction of a model set

The diffraction of a finite set of points \\x_1, \dots, x_N\\ at the
wave vector \\k \in \mathbb{R}^2\\ is the intensity \\ I_N(k) = \left\|
\frac{1}{N} \sum\_{j=1}^{N} e^{-i k \cdot x_j} \right\|^2 , \\
normalised so that \\I_N(0) = 1\\. Write the embedding of a lattice
point as \\CK\\, with physical part \\AK\\ and internal part \\Q(K)\\,
where for \\n = 5\\ the internal part includes the level. The vectors
\\(k, k^\*) = 2\pi C^{-\top} h\\, \\h \in \mathbb{Z}^n\\, form the dual
lattice of \\\mathcal{L}\\ and satisfy \\k \cdot AK + k^\* \cdot Q(K)
\in 2\pi\mathbb{Z}\\, so on the model set \\e^{-ik \cdot x} = e^{i k^\*
\cdot Q(K)}\\, and the uniform distribution of \\Q(K)\\ in the window
turns the average over points into an average over the window. Hof
proved that for a regular model set this limit gives the whole
diffraction: it consists of Bragg peaks at the physical parts \\k\\ of
the dual lattice, with intensity \\ I(k) = \left\| A(k) \right\|^2,
\qquad A(k) = \frac{1}{\operatorname{vol}(W)} \int_W e^{i k^\* \cdot y}
\\ dy , \\ and no continuous part [\[14\]](#ref14), [\[10\]](#ref10).
The peak positions form a dense set, since \\\pi\\ of the dual lattice
is dense, but only finitely many peaks within any bounded region of
\\k\\ exceed a given intensity. For the Fibonacci chain \\A\\ is a sinc
function of the internal wave number; for a polygonal window the
divergence theorem reduces the integral to a sum over the edges, \\
\int_P e^{i q \cdot y}\\ dy = \frac{-i}{\|q\|^2} \sum\_{\text{edges } e}
(q \cdot \nu_e)\\ \ell_e\\ e^{i q \cdot m_e}\\
\operatorname{sinc}\\\left(\frac{q \cdot d_e}{2}\right), \\ where
\\d_e\\, \\\ell_e\\, \\m_e\\ and \\\nu_e\\ are the vector, length,
midpoint and outward unit normal of edge \\e\\, and
\\\operatorname{sinc} t = \sin t / t\\. For \\n = 5\\ each slice
contributes with the phase \\e^{i k_u m}\\ of its level, \\k_u\\ being
the component of the dual vector along the diagonal; \\h\\ and \\h + (1,
\dots, 1)\\ differ by \\2\pi\\ in \\k_u\\ alone and give the same peak,
and
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
keeps the representative with \\k_u \in \[-\pi, \pi)\\. Since \\\|A(k)\|
\le P/(\|k^\*\| \operatorname{vol}(W))\\, with \\P\\ the perimeter of
the window, the peaks of intensity at least \\I\_{\min}\\ have bounded
\\\|k^\*\|\\, and the search enumerates the dual lattice points of an
ellipsoid in C++ by the method of Fincke and Pohst [\[15\]](#ref15).

``` r
pk5 <- bragg_peaks(cp5, k_max = 14, min_intensity = 1e-4)
pk4 <- bragg_peaks(cp4, k_max = 14, min_intensity = 1e-4)
sh5 <- summary(pk5)$shells
sh4 <- summary(pk4)$shells
shell_table <- function(sh, n) {
  sh <- utils::head(sh[sh$k > 1e-9, ], n)
  data.frame(Modulus = sh$k, Intensity = sh$intensity, Peaks = sh$count)
}
knitr::kable(cbind(shell_table(sh5, 6), shell_table(sh4, 6)), digits = 5,
             col.names = c("Penrose |k|", "Intensity", "Peaks", "Ammann-Beenker |k|", "Intensity", "Peaks"),
             caption = "Strongest shells of Bragg peaks for unit edge length")
```

| Penrose \|k\| | Intensity | Peaks | Ammann-Beenker \|k\| | Intensity | Peaks |
|--------------:|----------:|------:|---------------------:|----------:|------:|
|      12.51560 |   0.57654 |    10 |              7.58448 |   0.50067 |     8 |
|       7.73506 |   0.21428 |    10 |             10.72610 |   0.22602 |     8 |
|       6.57984 |   0.14579 |    10 |             13.13670 |   0.08642 |    16 |
|      11.22400 |   0.01091 |    20 |              5.80491 |   0.05369 |     8 |
|       6.27618 |   0.01016 |    20 |             10.05440 |   0.01714 |    16 |
|      10.15510 |   0.00905 |    20 |              4.44288 |   0.01563 |     8 |

Strongest shells of Bragg peaks for unit edge length

Within \\\|k\| \le 14\\ the Penrose vertex set has 2,661 peaks of
intensity at least \\10^{-4}\\ and the Ammann-Beenker set 1,953. Every
shell of peaks of equal modulus and intensity holds a multiple of ten
peaks for the Penrose set (10 or 20) and of eight for the Ammann-Beenker
set (8 or 16), the tenfold and eightfold rotational symmetry that the
crystallographic restriction forbids to a periodic pattern. The
diffraction of a pentagonal set has tenfold and not fivefold symmetry
because an intensity \\\|A\|^2\\ is invariant under \\k \mapsto -k\\ for
a real point set.

``` r
panel_dark <- theme(plot.caption = element_blank(), plot.subtitle = element_text(colour = "#F5F0E6", size = 9))
b5 <- quiet_plot(pk5, max_size = 5) + labs(title = "Penrose vertex set", subtitle = "Intensity at least 1e-4, |k| <= 14") + panel_dark
b4 <- quiet_plot(pk4, max_size = 5) + labs(title = "Ammann-Beenker vertex set", subtitle = "Intensity at least 1e-4, |k| <= 14") + panel_dark
patchwork::wrap_plots(b5, b4, ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(paste("Disc area proportional to the intensity |A(k)|^2 computed from the window by bragg_peaks();",
                           "unit edge length; the peak at k = 0, of intensity 1, is drawn at the size of the strongest other peak.")),
    theme = theme(plot.caption = element_text(colour = "grey40", size = 8, hjust = 0),
                  plot.background = element_rect(fill = paper, colour = NA)))
```

![Bragg peaks of the Penrose and Ammann-Beenker vertex
sets](figure/cut-and-project/bragg-plot-1.png)

Bragg peaks of the Penrose and Ammann-Beenker vertex sets

  

## 7 Finite patches

[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
computes \\I_N\\ on a grid of wave vectors by parallel sums in C++, for
a model set, the vertices of any tiling of the package, or a matrix of
points. At a Bragg peak \\I_N\\ converges to \\I\\ as the patch grows,
so the window calculation can be checked against patches of increasing
radius \\R\\; the check below uses the twenty strongest peaks besides
\\k = 0\\ and the untapered sum.

``` r
top5 <- utils::head(bragg_peaks(cut_project(5, radius = 4), k_max = 12, min_intensity = 1e-2), 21)
top5 <- top5[top5$k > 1e-9, ]
finite <- do.call(rbind, lapply(c(10, 20, 40, 80, 160), function(R) {
  cp <- cut_project(5, radius = R)
  num <- alhamRa:::structure_factor_cpp(cp$points$x, cp$points$y, rep(1, nrow(cp$points)),
                                        top5$kx, top5$ky, 4L)
  rel <- abs(num / top5$intensity - 1)
  data.frame(R = R, N = nrow(cp$points), max_error = max(rel), mean_error = mean(rel))
}))
slope <- unname(coef(lm(log(mean_error) ~ log(R), data = finite))[2])
knitr::kable(finite, digits = 5, col.names = c("Radius", "Points", "Largest relative error", "Mean relative error"),
             caption = "Structure factor of Penrose patches at twenty Bragg peaks against the window intensities")
```

| Radius | Points | Largest relative error | Mean relative error |
|-------:|-------:|-----------------------:|--------------------:|
|     10 |    390 |                0.06230 |             0.02324 |
|     20 |   1540 |                0.02475 |             0.00899 |
|     40 |   6173 |                0.00629 |             0.00327 |
|     80 |  24758 |                0.00262 |             0.00122 |
|    160 |  98982 |                0.00076 |             0.00035 |

Structure factor of Penrose patches at twenty Bragg peaks against the
window intensities

The relative error at the twenty peaks falls from 0.062 for 390 points
to \\7.6 \times 10^{-4}\\ for 98,982 points, and the mean error
decreases as \\R^{-1.50}\\ over this range of radii, a fitted slope over
five patches. The truncation of a patch also broadens each peak into a
disc of width of order \\1/R\\ with side lobes;
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
therefore weights the points by a Gaussian of standard deviation \\s =
R/3\\ by default, which turns each peak into a Gaussian spot and the
peak at \\k = 0\\ into a spot that falls approximately as \\e^{-\|k\|^2
s^2}\\.

``` r
pattern5 <- diffraction(cut_project(5, radius = 45), k_max = 14, resolution = 401)
pattern5
#> ℹ Diffraction of a Penrose vertex set: 7,856 points, 401 by 401 wave vectors in [-14, 14]^2
#>   Taper: Gaussian
#>   Strongest intensity outside the central peak (|k| > 0.2): 0.55461 at |k| = 12.53
```

``` r
plot(pattern5)
```

![Diffraction of a Penrose patch of radius
45](figure/cut-and-project/pattern-plot-1.png)

Diffraction of a Penrose patch of radius 45

  

## 8 Diffraction of a Nasrid mosaic

The pajarita of the Alhambra is a regular triangle whose edges are
replaced by curves symmetric under half-turns about their midpoints; its
tiling has symmetry group p6 and, in the parametrisation of `alhamRa`,
two orientations of the tile in each translation cell (the article on
single-tile Nasrid mosaics derives it). The centroids of the tiles form
a periodic set with lattice \\\Gamma\\ and two points \\b_1\\, \\b_2\\
per cell, so its diffraction consists of peaks on the dual lattice
\\\Gamma^\* = \\k : k \cdot t \in 2\pi\mathbb{Z} \text{ for all } t \in
\Gamma\\\\ with intensity \\ I(k) = \left\| \tfrac{1}{2} \left( e^{-i k
\cdot b_1} + e^{-i k \cdot b_2} \right) \right\|^2 = \cos^2\\\left(
\tfrac{1}{2} k \cdot (b_2 - b_1) \right), \\ and nothing between them.
The lattice and the offset are read from the mosaic itself.

``` r
mosaic <- nasrid_mosaic("pajarita", window = 6)
mosaic_big <- nasrid_mosaic("pajarita", window = 46)
centroid <- function(d) {
  P <- cbind(d$x, d$y)
  Q <- P[c(2:nrow(P), 1), ]
  cr <- P[, 1] * Q[, 2] - Q[, 1] * P[, 2]
  c(sum((P[, 1] + Q[, 1]) * cr), sum((P[, 2] + Q[, 2]) * cr)) / (3 * sum(cr))
}
cen <- do.call(rbind, lapply(split(mosaic_big$coords, mosaic_big$coords$id), centroid))
cen <- data.frame(id = as.integer(rownames(cen)), x = cen[, 1], y = cen[, 2])
cen$aspect <- mosaic_big$tiles$aspect[match(cen$id, mosaic_big$tiles$id)]
# A disc of centroids of the radius of the Ammann-Beenker patch, so that the edges
# of the square window add no streaks to the pattern.
cen <- cen[cen$x^2 + cen$y^2 <= 45^2, ]
# Lattice basis from the centroids of one orientation, and the offset b2 - b1.
z1 <- complex(real = cen$x[cen$aspect == 1], imaginary = cen$y[cen$aspect == 1])
z0 <- z1[which.min(Mod(z1))]
dz <- z1 - z0
dz <- dz[Mod(dz) > 1e-9][order(Mod(dz[Mod(dz) > 1e-9]))]
t1 <- dz[1]
t2 <- dz[which(abs(Im(Conj(t1) * dz)) > 1e-6 * Mod(t1) * Mod(dz))[1]]
Tm <- rbind(c(Re(t1), Re(t2)), c(Im(t1), Im(t2)))
off_lattice <- max(abs(solve(Tm, rbind(Re(dz), Im(dz))) - round(solve(Tm, rbind(Re(dz), Im(dz))))))
z2 <- complex(real = cen$x[cen$aspect == 2], imaginary = cen$y[cen$aspect == 2])
c2 <- solve(Tm, rbind(Re(z2 - z0), Im(z2 - z0)))
frac2 <- c2 - floor(c2 + 1e-9)
offset <- drop(Tm %*% frac2[, 1])
G <- 2 * pi * solve(t(Tm))
H <- as.matrix(expand.grid(-5:5, -5:5))
Kn <- H %*% t(G)
Kn <- Kn[rowSums(Kn^2) > 1e-12 & rowSums(Kn^2) <= 10^2, ]
I_exact <- cos((Kn[, 1] * offset[1] + Kn[, 2] * offset[2]) / 2)^2
I_patch <- alhamRa:::structure_factor_cpp(cen$x, cen$y, rep(1, nrow(cen)), Kn[, 1], Kn[, 2], 4L)
pattern_nasrid <- diffraction(cen, k_max = 10, resolution = 401)
pattern4 <- diffraction(cut_project(4, radius = 45), k_max = 10, resolution = 401)
```

The 4879 centroids within radius 45 of the centre lie on two translates
of a lattice with basis vectors of length 1.732051 at an angle of 60.0
degrees, with the largest departure from the lattice \\9.5 \times
10^{-12}\\ in lattice coordinates; the offset \\b_2 - b_1\\ has length
1.000000, so the centroids form a honeycomb. At the 18 dual lattice
vectors with \\\|k\| \le 10\\ the structure factor of the patch differs
from the closed form by at most \\9.1 \times 10^{-6}\\, with intensities
0.25 and 1. The comparison with the Ammann-Beenker set (figure below)
separates the two kinds of order by the arrangement of the peaks, a
lattice of spots against a dense set of spots of all intensities, and
not by their sharpness, which is that of a Bragg peak in both.

``` r
m_panel <- quiet_plot(mosaic, labels = FALSE) + labs(title = "Pajarita mosaic") +
  theme(plot.title = element_text(face = "bold", size = 11))
d_theme <- theme(plot.caption = element_blank(), plot.subtitle = element_blank(), legend.position = "bottom",
                 legend.key.height = unit(0.25, "cm"), legend.title = element_text(size = 8))
n_panel <- quiet_plot(pattern_nasrid) + labs(title = "Centroids of the pajarita mosaic") + d_theme
a_panel <- quiet_plot(pattern4) + labs(title = "Ammann-Beenker vertex set") + d_theme
patchwork::wrap_plots(m_panel, n_panel, a_panel, ncol = 3) +
  patchwork::plot_annotation(
    caption = wrap90(paste("Log10 of the intensity computed by diffraction() with a Gaussian taper: tile centroids",
                           "of the p6 pajarita mosaic within radius 45 (dual lattice of spots) and an Ammann-Beenker",
                           "patch of the same radius (dense eightfold set of spots).")),
    theme = theme(plot.caption = element_text(colour = "grey40", size = 8, hjust = 0),
                  plot.background = element_rect(fill = paper, colour = NA)))
```

![Pajarita mosaic and the diffraction of two
patterns](figure/cut-and-project/nasrid-plot-1.png)

Pajarita mosaic and the diffraction of two patterns

  

## 9 Limits of the constructions

[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md)
builds model sets for every \\n \ge 3\\, but it computes windows,
densities and Bragg peaks only for \\n = 4\\ and \\n = 5\\, whose
internal spaces are a plane and a stack of planes; for other \\n\\ the
internal space has dimension \\n - 2\\, and the returned internal
coordinates are the projection onto one plane of it, spanned by the star
\\(\cos m\theta_j, \sin m\theta_j)\\ with \\m = 2\\ for odd \\n\\ and
\\m = 3\\ for even \\n\\, or the level alone for \\n = 3\\. The level
frequencies, the densities and the vertex windows above are measured on
finite discs, so they agree with the window only up to the boundary of
the disc; the binomial standard error and the fitted decay of the error
give the scale of that agreement, and neither is a proof.
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
truncates the dense set of peaks at an intensity, and a peak below the
truncation still exists. Finally, the diffraction of a mosaic depends on
the points chosen to represent it: the centroids of the pajarita tiles
give a honeycomb, while the vertices or the sampled outlines of the same
tiling would give other intensities on the same dual lattice.

``` r
# A Penrose vertex set, its window slices, its Bragg peaks and the diffraction of a patch.
cp <- cut_project(5, radius = 20)
summary(cp)
plot(cp)
pk <- bragg_peaks(cp, k_max = 14, min_intensity = 1e-4)
summary(pk)
plot(pk)
plot(diffraction(cp, k_max = 14, resolution = 301))
```

  

## References

**\[1\]** Shechtman, D., Blech, I., Gratias, D. and Cahn, J. W. (1984).
Metallic phase with long-range orientational order and no translational
symmetry. *Physical Review Letters*, 53(20), 1951-1953.
[doi:10.1103/PhysRevLett.53.1951](https://doi.org/10.1103/PhysRevLett.53.1951)

**\[2\]** Levine, D. and Steinhardt, P. J. (1984). Quasicrystals: a new
class of ordered structures. *Physical Review Letters*, 53(26),
2477-2480.
[doi:10.1103/PhysRevLett.53.2477](https://doi.org/10.1103/PhysRevLett.53.2477)

**\[3\]** Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and
quasi-crystalline tilings in medieval Islamic architecture. *Science*,
315(5815), 1106-1110.
[doi:10.1126/science.1135491](https://doi.org/10.1126/science.1135491)

**\[4\]** Makovicky, E. (2007). Comment on “Decagonal and
quasi-crystalline tilings in medieval Islamic architecture”. *Science*,
318(5855), 1383.
[doi:10.1126/science.1146262](https://doi.org/10.1126/science.1146262)

**\[5\]** Cromwell, P. R. (2009). The search for quasi-periodicity in
Islamic 5-fold ornament. *The Mathematical Intelligencer*, 31(1), 36-56.
[doi:10.1007/s00283-008-9018-6](https://doi.org/10.1007/s00283-008-9018-6)

**\[6\]** Penrose, R. (1979). Pentaplexity: a class of non-periodic
tilings of the plane. *The Mathematical Intelligencer*, 2(1), 32-37.
[doi:10.1007/BF03024384](https://doi.org/10.1007/BF03024384)

**\[7\]** Ammann, R., Grünbaum, B. and Shephard, G. C. (1992). Aperiodic
tiles. *Discrete and Computational Geometry*, 8(1), 1-25.
[doi:10.1007/BF02293033](https://doi.org/10.1007/BF02293033)

**\[8\]** de Bruijn, N. G. (1981). Algebraic theory of Penrose’s
non-periodic tilings of the plane. I. *Indagationes Mathematicae
(Proceedings)*, 84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258(81)90016-0)

**\[9\]** Duneau, M. and Katz, A. (1985). Quasiperiodic patterns.
*Physical Review Letters*, 54(25), 2688-2691.
[doi:10.1103/PhysRevLett.54.2688](https://doi.org/10.1103/PhysRevLett.54.2688)

**\[10\]** Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

**\[11\]** Morse, M. and Hedlund, G. A. (1940). Symbolic dynamics II.
Sturmian trajectories. *American Journal of Mathematics*, 62(1), 1-42.
[doi:10.2307/2371431](https://doi.org/10.2307/2371431)

**\[12\]** Lothaire, M. (2002). *Algebraic Combinatorics on Words*.
Cambridge University Press.
[doi:10.1017/CBO9781107326019](https://doi.org/10.1017/CBO9781107326019)

**\[13\]** Gähler, F. and Rhyner, J. (1986). Equivalence of the
generalised grid and projection methods for the construction of
quasiperiodic tilings. *Journal of Physics A: Mathematical and General*,
19(2), 267-277.
[doi:10.1088/0305-4470/19/2/020](https://doi.org/10.1088/0305-4470/19/2/020)

**\[14\]** Hof, A. (1995). On diffraction by aperiodic structures.
*Communications in Mathematical Physics*, 169(1), 25-43.
[doi:10.1007/BF02101595](https://doi.org/10.1007/BF02101595)

**\[15\]** Fincke, U. and Pohst, M. (1985). Improved methods for
calculating vectors of short length in a lattice, including a complexity
analysis. *Mathematics of Computation*, 44(170), 463-471.
[doi:10.1090/S0025-5718-1985-0777278-8](https://doi.org/10.1090/S0025-5718-1985-0777278-8)
