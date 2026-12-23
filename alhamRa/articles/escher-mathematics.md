# Mathematics in the manner of Escher

  

## 1 Escher and the Alhambra

Maurits Cornelis Escher (1898-1972) visited the Alhambra twice. During a
year of travel through Italy and Spain he visited the palace on 19 and
20 October 1922 and copied a section of wall tiling in watercolour and
ink, a copy dated 20 October (Escher in Het Paleis [\[1\]](#ref1);
Schattschneider [\[2\]](#ref2)). In May 1936 he returned for three days
with his wife Jetta; the two made careful colour sketches of many of the
majolica tilings, and they drew in the Mezquita of Córdoba as well
[\[1\]](#ref1), [\[2\]](#ref2). Schattschneider dates from this second
visit the change that replaced his landscapes with “mindscapes”
[\[2\]](#ref2), although Escher had drawn periodic patterns in 1920 and
1921 and named his move from Italy as a second cause (Hofstadter
[\[3\]](#ref3)). He admired the Moorish tile makers and wondered why
they “never, as far as I know, went beyond abstract motifs to
recognizable representation” (Escher in 1957, quoted by Abas
[\[4\]](#ref4)); the animals with which he filled the plane are his
answer to that question.

The route from the sketches to the mathematics passed through
crystallography. In October 1937 his half-brother Berend, a professor of
geology at Leiden, sent him a list of ten papers from the *Zeitschrift
für Kristallographie*, of which Escher used two: Haag’s definition of a
regular division of the plane [\[5\]](#ref5), which he amended by
dropping convexity and allowing any tile shape, and Pólya’s chart of the
seventeen plane symmetry groups [\[6\]](#ref6), whose seventeen tilings
he redrew in a copybook [\[2\]](#ref2). From 1937 to 1941 he carried out
what Schattschneider calls “a methodical investigation that can only be
termed mathematical research”, recorded in a notebook of 1941 and 1942
that classifies tilings by congruent asymmetric tiles by the way in
which each tile is related to its neighbours [\[2\]](#ref2),
[\[7\]](#ref7). When Heesch sent him the classification of the 28 types
of such tiles (Heesch and Kienzle [\[8\]](#ref8)), the information “came
more than twenty years after his own discoveries of all but one of those
twenty-eight types” [\[2\]](#ref2).

This article takes four of Escher’s subjects (the regular division of
the plane by recognisable figures, the gradual metamorphosis of one tile
into another, the hyperbolic Circle Limit prints and the self-similar
Print Gallery) and one subject adjacent to his work, the lozenge tilings
read by the eye as stacks of cubes, and for each it states the
mathematics, builds the object with `alhamRa`, and checks the
construction against a closed form or a published value. Escher’s works
are protected by copyright until the end of 2042 in the European Union,
seventy years after the end of the year of his death (Directive
2006/116/EC [\[9\]](#ref9)), and the M. C. Escher Company requires
permission for any reproduction [\[10\]](#ref10). No work of Escher is
reproduced here: the fish and the bird are outlines drawn for this
package, and every figure is computed from the constructions described
in the text.

  

## 2 Isohedral tiles

Escher’s regular divisions are, in modern terms, isohedral tilings:
tilings by congruent copies of one tile \\T\\ whose symmetry group \\G\\
acts transitively on the tiles. Grünbaum and Shephard [\[11\]](#ref11),
[\[12\]](#ref12) classified them into 93 types, IH1 to IH93, of which 81
are realised by unmarked tiles; a type fixes the number of tiling
vertices of \\T\\, the way in which \\G\\ relates the edges of \\T\\,
and the symmetry group of the tiling for a tile in general position.
Heesch’s 28 types classify, more coarsely than the IH list, the
asymmetric tiles that tile in this way without reflections in the
tiling, and Escher’s notebook reaches all but one of them
[\[2\]](#ref2), [\[8\]](#ref8). The article on single-tile Nasrid
mosaics applies the same classification to the tiles of the Alhambra;
this article uses it in the opposite direction, starting from a figure
and asking for a tile.

`alhamRa` parametrises every unmarked type as in Kaplan’s Tactile
library [\[13\]](#ref13), [\[14\]](#ref14): the tiling vertices \\v_1,
\dots, v_r\\ of the prototile are affine functions of a parameter vector
\\\theta\\, and each edge of \\T\\ belongs to a class of shape I
(straight, on a mirror), U (symmetric under the reflection in its
perpendicular bisector), S (symmetric under the half-turn about its
midpoint) or J (free), and is the image under an isometry of the
canonical path of its class, drawn from 0 to 1 in its own frame. A tile
is therefore a point \\(\theta, w)\\ formed by the parameters and one
canonical path \\w\\ per edge class, and every such point tiles the
plane.

  

## 3 Escherization

Kaplan and Salesin [\[15\]](#ref15) posed the problem of Escherization:
given a closed figure in the plane, find a figure similar to it that
tiles the plane. Their solution optimised over the isohedral
parametrisation with the turning-function metric of Arkin et
al. [\[16\]](#ref16) and simulated annealing.
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)
keeps the parametrisation and replaces the metric by the squared
distance between corresponding samples, which admits a closed-form
update of the edge paths. The target is translated to its centroid and
scaled to unit area, and its outline is sampled by arc length from a
starting offset, each tiling edge receiving a share of the perimeter
proportional to its chord. For a type with vertices \\v_k(\theta)\\ and
a similarity \\z \mapsto az + b\\, edge \\k\\ maps the canonical path
\\w\\ of its class \\s(k)\\ to \\a v_k + b + d_k \rho_k(w)\\, where
\\d_k\\ is the chord of the edge and \\\rho_k\\ an isometry of the
plane, and the residual of class \\s\\ is \\ \sum\_{k:\\ s(k) = s}
\|d_k\|^2 \sum\_{i} \left\| w\_{i} - \rho_k^{-1}\\\left(\frac{T\_{k,i} -
a v_k - b}{d_k}\right) \right\|^2 , \\ where \\T\_{k,i}\\ is sample
\\i\\ of the target assigned to edge \\k\\. The weighted mean of the
pulled-back samples minimises it, and the symmetry of the class is then
imposed by orthogonal projection onto the symmetric paths, which is
exact because each term is isotropic. A smoothing weight \\\mu \ge 0\\,
the argument `smooth`, replaces the mean \\\hat w\\ by \\(I + \mu D^\top
D)^{-1} \hat w\\, where \\D\\ takes second differences with the ends of
the path fixed. The parameters, the similarity and the starting offset
are found by screening every type, the mirror image of the target and a
set of offsets, followed by Nelder-Mead refinement of the best
configurations. The error reported is the residual divided by the
scatter of the samples, so it does not depend on the scale.

The method is checked first on a figure whose answer is known. The
pajarita of the Alhambra is a tile of type IH90, and the error of its
fit must vanish as the sampling is refined; the fish and the bird are
then fitted with the full search over the 81 types.

``` r
motifs <- list(fish = escher_motif("fish"), bird = escher_motif("bird"))
fits <- lapply(motifs, escherize)
known <- lapply(c(21, 41, 81), function(n) escherize(escher_motif("pajarita"), n = n))
convergence <- data.frame(samples = c(21, 41, 81), type = vapply(known, function(f) f$type, 1L),
                          error = vapply(known, function(f) f$error, 1))
# IH88 (edges J, J, S) contains the S-edged tiles of IH90 as a special case.
nested <- c(IH90 = escherize(escher_motif("pajarita"), n = 81, types = 90)$error,
            IH88 = escherize(escher_motif("pajarita"), n = 81, types = 88)$error)
fit_tab <- data.frame(motif = c("Fish", "Bird"), type = paste0("IH", vapply(fits, function(f) f$type, 1L)),
                      mirror = ifelse(vapply(fits, function(f) f$mirror, TRUE), "Yes", "No"),
                      error = vapply(fits, function(f) f$error, 1),
                      runner_up = vapply(fits, function(f) paste0("IH", f$ranking$type[f$ranking$type != f$type][1]), ""))
knitr::kable(transform(convergence, error = formatC(error, format = "e", digits = 1)),
             col.names = c("Samples per edge", "Type found", "Error"),
             caption = "Escherization of the pajarita against the number of samples")
```

| Samples per edge | Type found | Error   |
|-----------------:|-----------:|:--------|
|               21 |         90 | 7.2e-05 |
|               41 |         90 | 2.1e-06 |
|               81 |         88 | 6.0e-08 |

Escherization of the pajarita against the number of samples

``` r
knitr::kable(transform(fit_tab, error = formatC(error, format = "e", digits = 1)), row.names = FALSE,
             col.names = c("Motif", "Type", "Mirror image", "Error", "Best other type"),
             caption = "Escherization of the fish and the bird over the 81 types")
```

| Motif | Type | Mirror image | Error   | Best other type |
|:------|:-----|:-------------|:--------|:----------------|
| Fish  | IH27 | Yes          | 5.0e-03 | IH6             |
| Bird  | IH7  | No           | 1.6e-02 | IH21            |

Escherization of the fish and the bird over the 81 types

The search returns a type of group \\p6\\ on the triangle at every
sampling: IH90, whose three edges have shape S, at 21 and 41 samples,
and at 81 samples IH88, whose edges of shapes J, J and S include those
of IH90 as a special case, so that the two fits tie (errors \\6.026424
\times 10^{-8}\\ and \\6.026427 \times 10^{-8}\\). The error falls from
\\7.2 \times 10^{-5}\\ to \\2.1 \times 10^{-6}\\ and \\6 \times
10^{-8}\\ as the samples per edge go from 21 to 41 and 81, by a factor
of about 34 at each doubling, as expected when the only discrepancy is
the discretisation of a tile that is exact. The fish and the bird are
not tiles of any type found by the search, and their fits keep errors of
\\5 \times 10^{-3}\\ and \\1.6 \times 10^{-2}\\; the best other types
(IH6 and IH21) come close, and a user who prefers one of them for its
symmetry restricts the search with `types`.

Every fitted tile tiles the plane by construction, and the claim is
checked directly: points drawn at random in the central part of the
tiling are each covered by exactly one tile.

``` r
tilings <- lapply(fits, escher_tiling, insets = 2)
cover <- vapply(tilings, function(t) {
  set.seed(5)
  c0 <- colMeans(t$coords[, c("x", "y")]); u <- 1.5
  px <- c0[1] + runif(400, -u, u); py <- c0[2] + runif(400, -u, u)
  cnt <- integer(400)
  for (id in unique(t$coords$id)) {
    d <- t$coords[t$coords$id == id, ]
    cnt <- cnt + alhamRa:::.points_in_polygon(px, py, cbind(d$x, d$y))
  }
  c(points = 400, covered_once = sum(cnt == 1L))
}, numeric(2))
cover
#>              fish bird
#> points        400  400
#> covered_once  400  400
```

``` r
panels <- list(
  quiet_plot(tilings$fish, palette = "tessellation", linewidth = 0.45) +
    labs(title = "Fish", subtitle = paste0("Isohedral type IH", fits$fish$type)) + panel_theme,
  quiet_plot(tilings$bird, palette = "square_limit", linewidth = 0.45) +
    labs(title = "Bird", subtitle = paste0("Isohedral type IH", fits$bird$type)) + panel_theme)
patchwork::wrap_plots(panels, ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(paste("Original outlines fitted by escherize() over the 81 unmarked isohedral types and",
                           "laid by escher_tiling() with two inset contours; fish in the tessellation palette,",
                           "bird in the square_limit palette.")),
    theme = caption_theme)
```

![Escherized fish and bird
tilings](figure/escher-mathematics/escher-plate-1.png)

Escherized fish and bird tilings

  

## 4 Metamorphosis strips

The metamorphosis prints that Escher began with *Metamorphosis I* in the
spring of 1937 [\[2\]](#ref2) change one figure gradually into another
across the sheet. For a single isohedral tiling the change admits an
exact form. Let edge \\k\\ of the prototile have the straight chord
\\S_k(s) = p_k + (q_k - p_k)s\\ and the deformed shape \\D_k(s)\\, \\0
\le s \le 1\\, and let tile \\j\\ be placed by the affine map \\A_j\\.
[`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md)
draws the edge in tile \\j\\ as \\ A_j\big(S_k + \tau (D_k - S_k)\big),
\qquad \tau = \phi\big(\langle A_j((p_k + q_k)/2),\\ u \rangle\big), \\
where \\u\\ is the direction of the strip and \\\phi\\ a smooth step
from 0 to 1 between two positions along it. The deformation \\\tau\\ is
evaluated at the midpoint of the chord in the plane, so two tiles that
share an edge see the same chord and the same \\\tau\\; the shared edge
matches at \\\tau = 0\\, where it is a common chord, and at \\\tau =
1\\, where the tiling is isohedral, and because \\A_j\\ is affine it
matches at every \\\tau\\ between. The tiling vertices do not move, and
the strip is an exact tiling throughout.

``` r
strip <- escher_metamorphosis(fits$fish, length = 14, height = 3.2)
share <- segment_sharing(strip, digits = 7)
polys <- lapply(split(strip$coords, strip$coords$id), function(q) list(x = q$x, y = q$y))
uni <- polys[1]
for (k in 2:length(polys)) uni <- polyclip::polyclip(uni, polys[k], op = "union")
area_union <- sum(vapply(uni, function(q) alhamRa:::.signed_area(complex(real = q$x, imaginary = q$y)), 0))
area_sum <- sum(vapply(polys, function(q) abs(alhamRa:::.signed_area(complex(real = q$x, imaginary = q$y))), 0))
c(tiles = nrow(strip$tiles), segments_in_three_or_more_tiles = sum(lengths(share) > 2L),
  relative_area_excess = (area_sum - area_union) / area_union,
  tau_min = min(strip$tiles$lambda), tau_max = max(strip$tiles$lambda))
#>                           tiles segments_in_three_or_more_tiles            relative_area_excess 
#>                     7.40000e+01                     0.00000e+00                     6.38396e-08 
#>                         tau_min                         tau_max 
#>                     0.00000e+00                     1.00000e+00
```

Across the 74 tiles of the strip, no edge segment is shared by more than
two tiles, and the sum of the tile areas exceeds the area of their union
by a relative \\6 \times 10^{-8}\\, the rounding of the integer grid on
which `polyclip` computes the union; the tiles therefore neither overlap
nor leave gaps, and \\\tau\\ runs from 0 to 1.

``` r
quiet_plot(strip, palette = "metamorphosis", linewidth = 0.4) +
  labs(caption = wrap90(paste("The plain polygon of the isohedral type on the left becomes the escherized fish on",
                              "the right; escher_metamorphosis(), metamorphosis palette."))) +
  caption_theme
```

![Metamorphosis strip of the fish
tile](figure/escher-mathematics/metamorphosis-plot-1.png)

Metamorphosis strip of the fish tile

  

## 5 Hyperbolic tilings

Coxeter’s article of 1957 on crystal symmetry and its generalisations
contained a figure of a tiling of the Poincaré disk that, in Escher’s
words, “gave me quite a shock”; from it Escher reconstructed enough of
the geometry to cut *Circle Limit I* in 1958, and Coxeter’s answer to
his question about other systems was “Yes, infinitely many!”
[\[2\]](#ref2). The Poincaré disk \\\mathbb{D} = \\z : \|z\| \< 1\\\\
with the metric \\ds = 2\|dz\|/(1 - \|z\|^2)\\ is a model of the
hyperbolic plane of curvature \\-1\\, its area element is
\\4\\dx\\dy/(1 - \|z\|^2)^2\\, and its orientation-preserving isometries
are the Möbius maps of \\\mathbb{D}\\ onto itself. The regular tiling
\\\\p, q\\\\ by regular \\p\\-gons with \\q\\ at each vertex exists when
\\(p - 2)(q - 2) \> 4\\, and by the Gauss-Bonnet theorem each \\p\\-gon,
with interior angles \\2\pi/q\\, has area \\(p - 2)\pi - 2\pi p / q\\.

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
builds \\\\p, q\\\\ from the rotation of order \\p\\ about the centre of
the disk and the half-turn about the midpoint of an edge, enumerates the
tiles by breadth-first search over the generated group, and colours them
through a permutation representation of the group on the colours, so
that every orientation-preserving symmetry of the uncoloured tiling
permutes the colour classes. Each edge is mapped onto itself by the
half-turn about its midpoint, so a bent edge must be a centrally
symmetric curve: the geodesic, mapped to a diameter with its ends at \\t
= \pm 1\\, is displaced along its normal by the odd function \\f(t) =
\sum_k c_k \sin(k \pi t)\\, and the argument `slide` adds a tangential
displacement of the same form.

``` r
h64 <- hyperbolic_tiling(6, 4, bend = 0, colours = 2, min_size = 0.01)
area64 <- disc_area(h64$meta$outline)
pr64 <- adjacent_pairs(h64)
h64b <- hyperbolic_tiling(6, 4, bend = c(0.25, 0.08), colours = 2, min_size = 0.003)
h54 <- hyperbolic_tiling(5, 4, bend = c(0.22, -0.06), slide = 0.1, colours = 2, min_size = 0.003)
c(area_central_hexagon = area64, gauss_bonnet = (6 - 2) * pi - 2 * pi * 6 / 4,
  adjacent_pairs = nrow(pr64),
  same_colour_neighbours = sum(h64$tiles$colour[pr64[, 1]] == h64$tiles$colour[pr64[, 2]]),
  bent_segments_in_three_or_more_tiles = sum(lengths(segment_sharing(h64b)) > 2L))
#>                 area_central_hexagon                         gauss_bonnet 
#>                             3.141743                             3.141593 
#>                       adjacent_pairs               same_colour_neighbours 
#>                           306.000000                             0.000000 
#> bent_segments_in_three_or_more_tiles 
#>                             0.000000
```

The central hexagon of \\\\6, 4\\\\ has area 3.1417 by numerical
integration of the area element, against the Gauss-Bonnet value \\\pi\\,
a relative difference of \\5 \times 10^{-5}\\, of the order expected of
the midpoint rule on a 1200 by 1200 grid whose cells cut the edges of
the polygon; none of the 306 pairs of adjacent tiles share a colour, and
no segment of the bent tiling is shared by more than two tiles.

``` r
panels <- list(
  quiet_plot(h64b, palette = "hyperbolic", linewidth = 0.5) +
    labs(title = "{6, 4}", subtitle = "Bend coefficients 0.25 and 0.08") + panel_theme,
  quiet_plot(h54, palette = "woodcut", linewidth = 0.5) +
    labs(title = "{5, 4}", subtitle = "Bend 0.22 and -0.06, slide 0.1") + panel_theme)
patchwork::wrap_plots(panels, ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(paste("Two-coloured regular tilings with edges displaced along their normals;",
                           "hyperbolic_tiling(), hyperbolic and woodcut palettes.")),
    theme = caption_theme)
```

![Bent tilings of the Poincaré
disk](figure/escher-mathematics/hyperbolic-plot-1.png)

Bent tilings of the Poincaré disk

  

## 6 Circle Limit tilings

*Circle Limit III*, a woodcut of December 1959 in yellow, green, blue,
brown and black printed from five blocks (Escher in Het Paleis
[\[17\]](#ref17)), differs from the other Circle Limit prints in two
respects that Coxeter analysed [\[18\]](#ref18), [\[19\]](#ref19): it
uses four colours besides black and white, and its fish swim along white
arcs that are not geodesics but equidistant curves, which meet the
boundary circle at an angle of almost exactly 80 degrees. Dunham
describes the symmetry: four fish meet at the right fin tips, three at
the left fin tips and three at the noses [\[20\]](#ref20),
[\[21\]](#ref21), so that, ignoring colour, the orientation-preserving
group is generated by rotations of orders 4, 3 and 3, the rotation group
of the hyperbolic triangle with angles \\\pi/4\\, \\\pi/3\\ and
\\\pi/3\\.

`circle_limit_tiling(l, m, n)` builds the rotation group of the triangle
with angles \\\pi/l\\, \\\pi/m\\, \\\pi/n\\, for \\1/l + 1/m + 1/n \<
1\\. With vertex \\A\\ at the origin, \\B\\ on the positive real axis
and \\C\\ at argument \\\pi/l\\, the sides follow from the hyperbolic
law of cosines for angles, and the counterclockwise rotations \\R_A,
R_B, R_C\\ by twice the angles satisfy \\R_A R_B R_C = 1\\. The tile is
the hexagon \\A V_1 B V_2 C V_3\\ with \\V_2 = R_B^{-1} V_1\\ and \\V_3
= R_C^{-1} V_2\\, of area \\2(\pi - \pi/l - \pi/m - \pi/n)\\, twice the
triangle, so three of its edges may be bent freely and determine the
other three. The map \\T = R_A R_B^2\\ is a hyperbolic translation, and
the arc through \\B\\ is the equidistant curve of its axis that passes
through \\B\\; three such arcs cross at every image of \\B\\. Coxeter
showed that for \\(4, 3, 3)\\ the arcs meet the boundary at the angle
\\\omega\\ with \\ \cos \omega = \sinh\\\left(\tfrac{1}{4} \log 2\right)
= \frac{2^{1/4} - 2^{-1/4}}{2}, \qquad \omega \approx 79.97^\circ , \\
which he obtained once by hyperbolic trigonometry [\[18\]](#ref18) and
once by Euclidean geometry in the disk [\[19\]](#ref19). Dunham extended
the computation to the family in which \\p\\ fish meet at the right fin
tips and three at each of the other centres, obtaining \\\cos \omega =
\frac{1}{2}\big(1 - 3/(4 \cos^2(\pi/(2p)))\big)^{1/2}\\, which tends to
\\\frac{1}{4}\\ as \\p \to \infty\\ [\[21\]](#ref21). The package
computes \\\omega\\ from the group alone, as the angle at which the
circle through the two fixed points of \\T\\ and the point \\B\\ meets
the boundary, so both formulas are independent checks.

``` r
cl <- circle_limit_tiling(4, 3, 3, colours = 4, arc_constant = TRUE, min_size = 0.003)
coxeter <- acos(sinh(log(2) / 4)) * 180 / pi
area_hexagon <- disc_area(cl$meta$outline, n = 1500)
pr_cl <- adjacent_pairs(cl)
dunham <- function(p) acos(0.5 * sqrt(1 - 3 / (4 * cos(pi / (2 * p))^2))) * 180 / pi
family <- do.call(rbind, lapply(c(4:8, 12, 24), function(p) {
  g <- circle_limit_tiling(p, 3, 3, colours = 1, bend = list(), min_size = 0.1)
  data.frame(p = p, package = g$meta$rim_angle, closed_form = dunham(p))
}))
family$difference <- family$package - family$closed_form
# Tiles g and gT: the centre of gT is the image of T(reference point) under the map of g.
ctr_cl <- complex(real = cl$tiles$cx, imaginary = cl$tiles$cy)
img_T <- alhamRa:::mobius_apply_cpp(cl$meta$maps, alhamRa:::.mob_apply(cl$meta$arc_translation, mean(cl$meta$outline)))
gT <- vapply(img_T, function(z) { d <- Mod(ctr_cl - z); j <- which.min(d); if (d[j] < 1e-7) j else NA_integer_ }, 1L)
has_gT <- !is.na(gT)
c(rim_angle = cl$meta$rim_angle, coxeter = coxeter, area_hexagon = area_hexagon, pi_over_6 = pi / 6,
  tiles = nrow(cl$tiles), same_colour_neighbours = sum(cl$tiles$colour[pr_cl[, 1]] == cl$tiles$colour[pr_cl[, 2]]),
  pairs_g_gT = sum(has_gT), same_colour_g_gT = sum(cl$tiles$colour[has_gT] == cl$tiles$colour[gT[has_gT]]))
#>              rim_angle                coxeter           area_hexagon              pi_over_6 
#>             79.9704916             79.9704916              0.5236238              0.5235988 
#>                  tiles same_colour_neighbours             pairs_g_gT       same_colour_g_gT 
#>           2112.0000000              0.0000000           1300.0000000           1300.0000000
knitr::kable(transform(family, package = sprintf("%.10f", package), closed_form = sprintf("%.10f", closed_form),
                       difference = formatC(difference, format = "e", digits = 1)),
             col.names = c("Order p", "Angle from the group (degrees)", "Closed form (degrees)", "Difference"),
             caption = "Rim angle of the arcs of the (p, 3, 3) tilings")
```

| Order p | Angle from the group (degrees) | Closed form (degrees) | Difference |
|--------:|:-------------------------------|:----------------------|:-----------|
|       4 | 79.9704915526                  | 79.9704915526         | 1.4e-14    |
|       5 | 78.0737703508                  | 78.0737703508         | -5.7e-14   |
|       6 | 77.2060521487                  | 77.2060521487         | 7.1e-14    |
|       7 | 76.7244242392                  | 76.7244242392         | 2.8e-14    |
|       8 | 76.4264045160                  | 76.4264045160         | 1.1e-13    |
|      12 | 75.9118984487                  | 75.9118984487         | 2.4e-13    |
|      24 | 75.6181058374                  | 75.6181058374         | -6.0e-13   |

Rim angle of the arcs of the (p, 3, 3) tilings

The rim angle computed from the group is 79.970491553 degrees, and
Coxeter’s closed form gives 79.970491553; over the family \\(p, 3, 3)\\
the two computations differ by at most \\6 \times 10^{-13}\\ degrees,
and the angle decreases towards \\\arccos(1/4) \approx 75.5225\\
degrees. The hexagon of \\(4, 3, 3)\\ has area 0.5236, against \\\pi/6
\approx 0.5236\\. In the print, “queues of fishes of each colour are
swimming along white arcs” (Coxeter [\[18\]](#ref18)). The colouring
drawn here comes from a transitive permutation representation of the
group on four colours in which \\T\\ fixes the colour of the central
tile, so the tiles \\g\\ and \\gT\\, which contain consecutive segments
of one arc, have the same colour in 1300 of the 1300 such pairs in the
drawing. Because the tile is a hexagon and not a fish, each segment of
an arc also crosses edges between adjacent tiles, and adjacent tiles
differ in colour: across the 4820 adjacent pairs of the 2112 tiles, no
two neighbours share a colour, so the colour under an arc changes
between its crossings.

``` r
quiet_plot(cl, colours = escher_palette("circle_limit_iii")[1:4], ink = ink, arc_colour = paper,
           linewidth = 0.55) +
  labs(caption = wrap90(paste("Rotation group of the hyperbolic triangle with angles pi/4, pi/3, pi/3; a four-colouring",
                              "invariant under the translation along the equidistant arcs, which meet the boundary at",
                              "79.97 degrees; circle_limit_tiling(), circle_limit_iii palette."))) +
  caption_theme
```

![Circle Limit tiling of the (4, 3, 3)
group](figure/escher-mathematics/circle-limit-plot-1.png)

Circle Limit tiling of the (4, 3, 3) group

  

## 7 Print Gallery

Escher’s lithograph *Print Gallery* (1956) contains a copy of itself,
turned and scaled down, at its centre, and de Smit and Lenstra
[\[22\]](#ref22) found the structure behind it. The straight picture
that Escher drew on his grid is a colouring \\f\\ of the complex plane
with \\f(256 z) = f(z)\\, since the grid expands by a factor of 4 in
each of four steps. Escher’s lithograph is a colouring \\g\\ with
\\g(\gamma w) = g(w)\\ for a complex factor \\\gamma\\, and the two are
related by \\g(w) = f(w^{\alpha})\\ with \\ \alpha = \frac{2\pi i + \log
256}{2\pi i}, \qquad \gamma = \exp\\\left(\frac{2\pi i \log 256}{2\pi
i + \log 256}\right) = \exp(3.1172277221 + 2.7510856371\\ i), \\ so that
the lithograph contains a copy of itself scaled down by \\\|\gamma\|
\approx 22.58\\ and turned clockwise by \\\arg \gamma \approx
157.63^\circ\\ [\[22\]](#ref22). The map \\w \mapsto w^\alpha\\ is
single-valued on the straight picture because \\2\pi i \alpha = \log
256 + 2\pi i\\ is a period of \\F(u) = f(e^u)\\, whose periods are
\\\log 256\\ and \\2\pi i\\.

[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)
builds the straight picture from any image and a scale \\r \> 1\\,
pasting the copy through a hole when one is given, and applies the twist
with \\\log r\\ in place of \\\log 256\\. In the returned object, the
field `gamma` holds the exponent \\\alpha\\ and the field `similarity`
holds the factor \\\gamma\\. The first check compares both with the
values of de Smit and Lenstra for \\r = 256\\.

``` r
probe <- droste(array(0.5, c(40, 40, 3)), scale = 256, twist = TRUE, width = 32, height = 32)
published <- c(alpha_im = -0.8825424006, log_gamma_re = 3.1172277221, log_gamma_im = 2.7510856371,
               modulus = 22.5836845286, argument = 157.6255960832)
computed <- c(alpha_im = Im(probe$gamma), log_gamma_re = Re(log(probe$similarity)),
              log_gamma_im = Im(log(probe$similarity)), modulus = Mod(probe$similarity),
              argument = Arg(probe$similarity) * 180 / pi)
rbind(published, computed, difference = computed - published)
#>                 alpha_im  log_gamma_re  log_gamma_im      modulus     argument
#> published  -8.825424e-01  3.117228e+00  2.751086e+00 2.258368e+01 1.576256e+02
#> computed   -8.825424e-01  3.117228e+00  2.751086e+00 2.258368e+01 1.576256e+02
#> difference -1.060640e-11 -4.647838e-11 -2.895328e-11 1.849543e-11 3.032596e-11
```

The computed constants agree with the published ones to their ten
printed decimals, the largest difference being \\5 \times 10^{-11}\\.
The scene of the second check is built from the package itself: a square
wall of pajaritas with a framed window at its centre, through which the
copy is seen; outside the window enlarged four times about the centre,
the straight picture shows the next level of copies, so its outer band
is the frame of that level. The twisted picture must satisfy its
self-similarity pixel by pixel.
[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)
measures \\w\\ in image coordinates, with the second axis pointing down,
so in the usual orientation of the page the similarity is \\w \mapsto
\bar\gamma w\\ and the copy turns counterclockwise, the mirror image of
the sense of the lithograph; the comparison below is made in page
coordinates.

``` r
wall <- nasrid_mosaic("pajarita", window = 6, colouring = "historical")
wall_plot <- quiet_plot(wall, linewidth = 0.4) + theme(plot.margin = margin(0, 0, 0, 0))
png_file <- tempfile(fileext = ".png")
ragg::agg_png(png_file, width = 1800, height = 1800, units = "px", background = "#F2EDE1")
print(wall_plot)
invisible(grDevices::dev.off())
scene <- png::readPNG(png_file)[, , 1:3]
xs <- (seq_len(dim(scene)[2]) - 0.5) / dim(scene)[2]; ys <- (seq_len(dim(scene)[1]) - 0.5) / dim(scene)[1]
half_hole <- 0.11; half_frame <- 0.135
frame <- outer(abs(ys - 0.5) <= half_frame, abs(xs - 0.5) <= half_frame) &
  !outer(abs(ys - 0.5) <= half_hole, abs(xs - 0.5) <= half_hole)
for (k in 1:3) { a <- scene[, , k]; a[frame] <- c(0.35, 0.23, 0.13)[k]; scene[, , k] <- a }
hole <- cbind(x = 0.5 + half_hole * c(-1, 1, 1, -1), y = 0.5 + half_hole * c(-1, -1, 1, 1))
straight <- droste(scene, scale = 4, hole = hole, twist = FALSE, width = 700, height = 700, antialias = 2)
twisted <- droste(scene, scale = 4, hole = hole, twist = TRUE, width = 700, height = 700, antialias = 2)
# Colour at a point w of the page, measured from the centre with the second axis up.
colour_at <- function(img, z) {
  H <- dim(img)[1]; W <- dim(img)[2]
  P <- cbind(pmin(pmax(round(H / 2 - Im(z) + 0.5), 1), H), pmin(pmax(round(W / 2 + Re(z) + 0.5), 1), W))
  sapply(1:3, function(k) img[, , k][P])
}
set.seed(1)
w <- complex(modulus = runif(4000, 15, 85), argument = runif(4000, 0, 2 * pi))
lam <- twisted$similarity
self_similarity <- c(
  straight_scale_4 = mean(abs(colour_at(straight$image, w) - colour_at(straight$image, 4 * w))),
  twisted_conj_gamma = mean(abs(colour_at(twisted$image, w) - colour_at(twisted$image, Conj(lam) * w))),
  twisted_gamma = mean(abs(colour_at(twisted$image, w) - colour_at(twisted$image, lam * w))),
  twisted_random_turn = mean(abs(colour_at(twisted$image, w) -
                                   colour_at(twisted$image, w * exp(1i * runif(4000, 0.5, 2 * pi - 0.5))))))
c(modulus = Mod(lam), argument_degrees = Arg(lam) * 180 / pi)
#>          modulus argument_degrees 
#>         3.750699        16.711316
round(self_similarity, 3)
#>    straight_scale_4  twisted_conj_gamma       twisted_gamma twisted_random_turn 
#>               0.042               0.040               0.319               0.326
```

For \\r = 4\\ the twisted picture repeats under a similarity of ratio
3.7507 and angle 16.711 degrees. The mean absolute difference of the
colour channels between \\w\\ and its image is 0.040 under \\w \mapsto
\bar\gamma w\\, close to the 0.042 of the straight picture under \\w
\mapsto 4w\\ (residuals that likely come from rounding to the pixel grid
at colour edges), whereas it is 0.319 under \\w \mapsto \gamma w\\ and
0.326 under random turns; the twisted picture obeys the conjugated
similarity and not \\w \mapsto \gamma w\\.

``` r
grid::grid.newpage()
grid::grid.rect(gp = grid::gpar(fill = paper, col = NA))
lay <- grid::grid.layout(2, 2, heights = grid::unit(c(1, 0.12), c("null", "null")))
grid::pushViewport(grid::viewport(layout = lay))
for (k in 1:2) {
  grid::pushViewport(grid::viewport(layout.pos.row = 1, layout.pos.col = k))
  grid::grid.raster(list(straight, twisted)[[k]]$image, width = grid::unit(0.94, "snpc"))
  grid::popViewport()
}
grid::pushViewport(grid::viewport(layout.pos.row = 2, layout.pos.col = 1:2))
grid::grid.text(wrap90(paste("Left, the straight picture with a copy at scale 1/4 seen through the window;",
                             "right, the same picture under w -> w^alpha with alpha = (2 pi i + log 4)/(2 pi i);",
                             "droste().")),
                x = 0.02, hjust = 0, gp = grid::gpar(col = "grey40", fontsize = 8))
grid::popViewport(2)
```

![Straight and twisted Droste pictures of a pajarita
wall](figure/escher-mathematics/droste-plot-1.png)

Straight and twisted Droste pictures of a pajarita wall

  

## 8 Conformal spirals

The map behind the Print Gallery applies to tilings as well as to
pictures. Kaplan [\[23\]](#ref23) explains Escher’s spiral prints
through the complex exponential, which takes a horizontal strip of
height \\2\pi\\ onto the punctured plane, vertical lines to circles,
horizontal lines to rays and oblique lines to logarithmic spirals.
[`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md)
takes a periodic tiling with lattice vector \\L = m t_1 + n t_2\\ to the
punctured plane by \\w = \exp(s z)\\ with \\s = 2\pi i / L\\, which
closes up after one turn because \\\exp(s(z + L)) = \exp(s z)\\. Every
other lattice translation \\M\\ becomes the spiral similarity \\w
\mapsto e^{sM} w\\, and if \\M\\ is not parallel to \\L\\ the tiles
spiral towards the origin. The map is conformal with \\\|dw/dz\| =
\|s\|\\\|w\|\\, so a tile of area \\A\\ near \\w\\ is scaled in area by
\\\|s\|^2 \|w\|^2\\, and the band \\\kappa_1 \le \log\|w\| \< \kappa_2\\
contains \\(\kappa_2 - \kappa_1)\\ 2\pi / (\|s\|^2 A)\\ tiles; the count
is checked on the escherized fish.

``` r
p_fish <- fits$fish$prototile
spiral_density <- do.call(rbind, lapply(list(c(4, 1), c(6, 1), c(9, 2)), function(wr) {
  sp <- conformal_tiling(fits$fish, wrap = wr, radii = c(0.01, 1), h = 0.02)
  L <- wr[1] * p_fish$t1 + wr[2] * p_fish$t2
  cz <- complex(real = tapply(sp$coords$x, sp$coords$id, mean), imaginary = tapply(sp$coords$y, sp$coords$id, mean))
  a1 <- log(0.05); a2 <- log(0.5)
  data.frame(wrap = paste0("(", wr[1], ", ", wr[2], ")"), observed = sum(log(Mod(cz)) >= a1 & log(Mod(cz)) < a2),
             expected = (a2 - a1) * 2 * pi / (p_fish$area * (2 * pi / Mod(L))^2))
}))
spiral_density$relative_error <- spiral_density$observed / spiral_density$expected - 1
knitr::kable(transform(spiral_density, expected = round(expected, 1), relative_error = round(relative_error, 3)),
             col.names = c("Wrapped vector (m, n)", "Tiles observed", "Tiles expected", "Relative difference"),
             caption = "Tiles in the band 0.05 to 0.5 of the conformal spirals")
```

| Wrapped vector (m, n) | Tiles observed | Tiles expected | Relative difference |
|:----------------------|---------------:|---------------:|--------------------:|
| (4, 1)                |             20 |           18.7 |               0.071 |
| (6, 1)                |             39 |           39.4 |              -0.011 |
| (9, 2)                |             92 |           92.3 |              -0.003 |

Tiles in the band 0.05 to 0.5 of the conformal spirals

``` r
spiral <- conformal_tiling(fits$fish, wrap = c(6, 1), radii = c(0.003, 1))
```

The counts of tiles whose centres fall in the band \\0.05 \le \|w\| \<
0.5\\ differ from the expected numbers by at most 1.3 tiles, a
difference that likely comes from the tiles that straddle the edges of
the band and that is 7.1 per cent of the 18.7 tiles expected in the
coarsest spiral.

``` r
quiet_plot(spiral, palette = "whirlpools", linewidth = 0.5) +
  labs(caption = wrap90(paste("The escherized fish tiling under w = exp(2 pi i z / L) with L = 6 t1 + t2,",
                              "between radii 0.003 and 1; conformal_tiling(), whirlpools palette."))) +
  caption_theme
```

![Conformal spiral of the fish
tiling](figure/escher-mathematics/conformal-plot-1.png)

Conformal spiral of the fish tiling

  

## 9 Lozenge tilings

A lozenge tiling of the hexagon with sides \\a, b, c, a, b, c\\ by
rhombi of angles 60 and 120 degrees is read by the eye as a stack of
unit cubes in the corner of an \\a \times b \times c\\ box, and the
reading can reverse into the complementary stack seen from below.
Escher’s *Waterfall* and *Ascending and Descending*, built on ideas from
the Penroses’ paper on impossible objects, rest on the same reading of a
planar drawing as a solid [\[2\]](#ref2), [\[24\]](#ref24). The stacks
are the plane partitions that fit in the box, the \\a \times b\\ arrays
of integers between 0 and \\c\\ that weakly decrease along rows and
columns, and MacMahon’s formula counts them (Cohn, Larsen and Propp
[\[25\]](#ref25); MacMahon [\[26\]](#ref26)): \\ N(a, b, c) =
\prod\_{i=1}^{a} \prod\_{j=1}^{b} \prod\_{k=1}^{c} \frac{i + j + k -
1}{i + j + k - 2} . \\ The weighted count \\\sum\_\pi q^{\|\pi\|}\\,
with \\\|\pi\|\\ the number of cubes, replaces each factor by \\(1 -
q^{i+j+k-1})/(1 - q^{i+j+k-2})\\.
[`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)
samples a tiling exactly, uniformly for \\q = 1\\, by coupling from the
past (Propp and Wilson [\[27\]](#ref27)), and
[`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md)
evaluates the product.

``` r
brute <- function(a, b, c, q = 1) {
  arr <- as.matrix(expand.grid(rep(list(0:c), a * b)))
  ok <- apply(arr, 1, function(v) {
    M <- matrix(v, a, b)
    all(M[-1, , drop = FALSE] <= M[-a, , drop = FALSE]) && all(M[, -1, drop = FALSE] <= M[, -b, drop = FALSE])
  })
  sum(q^rowSums(arr[ok, , drop = FALSE]))
}
boxes <- list(c(1, 1, 1), c(2, 2, 1), c(2, 2, 2), c(2, 3, 2), c(3, 3, 2))
count_tab <- do.call(rbind, lapply(boxes, function(b) data.frame(
  box = paste(b, collapse = " x "), formula = plane_partition_count(b[1], b[2], b[3]),
  enumeration = brute(b[1], b[2], b[3]),
  weighted_formula = plane_partition_count(b[1], b[2], b[3], q = 0.6),
  weighted_enumeration = brute(b[1], b[2], b[3], q = 0.6))))
knitr::kable(transform(count_tab, weighted_formula = round(weighted_formula, 8),
                       weighted_enumeration = round(weighted_enumeration, 8)), row.names = FALSE,
             col.names = c("Box", "Formula", "Enumeration", "Formula, q = 0.6", "Enumeration, q = 0.6"),
             caption = "Plane partitions in a box by formula and by enumeration")
```

| Box       | Formula | Enumeration | Formula, q = 0.6 | Enumeration, q = 0.6 |
|:----------|--------:|------------:|-----------------:|---------------------:|
| 1 x 1 x 1 |       2 |           2 |         1.600000 |             1.600000 |
| 2 x 2 x 1 |       6 |           6 |         2.665600 |             2.665600 |
| 2 x 2 x 2 |      20 |          20 |         4.264438 |             4.264438 |
| 2 x 3 x 2 |      50 |          50 |         5.494402 |             5.494402 |
| 3 x 3 x 2 |     175 |         175 |         7.461124 |             7.461124 |

Plane partitions in a box by formula and by enumeration

``` r
c(N_333 = plane_partition_count(3, 3, 3), log_N_30 = plane_partition_count(30, 30, 30, log = TRUE))
#>    N_333 log_N_30 
#> 980.0000 706.0179
```

The formula and the enumeration agree for every box, unweighted and
weighted, and \\N(3, 3, 3) = 980\\. For a large regular hexagon a
typical tiling freezes near the corners, where one orientation of
lozenge fills each region, and mixes the three orientations in the
middle. Cohn, Larsen and Propp proved that the region in which all three
orientations occur with positive density converges to the interior of
the ellipse inscribed in the hexagon, the inscribed circle when \\a = b
= c\\, and stated as a conjecture that the boundary of the frozen region
lies near that ellipse with high probability [\[25\]](#ref25); the
corresponding theorem for domino tilings of the Aztec diamond, the
arctic circle theorem, is due to Jockusch, Propp and Shor
[\[28\]](#ref28).

``` r
n_hex <- 40
hex <- lozenge_tiling(n_hex, seed = 3)
cz <- data.frame(x = tapply(hex$coords$x, hex$coords$id, mean), y = tapply(hex$coords$y, hex$coords$id, mean))
cz$type <- hex$tiles$type[as.integer(rownames(cz))]
ctr <- c(mean(cz$x), mean(cz$y))
rho <- sqrt((cz$x - ctr[1])^2 + (cz$y - ctr[2])^2) / (n_hex * sqrt(3) / 2)
inner <- prop.table(table(cz$type[rho < 0.5]))
outer_ring <- cz[rho > 1.1, ]
sector <- floor(((atan2(outer_ring$y - ctr[2], outer_ring$x - ctr[1]) + pi) / (2 * pi)) * 6) %% 6
dominance <- tapply(outer_ring$type, sector, function(t) max(table(t)) / length(t))
list(inner_disc_shares = round(inner, 3), corner_sector_dominance = round(dominance, 3))
#> $inner_disc_shares
#> 
#>  left right   top 
#> 0.334 0.339 0.327 
#> 
#> $corner_sector_dominance
#> 0 1 2 3 4 5 
#> 1 1 1 1 1 1
cubes <- lozenge_tiling(30, seed = 2)
```

In a uniform sample of the hexagon of side 40, with distances \\\rho\\
measured from the centre in units of the inradius, the three
orientations take shares of 33, 34, 33 per cent of the lozenges inside
\\\rho \< 0.5\\, while in each of the six sectors outside \\\rho \>
1.1\\ every lozenge has the orientation of its sector; the sample shows
the frozen corners and the mixed disc that the theorem and the
conjecture describe.

``` r
quiet_plot(cubes, colours = c("#F2ECDD", "#9C9483", "#3A3832"), linewidth = 0.15) +
  labs(caption = wrap90(paste("Exact uniform sample by coupling from the past; the corners are frozen and the",
                              "mixed region approaches the inscribed circle; lozenge_tiling()."))) +
  caption_theme
```

![Uniform lozenge tiling of the regular hexagon of side
30](figure/escher-mathematics/lozenge-plot-1.png)

Uniform lozenge tiling of the regular hexagon of side 30

  

## 10 Colour

Escher coloured his tilings by the map-colouring principle, “copies of
the motif that share part of a boundary must be different colors”, and
his symmetries respected the colours: in the language that
crystallographers developed later, his tilings have \\n\\-colour
symmetry, every symmetry of the uncoloured pattern mapping all motifs of
one colour onto motifs of a single colour (Dunham [\[20\]](#ref20)).
Dunham notes that Escher did this work for more than two colours before
the theory existed; the first classification of two-colour groups, by
Woods in 1936, was contemporary with his own investigations, and
crystallographers later turned to Escher’s work for illustrations
(Schattschneider [\[2\]](#ref2); for the theory of colour groups,
Senechal [\[29\]](#ref29)). The colourings of
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
and
[`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md)
are built in the same way: a permutation of the colours is assigned to
each generator of the group, consistently with the relations, so every
element of the group that generates the tiling permutes the colour
classes, and the colouring has colour symmetry with respect to that
group, which is the full symmetry group of the tiling once bent edges
remove the reflections; the argument `distinct` adds the map-colouring
principle, which the checks above confirmed on the tilings drawn.

The hues are documented only by name. No source consulted names the hues
of the numbered periodic drawings, which Schattschneider describes as
map-coloured with watercolours [\[2\]](#ref2), while catalogue captions
and the literature name the inks of several prints.
[`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md)
lists six palettes that follow those names, with their source, besides
five palettes that describe families of hues; the hex values of all of
them were chosen for this package by eye and are not measured from any
print.

``` r
pal <- escher_palettes()
documented <- pal[!is.na(pal$hues), c("name", "hues", "source")]
documented$hues <- sub("^(.)", "\\U\\1", documented$hues, perl = TRUE)
knitr::kable(documented, row.names = FALSE, col.names = c("Palette", "Named hues", "Source of the names"),
             caption = "Palettes that follow the inks named for Escher's prints")
```

| Palette             | Named hues                        | Source of the names                     |
|:--------------------|:----------------------------------|:----------------------------------------|
| circle_limit_ii     | Black, white, red                 | Dunham (2003), p. 292                   |
| circle_limit_iii    | Yellow, green, blue, brown, black | Escher in Het Paleis, catalogue caption |
| smaller_and_smaller | Black, red                        | Escher in Het Paleis, catalogue caption |
| whirlpools          | Red, grey, black                  | Escher in Het Paleis, catalogue caption |
| snakes              | Green, orange, black              | Escher in Het Paleis, catalogue caption |
| square_limit        | Red, blue, white                  | Schattschneider (2010), p. 713          |

Palettes that follow the inks named for Escher’s prints

``` r
sw <- do.call(rbind, lapply(seq_len(nrow(pal)), function(i) {
  cols <- escher_palette(pal$name[i])
  data.frame(palette = pal$name[i], k = seq_along(cols), colour = cols)
}))
sw$palette <- factor(sw$palette, rev(pal$name))
ggplot(sw, aes(k, palette, fill = colour)) +
  # A thin outline keeps the paper-white inks visible on the paper background.
  geom_tile(colour = "grey45", linewidth = 0.25, width = 0.95, height = 0.8) +
  scale_fill_identity() +
  scale_x_continuous(breaks = NULL) +
  labs(x = NULL, y = NULL,
       caption = wrap90(paste("Rows from escher_palette(); the six palettes named after prints follow the inks",
                              "named by their sources, and every hex value is interpretive."))) +
  theme_minimal(base_size = 10) +
  theme(panel.grid = element_blank(), axis.text.y = element_text(colour = ink, family = "mono")) +
  caption_theme
```

![Escher-inspired
palettes](figure/escher-mathematics/palettes-plot-1.png)

Escher-inspired palettes

  

## 11 Limits of the constructions

The constructions reproduce the mathematical structure that the cited
analyses found in Escher’s work, not the works themselves. The Circle
Limit tilings have the group, the arcs and the rim angle of *Circle
Limit III*, but the tile is a bent hexagon and not a fish; the Droste
pictures have the conformal structure of *Print Gallery*, with the
opposite sense of rotation, applied to a scene built from a Nasrid
mosaic; and the escherized tiles are fits of outlines drawn for this
package. The escherization uses a squared distance between corresponding
samples, which differs from the turning-function metric of Kaplan and
Salesin and favours tiles whose edges follow the outline point by point;
its search over 81 types is exhaustive in the types and local in the
parameters, so a different starting offset may find a better fit. The
lozenge statements about the frozen corners are illustrated by one
sample of side 40 and are not a test of the conjecture. The palettes
follow named inks and do not reproduce any colour of a print.

``` r
# Escherize an outline, lay the tiling, spiral it, and draw a Circle Limit tiling.
fit <- escherize(escher_motif("bird"))
plot(escher_tiling(fit, insets = 2), palette = "square_limit")
plot(escher_metamorphosis(fit), palette = "metamorphosis")
plot(conformal_tiling(fit, wrap = c(6, 1)), palette = "whirlpools")
cl <- circle_limit_tiling(4, 3, 3, colours = 4, arc_constant = TRUE)
plot(cl, colours = escher_palette("circle_limit_iii")[1:4], arc_colour = "white")
plot(droste("photo.jpg", scale = 6, hole = my_window))
plot(lozenge_tiling(30))
```

  

## References

**\[1\]** Escher in Het Paleis, The Hague. Wall mosaic in the Alhambra;
Powerful patterns; Timeline.
[escherinhetpaleis.nl](https://www.escherinhetpaleis.nl/escher-today/wall-mosaic-in-the-alhambra/?lang=en),
[patterns](https://escherinhetpaleis.nl/en/about-escher/escher-today/powerful-patterns),
[timeline](https://escherinhetpaleis.nl/about-escher/timeline/?lang=en)

**\[2\]** Schattschneider, D. (2010). The mathematical side of M. C.
Escher. *Notices of the American Mathematical Society*, 57(6), 706-718.
[ams.org](https://www.ams.org/notices/201006/rtx100600706p.pdf)

**\[3\]** Hofstadter, D. R. (2003). Mystery, classicism, elegance: an
endless chase after magic. In D. Schattschneider and M. Emmer (Eds.),
*M. C. Escher’s Legacy: A Centennial Celebration* (pp. 24-51). Springer.
[doi:10.1007/3-540-28849-x](https://doi.org/10.1007/3-540-28849-x)

**\[4\]** Abas, S. J. (2003). Islamic patterns: the spark in Escher’s
genius. In D. Schattschneider and M. Emmer (Eds.), *M. C. Escher’s
Legacy: A Centennial Celebration* (pp. 100-112). Springer.
[doi:10.1007/3-540-28849-x](https://doi.org/10.1007/3-540-28849-x)

**\[5\]** Haag, F. (1923). Die regelmässigen Planteilungen und
Punktsysteme. *Zeitschrift für Kristallographie*, 58, 478-489.
[doi:10.1524/zkri.1923.58.1.478](https://doi.org/10.1524/zkri.1923.58.1.478)

**\[6\]** Pólya, G. (1924). Über die Analogie der Kristallsymmetrie in
der Ebene. *Zeitschrift für Kristallographie*, 60, 278-282.
[doi:10.1524/zkri.1924.60.1.278](https://doi.org/10.1524/zkri.1924.60.1.278)

**\[7\]** Schattschneider, D. (1990). *Visions of Symmetry: Notebooks,
Periodic Drawings, and Related Work of M. C. Escher*. W. H. Freeman, New
York. ISBN 0-7167-2126-0.

**\[8\]** Heesch, H. and Kienzle, O. (1963). *Flächenschluß: System der
Formen lückenlos aneinanderschliessender Flachteile*. Springer.
[doi:10.1007/978-3-642-94883-1](https://doi.org/10.1007/978-3-642-94883-1)

**\[9\]** Directive 2006/116/EC of the European Parliament and of the
Council of 12 December 2006 on the term of protection of copyright and
certain related rights, Articles 1(1) and 8.
[eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32006L0116)

**\[10\]** The M. C. Escher Company. Can I reproduce the work of M.C.
Escher in a book that I am writing, or on a website, or in an
advertisement?
[mcescher.com](https://mcescher.com/faq-items/can-i-reproduce-the-work-of-m-c-escher-in-a-book-that-i-am-writing-or-on-a-website-or-in-an-advertisement)

**\[11\]** Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types
of isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

**\[12\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[13\]** Kaplan, C. S. (2009). *Introductory Tiling Theory for
Computer Graphics*. Synthesis Lectures on Computer Graphics and
Animation. Morgan and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

**\[14\]** Kaplan, C. S. (2018). Tactile: a C++ library for
representing, manipulating and drawing tilings of the plane. BSD
3-Clause License.
[github.com/isohedral/tactile](https://github.com/isohedral/tactile)

**\[15\]** Kaplan, C. S. and Salesin, D. H. (2000). Escherization.
*Proceedings of SIGGRAPH 2000*, 499-510.
[doi:10.1145/344779.345022](https://doi.org/10.1145/344779.345022)

**\[16\]** Arkin, E. M., Chew, L. P., Huttenlocher, D. P., Kedem, K. and
Mitchell, J. S. B. (1991). An efficiently computable metric for
comparing polygonal shapes. *IEEE Transactions on Pattern Analysis and
Machine Intelligence*, 13(3), 209-216.
[doi:10.1109/34.75509](https://doi.org/10.1109/34.75509)

**\[17\]** Escher in Het Paleis, The Hague. Snakes (page with the
catalogue caption of Circle Limit III).
[escherinhetpaleis.nl](https://www.escherinhetpaleis.nl/escher-today/snakes/?lang=en)

**\[18\]** Coxeter, H. S. M. (1979). The non-Euclidean symmetry of
Escher’s picture ‘Circle Limit III’. *Leonardo*, 12(1), 19-25.
[doi:10.2307/1574078](https://doi.org/10.2307/1574078)

**\[19\]** Coxeter, H. S. M. (2003). The trigonometry of Escher’s
woodcut Circle Limit III. In D. Schattschneider and M. Emmer (Eds.), *M.
C. Escher’s Legacy: A Centennial Celebration* (pp. 297-304). Springer.
[doi:10.1007/3-540-28849-x_29](https://doi.org/10.1007/3-540-28849-x_29)

**\[20\]** Dunham, D. (2003). Families of Escher patterns. In D.
Schattschneider and M. Emmer (Eds.), *M. C. Escher’s Legacy: A
Centennial Celebration* (pp. 286-296). Springer.
[doi:10.1007/3-540-28849-x](https://doi.org/10.1007/3-540-28849-x)

**\[21\]** Dunham, D. (2006). More “Circle Limit III” patterns. In R.
Sarhangi and J. Sharp (Eds.), *Bridges London: Mathematical Connections
in Art, Music, and Science* (pp. 451-458).
[archive.bridgesmathart.org](https://archive.bridgesmathart.org/2006/bridges2006-451.html)

**\[22\]** de Smit, B. and Lenstra, H. W., Jr. (2003). The mathematical
structure of Escher’s Print Gallery. *Notices of the American
Mathematical Society*, 50(4), 446-451.
[ams.org](https://www.ams.org/notices/200304/fea-escher.pdf)

**\[23\]** Kaplan, C. S. (2019). Escher-like spiral tilings. Blog post.
[isohedral.ca](https://isohedral.ca/escher-like-spiral-tilings)

**\[24\]** Penrose, L. S. and Penrose, R. (1958). Impossible objects: a
special type of visual illusion. *British Journal of Psychology*, 49(1),
31-33.
[doi:10.1111/j.2044-8295.1958.tb00634.x](https://doi.org/10.1111/j.2044-8295.1958.tb00634.x)

**\[25\]** Cohn, H., Larsen, M. and Propp, J. (1998). The shape of a
typical boxed plane partition. *New York Journal of Mathematics*, 4,
137-165. [arXiv:math/9801059](https://arxiv.org/abs/math/9801059)

**\[26\]** MacMahon, P. A. (1915-1916). *Combinatory Analysis*, 2
volumes. Cambridge University Press; reprinted by Dover, 2004, ISBN
978-0-486-49586-6.

**\[27\]** Propp, J. G. and Wilson, D. B. (1996). Exact sampling with
coupled Markov chains and applications to statistical mechanics. *Random
Structures and Algorithms*, 9(1-2), 223-252.
[doi:10.1002/(SICI)1098-2418(199608/09)9:1/2\<223::AID-RSA14\>3.0.CO;2-O](https://doi.org/10.1002/(SICI)1098-2418(199608/09)9:1/2%3C223::AID-RSA14%3E3.0.CO;2-O)

**\[28\]** Jockusch, W., Propp, J. and Shor, P. (2026). Random domino
tilings and the arctic circle theorem. *Annales de l’Institut Henri
Poincaré D*. [doi:10.4171/aihpd/233](https://doi.org/10.4171/aihpd/233);
preprint [arXiv:math/9801068](https://arxiv.org/abs/math/9801068)

**\[29\]** Senechal, M. (1979). Color groups. *Discrete Applied
Mathematics*, 1(1-2), 51-73.
[doi:10.1016/0166-218X(79)90014-3](https://doi.org/10.1016/0166-218X(79)90014-3)
