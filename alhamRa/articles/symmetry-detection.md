# Symmetry detection

  

## 1 Symmetry of a finite patch

A pattern on a wall, in a photograph or in a computed tiling is a finite
patch of a pattern assumed to extend over the whole plane, and its
symmetry group can only be inferred from the patch: an isometry that
maps the patch onto itself near its centre may fail far from it, and
near the boundary the partners of an object may simply be missing.
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
makes this inference by two routes. The isohedral route, used for a
tiling that keeps its isohedral prototile, reads the group from the
structure of the tiling type and the symmetries of the tile, and is
described in the article on Nasrid mosaics; the generic route, the
subject of this article, reads the group from the geometry of the patch
alone, so it applies to any pattern of polygons and to any set of
labelled points. The plane groups themselves, their diagrams and their
notation are the subject of the article on plane symmetry groups.

The generic route reduces the patch to \\n\\ objects \\o_1, \dots,
o_n\\. A polygon becomes an object with its area centroid \\c_k \in
\mathbb{C}\\, a label \\\ell_k\\ formed from its type, its area and its
perimeter (and its colour when `colour = TRUE`), and its vertex list
\\V_k\\; a point becomes an object with its position as \\c_k\\ and the
label supplied with it. Lengths are measured in units of the scale
\\s\\, the square root of the median tile area, or for points the median
distance to the nearest neighbour, and \\\tau\\ denotes the relative
tolerance `tol` (default \\10^{-3}\\), so that \\\varepsilon = \tau s\\
is the absolute tolerance. Two areas or perimeters receive the same
label when a chain of gaps no larger than \\\max(10^{-6}, 10\tau)\\ in
units of \\s\\ joins them; labels only restrict the candidates, so
merging two shapes of close area costs time, whereas splitting one shape
by noise would lose symmetries. An isometry \\g\\ is accepted as a
symmetry of the patch when every object \\o_k\\ whose image \\g(c_k)\\
lies in the safe region \\S\\ is sent to an object \\o_j\\ with \\\ell_j
= \ell_k\\, \\\|c_j - g(c_k)\| \le \varepsilon\\ and \\g(V_k)\\ equal to
\\V_j\\ within \\\varepsilon\\, and when at least \\\max(6, \lceil n_S/5
\rceil)\\ objects are so tested, with \\n_S\\ the number of reference
points in \\S\\. The safe region of a patch that is not elongated is the
disc about the mean \\\bar c\\ of the reference points with radius \\
r_S = r\_{\mathrm{in}} - 1.05\\ d - 2\varepsilon, \\ where
\\r\_{\mathrm{in}}\\ is the distance from \\\bar c\\ to the nearest edge
of the convex hull of the reference points and \\d\\ is the largest
diameter of an object about its centroid (for points, \\d = 2s\\). The
partner of an object whose image falls in \\S\\ lies more than
\\1.05\\d\\ inside the hull, where the patch is complete, so a missing
partner there is evidence against \\g\\; images outside \\S\\ are not
tested, since the patch may lack their partners. The test of all objects
against one candidate runs in C++, with the reference points in a hash
grid of cell size \\\max(\varepsilon, s/2)\\, so that the partners of an
image are found among the points of nine cells.

``` r
m6 <- nasrid_mosaic("hueso", window = 6)
g_hueso <- identify_symmetry(m6, method = "generic")
# The steps of the generic route on this patch, written out with the internal
# helpers that identify_symmetry() calls.
ob <- alhamRa:::.pattern_objects(m6)
eps <- 1e-3 * ob$scale
cbar <- mean(ob$c)
hull <- ob$c[grDevices::chull(Re(ob$c), Im(ob$c))]
e1 <- hull
e2 <- c(hull[-1], hull[1])
r_in <- min(abs(Im((cbar - e1) * Conj(e2 - e1))) / Mod(e2 - e1))
r_S <- r_in - (1.05 * ob$diam + 2 * eps)
n_S <- sum(Mod(ob$c - cbar) <= r_S)
i0 <- alhamRa:::.reference_object(ob, cbar)
same <- setdiff(which(ob$lab == ob$lab[i0]), i0)
dv <- ob$c[same] - ob$c[i0]
tested <- Mod(dv) <= r_S & Mod(dv) > 10 * eps
cand <- dv[tested]
ord <- order(Mod(cand))
res <- alhamRa:::.test_candidates(ob, lapply(cand, function(t) list(a = 1 + 0i, b = t, rev = FALSE)),
                                  0L, c(Re(cbar), Im(cbar), r_S), eps)
accepted <- res[, 2] == 1L & res[, 1] >= max(6, ceiling(0.2 * n_S))
acc_ord <- ord[accepted[ord]]
t1 <- cand[acc_ord[1]]
indep <- acc_ord[abs(Im(cand[acc_ord] * Conj(t1))) / Mod(t1) > 10 * eps]
t2 <- cand[indep[1]]
basis_err <- max(abs(sort(Mod(c(t1, t2))) - sort(Mod(g_hueso$lattice))))
# Tile classes for the figure: the reference, accepted and rejected
# differences, and tiles beyond the search radius.
cls <- rep("untested", length(ob$c))
cls[same[tested][accepted]] <- "accepted"
cls[same[tested][!accepted]] <- "rejected"
cls[i0] <- "reference"
```

``` r
fills <- c(reference = red, accepted = gold, rejected = blue, untested = beige)[cls]
circ <- function(r, centre = 0) centre + r * exp(2i * pi * seq(0, 1, length.out = 361))
ring <- circ(r_S, cbar)
# The tiling method, since the method of nasrid_mosaic draws the colouring of the mosaic.
m6t <- m6
class(m6t) <- "tiling"
pa <- panel(quiet_plot(m6t, fill = unname(fills)) +
              annotate("path", x = Re(ring), y = Im(ring), colour = ink, linetype = "dashed", linewidth = 0.5),
            "Safe disc, reference tile and tested tiles") +
  labs(title = "Patch of 169 tiles")
dd <- data.frame(x = Re(cand), y = Im(cand), status = ifelse(accepted, "Accepted", "Rejected"))
ring0 <- circ(r_S)
arrows <- data.frame(x = 0, y = 0, xend = Re(c(t1, t2)), yend = Im(c(t1, t2)))
pb <- ggplot(dd, aes(x, y)) +
  annotate("path", x = Re(ring0), y = Im(ring0), colour = ink, linetype = "dashed", linewidth = 0.5) +
  geom_point(aes(colour = status), size = 2.4) +
  geom_segment(data = arrows, aes(x = x, y = y, xend = xend, yend = yend), inherit.aes = FALSE,
               colour = red, linewidth = 0.8, arrow = grid::arrow(length = grid::unit(2.5, "mm"))) +
  annotate("text", x = Re(c(t1, t2)) * 1.18, y = Im(c(t1, t2)) * 1.18, label = c("t[1]", "t[2]"),
           parse = TRUE, colour = red, size = 4.2) +
  annotate("point", x = 0, y = 0, colour = red, size = 2.4) +
  scale_colour_manual(values = c(Accepted = gold, Rejected = blue)) +
  coord_equal() +
  labs(title = "Candidate translations", x = "Real part of the difference", y = "Imaginary part of the difference") +
  theme_minimal(base_size = 10) +
  theme(plot.background = element_rect(fill = paper, colour = NA), panel.grid.minor = element_blank())
pb <- panel(pb, "Differences from the reference centroid within the safe radius")
patchwork::wrap_plots(list(pa, pb), ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Left: the hueso mosaic in a window of half-width 6, with the safe disc (dashed), the reference tile (red),",
    "the tiles whose difference from it was accepted as a translation (gold) or rejected (blue), and the tiles",
    "beyond the safe radius (beige). Right: the same differences as points, with the two accepted vectors that",
    "attain the successive minima of the lattice (nasrid_mosaic of alhamRa and the internal helpers of",
    "identify_symmetry).")), theme = caption_theme)
```

![Translation search on a patch of the hueso
mosaic](figure/symmetry-detection/patch-figure-1.png)

Translation search on a patch of the hueso mosaic

On this patch of 169 tiles every hueso tile has the same label, since
the tiles are congruent, so the 60 differences within the safe radius
\\r_S =\\ 4.34 are all candidates; 28 of them are accepted, those to the
tiles in the orientation of the reference, and the 32 differences to
tiles turned by a quarter-turn or reflected are rejected, because no
translation maps the reference onto them. The two accepted vectors
\\t_1\\ and \\t_2\\ found by the steps written out here have the lengths
of the basis returned by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
to \\1 \times 10^{-16}\\.

  

## 2 Translation lattice

The translations are found first. The reference object \\o\_{i_0}\\ is
the object of the rarest label nearest \\\bar c\\, and the candidates
are the differences \\t = c_j - c\_{i_0}\\ over the objects with
\\\ell_j = \ell\_{i_0}\\ and \\10\varepsilon \< \|t\| \le r_S\\, tested
in increasing order of \\\|t\|\\. Let \\\Lambda\\ be the lattice of
translations of the pattern. Every vector of \\\Lambda\\ no longer than
\\r_S\\ appears among the candidates, since the translate of
\\o\_{i_0}\\ by it is an object of the same label, so the first accepted
vector \\t_1\\ has the length \\\lambda_1\\ of the shortest non-zero
vector of \\\Lambda\\, and the first accepted vector \\t_2\\ at distance
more than \\10\varepsilon\\ from the line \\\mathbb{R}t_1\\ has the
length \\\lambda_2\\ of the shortest vector of \\\Lambda\\ independent
of \\t_1\\, the second successive minimum. In the plane two vectors that
attain the successive minima form a basis of \\\Lambda\\: were there a
vector of \\\Lambda\\ outside \\\mathbb{Z}t_1 + \mathbb{Z}t_2\\,
subtracting a vector of \\\mathbb{Z}t_1 + \mathbb{Z}t_2\\ would give
one, \\x = \alpha t_1 + \beta t_2\\ with \\\|\alpha\|, \|\beta\| \le
1/2\\ and \\\beta \neq 0\\ (for \\\beta = 0\\, \\\|x\| \le
\lambda_1/2\\), and then \\\|x\| \< (\lambda_1 + \lambda_2)/2 \le
\lambda_2\\, with strict inequality because \\t_1\\ and \\t_2\\ are not
parallel, so that \\x\\ would be a vector independent of \\t_1\\ shorter
than \\\lambda_2\\. The basis is therefore reduced, and its angle lies
between \\60°\\ and \\120°\\. Each accepted translation must have
integer coordinates in this basis, and a patch whose accepted
translations do not, as happens under an affine distortion, raises a
warning. A patch is searched for translations only when \\r_S \ge 2s\\,
and a lattice of rank 2 is found only when \\r_S \ge \lambda_2\\; a
patch that fails the first condition is read as a finite pattern, with a
note in the result.

  

## 3 Point group and classification

With the lattice known, the linear parts that a symmetry can have are
finite in number. A rotation that preserves \\\Lambda\\ has order 1, 2,
3, 4 or 6, by the crystallographic restriction, so the rotations tested
are \\z \mapsto e^{2\pi i k/q} z\\ for \\q \in \\2, 3, 4, 6\\\\ and \\0
\< k \< q\\. An opposite isometry \\z \mapsto a\bar z + b\\ of the
pattern preserves \\\Lambda\\, and for \\t \in \Lambda\\ the vector
\\t + a\bar t\\ belongs to \\\Lambda\\, is fixed by \\z \mapsto a\bar
z\\, and is not zero for every \\t\\; every mirror or glide axis
therefore has the direction of a vector of \\\Lambda\\. The reflections
tested are those in the directions of the vectors \\p t_1 + q t_2\\ with
\\\|p\|, \|q\| \le 3\\ and in the normals to them, a set that contains
every axis direction of the 17 groups in a reduced basis. For each
linear part \\A\\, the translation parts tried are \\b = c_j -
A(c\_{i_0})\\ over the objects \\o_j\\ with the label of \\o\_{i_0}\\
and \\\|c_j - c\_{i_0}\| \le \|t_1\| + \|t_2\| + \varepsilon\\, since a
symmetry with linear part \\A\\ sends \\o\_{i_0}\\ to an object of its
label and a translation in \\\Lambda\\ brings that object within one
cell of \\o\_{i_0}\\; the first accepted \\b\\ is kept and reduced
modulo \\\Lambda\\. The linear parts found must be closed under
composition within \\10\tau\\, and a set that is not closed raises a
warning.

The accepted elements are classified by the invariants that separate the
17 groups [\[1\]](#ref1), [\[2\]](#ref2): the largest rotation order
\\n\\; whether opposite elements exist; for those, whether a coset
contains a reflection, that is, an element whose glide length
\\\operatorname{Re}(b\bar w)\\ along its axis direction \\w\\ vanishes
within \\10\varepsilon\\ modulo \\\Lambda\\, and whether a glide axis
exists that is not a mirror; and, for \\n \in \\2, 3, 4\\\\, whether the
rotation centres of order \\n\\ lie on mirrors. The classifier is the
one used by the isohedral route, and it reads positions within
\\10\varepsilon\\ and directions within \\10\varepsilon/\min(\|t_1\|,
\|t_2\|)\\ radians. On the hueso patch it returns the following coset
representatives, which
[`summary()`](https://rdrr.io/r/base/summary.html) lists with the type,
angle and glide length of each element.

``` r
el <- summary(g_hueso)$elements
el$glide <- round(el$glide / Mod(g_hueso$lattice[1]), 6)
knitr::kable(el[, c("type", "angle", "glide")], col.names = c("Element", "Angle (degrees)", "Glide in units of |t1|"),
             align = "lrr", row.names = FALSE,
             caption = "Coset representatives of the group of the hueso patch, generic route")
```

| Element          | Angle (degrees) | Glide in units of \|t1\| |
|:-----------------|----------------:|-------------------------:|
| Identity         |               0 |                      0.0 |
| Rotation         |             180 |                      0.0 |
| Rotation         |              90 |                      0.0 |
| Rotation         |             -90 |                      0.0 |
| Reflection       |               0 |                      0.0 |
| Glide reflection |              45 |                      0.5 |
| Reflection       |              90 |                      0.0 |
| Glide reflection |             135 |                      0.5 |

Coset representatives of the group of the hueso patch, generic route

The group is p4g. The basis vectors point at -45° and 45°, so the
quarter-turns are accompanied by mirrors at \\0°\\ and \\90°\\, along
the diagonals of the cell and through no four-fold centre, and by glide
reflections along the sides of the cell whose glide is half a cell
vector, the arrangement that separates \\p4g\\ from \\p4m\\.

  

## 4 Friezes and rosettes

A patch whose reference points extend along the principal axis of their
scatter matrix at least four times as far as across it is read as a
strip. Let \\w\\ be the unit vector of that axis and \\m\\ the midpoint
of the strip; the safe region is then \\\\z : \|\operatorname{Re}((z -
m)\bar w)\| \le h\\\\, with \\h\\ half the length of the strip minus
\\1.05\\d + 2\varepsilon\\, and the translations are searched as above,
with one direction. A frieze group has the half-turn \\z \mapsto -z\\,
the reflection in the axis \\z \mapsto w^2\bar z\\ and the reflection in
its normal \\z \mapsto -w^2\bar z\\ as its only possible linear parts
besides the identity, and the group follows from which of them occur and
from whether the element with linear part \\w^2\bar z\\ is a mirror or a
glide reflection, judged by its glide length modulo \\\|t_1\|\\. A patch
with no translation is a finite pattern, and every symmetry of a finite
set of points fixes its centroid \\\bar c\\; the candidates are then the
rotations about \\\bar c\\ and the reflections in lines through \\\bar
c\\ that send an object off the centre to each object of its label at
the same distance from \\\bar c\\, tested on every object, and the group
is \\C_n\\ or \\D_n\\, with \\n\\ the number of rotations found, the
identity included. A patch that is not elongated but has translations in
one direction only is read as a frieze, with a note that a larger patch
may show a second direction.

  

## 5 Validation on the plane groups

Each group is built by
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
with random lattice parameters, moved by a random rotation and
translation, and identified from its polygons and from its bare
vertices. The lattice parameters are drawn as in the tests of the
package: the first basis length uniform on \\(0.5, 3)\\, the second on
\\(0.6, 2.2)\\ for the lattices that have one, and the oblique angle on
\\(0.4, 2.7)\\ radians.

``` r
set.seed(2026)
wp <- plane_groups("wallpaper")
fr <- plane_groups("frieze")
reps <- 4
read_both <- function(p, g) c(identify_symmetry(p)$group == g, identify_symmetry(p$coords[, c("x", "y")])$group == g)
val_w <- do.call(rbind, lapply(seq_len(nrow(wp)), function(k) {
  g <- wp$group[k]
  lt <- wp$lattice[k]
  t(vapply(seq_len(reps), function(r) {
    b <- if (lt %in% c("oblique", "rectangular", "centred rectangular")) runif(1, 0.6, 2.2) else NULL
    ang <- if (lt == "oblique") runif(1, 0.4, 2.7) else NULL
    G <- wallpaper_group(g, a = runif(1, 0.5, 3), b = b, angle = ang)
    read_both(move(symmetrize(group = G, window = 6 * max(Mod(G$basis)))), g)
  }, logical(2)))
}))
val_f <- do.call(rbind, lapply(fr$group, function(g) t(vapply(seq_len(reps), function(r) {
  G <- frieze_group(g, a = runif(1, 0.5, 3))
  read_both(move(symmetrize(group = G, window = 6 * Mod(G$lattice[1]))), g)
}, logical(2)))))
ros <- c(paste0("C", 1:8), paste0("D", 1:8))
val_r <- do.call(rbind, lapply(ros, function(g) t(vapply(seq_len(reps), function(r) {
  read_both(move(symmetrize(group = g)), g)
}, logical(2)))))
val <- data.frame(Family = c("Wallpaper", "Frieze", "Rosette"),
                  Groups = c(nrow(wp), nrow(fr), length(ros)),
                  Patterns = c(nrow(val_w), nrow(val_f), nrow(val_r)),
                  `Correct from polygons` = c(sum(val_w[, 1]), sum(val_f[, 1]), sum(val_r[, 1])),
                  `Correct from vertices` = c(sum(val_w[, 2]), sum(val_f[, 2]), sum(val_r[, 2])),
                  check.names = FALSE)
knitr::kable(val, align = "lrrrr", caption = "Identification of the plane groups after random rigid motions")
```

| Family    | Groups | Patterns | Correct from polygons | Correct from vertices |
|:----------|-------:|---------:|----------------------:|----------------------:|
| Wallpaper |     17 |       68 |                    68 |                    68 |
| Frieze    |      7 |       28 |                    28 |                    28 |
| Rosette   |     16 |       64 |                    64 |                    64 |

Identification of the plane groups after random rigid motions

All 160 patterns, 4 for each of the 40 plane groups, are identified
correctly from their polygons and from their vertices. The vertices of a
pattern made by
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
are the images of the vertices of an asymmetric motif, so the point set
has the group of the pattern.

  

## 6 Tolerance and noise

A pattern measured on a wall or digitised from an image has positions
known only to some precision, so the tolerance must exceed the noise.
Gaussian noise of standard deviation \\\sigma s\\ is added to each
coordinate of each vertex of two patterns of every wallpaper group, with
random lattice parameters and rigid motions, and the noisy patterns are
identified with three tolerances.

``` r
set.seed(7)
sig <- 10^seq(-5, -1.5, by = 0.5)
taus <- c(1e-3, 1e-2, 5e-2)
noise <- do.call(rbind, lapply(wp$group, function(g) do.call(rbind, lapply(1:2, function(r) {
  G <- wallpaper_group(g, a = runif(1, 0.7, 2))
  p <- move(symmetrize(group = G, window = 6 * max(Mod(G$basis))))
  s <- sqrt(stats::median(abs(tile_geometry(p)$area)))
  do.call(rbind, lapply(sig, function(sg) {
    q <- p
    q$coords$x <- q$coords$x + stats::rnorm(nrow(q$coords), 0, sg * s)
    q$coords$y <- q$coords$y + stats::rnorm(nrow(q$coords), 0, sg * s)
    do.call(rbind, lapply(taus, function(tl) {
      found <- tryCatch(suppressWarnings(identify_symmetry(q, tol = tl)$group), error = function(e) "error")
      data.frame(group = g, rep = r, sigma = sg, tol = tl, found = found)
    }))
  }))
}))))
noise$ok <- noise$found == noise$group
rate <- aggregate(ok ~ sigma + tol, noise, mean)
fails <- noise[!noise$ok, ]
fails$larger <- vapply(seq_len(nrow(fails)), function(k) {
  isTRUE(pg_order(fails$found[k]) > pg_order(fails$group[k]))
}, logical(1))
# Largest noise identified in every pattern, for each tolerance, and the
# largest share identified beyond a fifth of the tolerance.
full <- vapply(taus, function(tl) max(c(0, rate$sigma[rate$tol == tl & rate$ok == 1])), numeric(1))
rate$ratio <- rate$sigma / rate$tol
beyond <- max(rate$ok[rate$ratio > 0.15])
```

``` r
rate$Tolerance <- factor(format(rate$tol, scientific = FALSE, drop0trailing = TRUE),
                         levels = format(taus, scientific = FALSE, drop0trailing = TRUE))
tol_cols <- setNames(c(blue, gold, red), levels(rate$Tolerance))
base <- function(xvar, xlab) {
  ggplot(rate, aes(.data[[xvar]], ok, colour = Tolerance)) +
    geom_line(linewidth = 0.8) + geom_point(size = 2) +
    scale_x_log10() + scale_colour_manual(values = tol_cols) +
    labs(x = xlab, y = "Share of patterns identified", colour = "Tolerance") +
    theme_minimal(base_size = 10) +
    theme(plot.background = element_rect(fill = paper, colour = NA), panel.grid.minor = element_blank(),
          legend.position = "bottom")
}
pa <- base("sigma", "Noise standard deviation in units of s") + labs(title = "Noise on the absolute scale")
pb <- base("ratio", "Noise standard deviation in units of the tolerance") + labs(title = "Noise relative to the tolerance")
patchwork::wrap_plots(list(pa, pb), ncol = 2) + patchwork::plot_layout(guides = "collect") +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Share of 34 patterns, two for each wallpaper group, identified correctly after Gaussian noise on every",
    "vertex coordinate, for three tolerances (identify_symmetry of alhamRa, generic route).")),
    theme = caption_theme) &
  theme(legend.position = "bottom")
```

![Share of noisy wallpaper patterns identified, by
tolerance](figure/symmetry-detection/noise-figure-1.png)

Share of noisy wallpaper patterns identified, by tolerance

Every pattern is identified up to a noise of \\3.2 \times 10^{-5}\\,
\\3.2 \times 10^{-4}\\, \\1 \times 10^{-3}\\ in units of \\s\\ for the
tolerances 0.001, 0.01, 0.05, and the three curves nearly coincide when
the noise is measured in units of the tolerance: the share identified is
1 up to \\\sigma \approx \tau/30\\, between 0.76 and 0.94 for \\\tau/20
\< \sigma \< \tau/7\\, and at most 0.12 beyond \\\sigma = \tau/5\\. This
collapse is consistent with a vertex comparison that fails once the
largest displacement among the hundreds of vertices compared, several
standard deviations of the difference of two noisy positions, exceeds
\\\varepsilon\\. Of the 353 failed identifications, 331 returned \\C_1\\
and the others cm, p1, p111, p112, p2, p3, each a subgroup of the true
group (\\p2\\ of \\cmm\\, \\pgg\\, \\pmg\\ and \\pmm\\; \\p3\\ of
\\p31m\\ and \\p3m1\\; \\cm\\ of \\pm\\, through the centred sublattice
of index 2); none returned a group with a larger point group than the
true one. A tolerance too strict therefore loses symmetries and does not
invent them, and on these patterns a tolerance of 50 times the standard
deviation of the noise recovered every group.

  

## 7 Agreement with the isohedral route

The 81 isohedral types of Grünbaum and Shephard [\[3\]](#ref3),
[\[4\]](#ref4), in the parametrisation of Kaplan’s Tactile
[\[5\]](#ref5), give a second check, since the isohedral route reads
their groups from the type and the generic route from the patch. Each
type is compared first with its default parameters and straight edges,
and then with its parameters multiplied by independent factors uniform
on \\(0.94, 1.06)\\ and random edge shapes of amplitude 0.06, in a
window of half-width 10.

``` r
ty <- isohedral_types()
cmp_default <- do.call(rbind, lapply(ty$type, function(t) {
  tl <- isohedral_tiling(t)
  data.frame(type = t, isohedral = identify_symmetry(tl)$group,
             generic = identify_symmetry(tl, method = "generic")$group)
}))
set.seed(5)
deformed <- lapply(seq_len(nrow(ty)), function(k) {
  t <- ty$type[k]
  par <- isohedral_prototile(t)$params
  if (length(par)) par <- par * (1 + runif(length(par), -0.06, 0.06)) else par <- NULL
  list(type = t, params = par, edges = isohedral_edges(t, seed = k, amplitude = 0.06))
})
cmp_deformed <- do.call(rbind, lapply(deformed, function(d) {
  tl <- suppressWarnings(isohedral_tiling(d$type, params = d$params, edges = d$edges, window = 10))
  b <- suppressWarnings(identify_symmetry(tl, method = "generic"))
  data.frame(type = d$type, tiles = nrow(tl$tiles), isohedral = identify_symmetry(tl)$group,
             generic = b$group, kind = b$kind)
}))
miss <- cmp_deformed[cmp_deformed$isohedral != cmp_deformed$generic, ]
# The disagreements, again in a window of half-width 12.
miss$generic12 <- vapply(miss$type, function(t) {
  d <- deformed[[which(ty$type == t)]]
  tl <- suppressWarnings(isohedral_tiling(t, params = d$params, edges = d$edges, window = 12))
  suppressWarnings(identify_symmetry(tl, method = "generic"))$group
}, character(1))
miss$tiles12 <- vapply(miss$type, function(t) {
  d <- deformed[[which(ty$type == t)]]
  nrow(suppressWarnings(isohedral_tiling(t, params = d$params, edges = d$edges, window = 12))$tiles)
}, integer(1))
```

With straight edges and default parameters the two routes agree on 81 of
the 81 types, which realise only 5 groups, because the default tiles are
symmetric polygons; deformed, the types realise 16 groups, and the
routes agree on 80 of 81, on patches of 50 to 1848 tiles. The exception
is IH29, whose 50 tiles leave too small a safe disc for the translation
search, so the generic route returns D2 as a rosette with its note; in a
window of half-width 12, with 60 tiles, it returns p4g, the group of the
isohedral route. This comparison exposed one defect of the shared
classifier, which read a mirror as a glide axis when round-off of
\\10^{-16}\\ placed the mirror at the edge of its search radius, and
returned \\cm\\ for a pattern with group \\pm\\; it is corrected in this
version.

``` r
targets <- c("pgg", "pmg", "p31m", "p4g")
# For each group, the agreeing type with the fewest tiles in the window, so
# that the elements stay legible.
picks <- lapply(targets, function(g) {
  best <- NULL
  for (k in which(cmp_deformed$isohedral == g & cmp_deformed$generic == g)) {
    d <- deformed[[k]]
    tl <- suppressWarnings(isohedral_tiling(d$type, params = d$params, edges = d$edges, window = 4))
    r <- suppressWarnings(identify_symmetry(tl, method = "generic"))
    if (r$group == g && (is.null(best) || nrow(tl$tiles) < nrow(best$tl$tiles))) best <- list(tl = tl, r = r, type = d$type)
  }
  best
})
ps <- lapply(picks, function(x) {
  panel(quiet_plot(x$r, x$tl, fill = aspect_fill(x$tl)),
        paste0("IH", x$type, ", deformed edges")) + labs(title = paste("Group", x$r$group))
})
patchwork::wrap_plots(ps, ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Four isohedral types with jittered parameters and random edges in a window of half-width 4, coloured by",
    "aspect, with the elements that the generic route finds: red lines are mirrors, dashed red lines glide axes,",
    "black lenses, triangles and squares centres of rotations of order 2, 3 and 4 (isohedral_tiling and",
    "identify_symmetry of alhamRa).")), theme = caption_theme)
```

![Deformed isohedral tilings and the elements found by the generic
route](figure/symmetry-detection/routes-figure-1.png)

Deformed isohedral tilings and the elements found by the generic route

  

## 8 Nasrid mosaics

The four named Nasrid tiles, the hueso, the avión, the pajarita and the
pétalo, give mosaics whose groups the article on Nasrid mosaics reads by
the isohedral route. Here they are read by the generic route from their
polygons, from their vertices alone within a disc of radius 5 about the
centre of the patch, and from polygons whose vertices are perturbed by
Gaussian noise of \\2 \times 10^{-3}\\s\\, identified with \\\tau = 2
\times 10^{-2}\\. The vertices are clipped because the window keeps
whole tiles, selected by their centroids, so that the vertex set has
gaps up to a tile deep along its boundary; the margin \\d = 2s\\ of a
point set does not cover such gaps, whereas the margin of a set of
polygons, the diameter of the largest polygon, covers a gap a tile deep.

``` r
set.seed(3)
nas <- do.call(rbind, lapply(named, function(nm) {
  m <- nasrid_mosaic(nm, window = 6)
  s <- sqrt(stats::median(abs(tile_geometry(m)$area)))
  q <- m
  q$coords$x <- q$coords$x + stats::rnorm(nrow(q$coords), 0, 2e-3 * s)
  q$coords$y <- q$coords$y + stats::rnorm(nrow(q$coords), 0, 2e-3 * s)
  # Shared vertices appear once per tile, so the point set keeps one copy, and
  # it is clipped to a disc well inside the window, where no tile is missing.
  v <- unique(round(m$coords[, c("x", "y")], 7))
  v <- v[(v$x - mean(range(v$x)))^2 + (v$y - mean(range(v$y)))^2 <= 25, ]
  data.frame(Tile = display[[nm]], Tiles = nrow(m$tiles), `Isohedral route` = identify_symmetry(m)$group,
             Polygons = identify_symmetry(m, method = "generic")$group,
             Vertices = suppressWarnings(identify_symmetry(v))$group,
             `Noisy polygons` = suppressWarnings(identify_symmetry(q, method = "generic", tol = 2e-2))$group,
             check.names = FALSE)
}))
knitr::kable(nas, align = "lrllll", caption = "Groups of the named Nasrid mosaics by the two routes")
```

| Tile     | Tiles | Isohedral route | Polygons | Vertices | Noisy polygons |
|:---------|------:|:----------------|:---------|:---------|:---------------|
| Hueso    |   169 | p4g             | p4g      | p4g      | p4g            |
| Avión    |   181 | p4g             | p4g      | p4g      | p4g            |
| Pajarita |   178 | p6              | p6       | p6       | p6             |
| Pétalo   |   187 | cm              | cm       | cm       | cm             |

Groups of the named Nasrid mosaics by the two routes

``` r
# The group is found on a patch of half-width 6 and drawn over a view of
# half-width 2.5 of the same mosaic, which shares its coordinates.
ps <- lapply(named, function(nm) {
  r <- identify_symmetry(nasrid_mosaic(nm, window = 6), method = "generic")
  m <- nasrid_mosaic(nm, window = 2.5)
  panel(quiet_plot(r, m, fill = aspect_fill(m)), paste("Group found on", r$objects, "tiles, drawn over", nrow(m$tiles))) +
    labs(title = paste(display[[nm]], "mosaic, group", r$group))
})
patchwork::wrap_plots(ps, ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "The hueso, avi\u00f3n, pajarita and p\u00e9talo mosaics in windows of half-width 2.5, coloured by aspect,",
    "with the elements that the generic route finds on patches of half-width 6: red lines are mirrors, dashed",
    "red lines glide axes, black lenses, triangles, squares and hexagons centres of rotations of order 2, 3, 4",
    "and 6 (nasrid_mosaic and identify_symmetry of alhamRa).")), theme = caption_theme)
```

![Symmetry elements of the four named Nasrid
mosaics](figure/symmetry-detection/nasrid-figure-1.png)

Symmetry elements of the four named Nasrid mosaics

The polygons give the group of the isohedral route for all four tiles,
and so do the noisy polygons. The vertex sets give p4g, p4g, p6, cm: the
groups of the tiles, so that here the vertex set, which includes the
corners of the notches, has no symmetry beyond that of the outlines. In
the figure the pajarita, with group \\p6\\, is the only one of the four
mosaics without reflections, and its elements are the centres of
rotations of order 2, 3 and 6.

  

## 9 Coloured mosaics

The panels of the Alhambra were laid in colours, and a colouring reduces
the group to the coloured group \\H\\, the subgroup of the isometries
that map every tile onto a tile of the same colour [\[2\]](#ref2),
[\[6\]](#ref6). With `colour = TRUE` the generic route adds the colour
to the label of each tile, so that the same search returns \\H\\
directly; the isohedral route instead tests the elements of the group of
the outlines against the colours, as described in the article on Nasrid
mosaics.

``` r
col_cmp <- do.call(rbind, lapply(named, function(nm) do.call(rbind, lapply(c("perfect", "historical"), function(cl) {
  m <- nasrid_mosaic(nm, window = 8, colouring = cl)
  a <- identify_symmetry(m, colour = TRUE)
  b <- identify_symmetry(m, colour = TRUE, method = "generic")
  data.frame(Tile = display[[nm]], Colouring = cap1(cl), Colours = b$colours, Outlines = b$outline_group,
             `Isohedral route` = a$group, `Generic route` = b$group, Index = b$index,
             agree = identical(c(a$group, a$outline_group, a$index), c(b$group, b$outline_group, b$index)),
             check.names = FALSE)
}))))
# Index of the historical hueso: ratio of cell areas times ratio of point-group orders.
hh <- identify_symmetry(nasrid_mosaic("hueso", window = 8, colouring = "historical"), colour = TRUE, method = "generic")
ho <- identify_symmetry(nasrid_mosaic("hueso", window = 8), method = "generic")
cell_ratio <- abs(Im(hh$lattice[1] * Conj(hh$lattice[2]))) / abs(Im(ho$lattice[1] * Conj(ho$lattice[2])))
pg_ratio <- ho$point_group_order / hh$point_group_order
knitr::kable(col_cmp[, names(col_cmp) != "agree"], align = "llrlllr",
             caption = "Coloured groups of the named mosaics by the two routes")
```

| Tile     | Colouring  | Colours | Outlines | Isohedral route | Generic route | Index |
|:---------|:-----------|--------:|:---------|:----------------|:--------------|------:|
| Hueso    | Perfect    |       2 | p4g      | cmm             | cmm           |     2 |
| Hueso    | Historical |       4 | p4g      | pmm             | pmm           |     8 |
| Avión    | Perfect    |       2 | p4g      | cmm             | cmm           |     2 |
| Avión    | Historical |       2 | p4g      | cmm             | cmm           |     2 |
| Pajarita | Perfect    |       2 | p6       | p3              | p3            |     2 |
| Pajarita | Historical |       2 | p6       | p3              | p3            |     2 |
| Pétalo   | Perfect    |       2 | cm       | pm              | pm            |     2 |
| Pétalo   | Historical |       2 | cm       | pm              | pm            |     2 |

Coloured groups of the named mosaics by the two routes

``` r
ps <- lapply(c("hueso", "pajarita"), function(nm) {
  m <- nasrid_mosaic(nm, window = 6, colouring = "historical")
  r <- identify_symmetry(m, colour = TRUE, method = "generic")
  panel(quiet_plot(r, m), paste("Index", r$index, "in the group", r$outline_group, "of the outlines")) +
    labs(title = paste(display[[nm]], "mosaic in its historical colours, group", r$group))
})
patchwork::wrap_plots(ps, ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "The hueso and pajarita mosaics in the colours reported for the panels, with the elements of the",
    "colour-preserving group found by the generic route: red lines are mirrors, dashed red lines glide axes,",
    "black symbols centres of rotations (nasrid_mosaic and identify_symmetry with colour = TRUE of alhamRa).")),
    theme = caption_theme)
```

![Colour-preserving groups of two historical
colourings](figure/symmetry-detection/colour-figure-1.png)

Colour-preserving groups of two historical colourings

The two routes agree in the coloured group, the group of the outlines
and the index for 8 of the 8 colourings. Every colouring in two colours
halves the group, while the historical hueso, in 4 colours, has the
coloured group pmm of index 8 in p4g: its translation cell is 4 times as
large as that of the outlines and its point group has 4 elements against
8, and \\4 \times 2 = 8\\, as the definition of the index requires.

  

## 10 Size of the patch

The generic route needs a safe disc of radius at least \\2s\\ and at
least \\\lambda_2\\, so a patch is large enough when the ratio \\\rho =
r_S / \max(2s, \lambda_2)\\ reaches 1. The named mosaics are clipped to
windows of half-width 2.5 to 6 in steps of 0.25, and for each patch
\\\rho\\ is computed as in the implementation, with \\\lambda_2\\ taken
from a patch of half-width 8.

``` r
size <- do.call(rbind, lapply(named, function(nm) {
  big <- identify_symmetry(nasrid_mosaic(nm, window = 8), method = "generic")
  lambda2 <- max(Mod(big$lattice))
  do.call(rbind, lapply(seq(2.5, 6, by = 0.25), function(W) {
    m <- nasrid_mosaic(nm, window = W)
    o <- alhamRa:::.pattern_objects(m)
    cc <- mean(o$c)
    h <- o$c[grDevices::chull(Re(o$c), Im(o$c))]
    a1 <- h
    a2 <- c(h[-1], h[1])
    rs <- min(abs(Im((cc - a1) * Conj(a2 - a1))) / Mod(a2 - a1)) - (1.05 * o$diam + 2e-3 * o$scale)
    r <- suppressWarnings(identify_symmetry(m, method = "generic"))
    data.frame(tile = display[[nm]], window = W, tiles = nrow(m$tiles), rho = rs / max(2 * o$scale, lambda2),
               group = r$group, kind = r$kind, correct = r$group == big$group)
  }))
}))
threshold_ok <- all((size$rho >= 1) == (size$kind == "wallpaper")) && all(size$correct[size$rho >= 1])
smallest <- aggregate(tiles ~ tile, size[size$kind == "wallpaper", ], min)
```

``` r
size$Kind <- cap1(size$kind)
ggplot(size, aes(rho, factor(tile, levels = rev(unname(display))), colour = Kind)) +
  geom_vline(xintercept = 1, linetype = "dashed", colour = "grey40") +
  geom_point(size = 2.6, alpha = 0.85) +
  scale_colour_manual(values = c(Rosette = blue, Wallpaper = gold, Frieze = green)) +
  labs(title = "Kind of group found by the generic route",
       subtitle = "Patches of the named mosaics in windows of half-width 2.5 to 6",
       x = expression("Safe radius over max(2" * s * ", " * lambda[2] * ")"), y = NULL, colour = "Kind",
       caption = wrap90(paste("Each point is a patch; the dashed line marks a safe radius equal to the larger of",
                              "2s and the second successive minimum of the lattice (identify_symmetry of alhamRa,",
                              "generic route)."))) +
  theme_minimal(base_size = 10) + caption_theme +
  theme(panel.grid.minor = element_blank(), legend.position = "bottom")
```

![Kind found against the size of the safe
disc](figure/symmetry-detection/patch-size-figure-1.png)

Kind found against the size of the safe disc

Every patch with \\\rho \ge 1\\ returns the group of the large patch and
every patch with \\\rho \< 1\\ is read as a finite pattern, so the
threshold of the implementation is the boundary observed. The smallest
patches identified contain 63 tiles of the hueso, 85 tiles of the avión,
84 tiles of the pajarita, and 105 tiles of the pétalo; below them the
generic route returns the rosette group of the patch about the centroid
of its tiles, with its note.

  

## 11 Aperiodic patches

A patch of an aperiodic tiling has no translations, so the generic route
reads it as a finite pattern and returns the symmetry of the patch about
its centre. The Penrose tiling of rhombs grown by five deflations from
the wheel, the seed of ten thin half-rhombs around a point, keeps the
dihedral symmetry of order 10 of that seed, since the substitution
preserves it, and so tests the rosette search on a pattern with
five-fold rotations, which no periodic pattern has.

``` r
pen <- penrose_tiling(generations = 5)
g_pen <- identify_symmetry(pen)
set.seed(1)
cp <- cut_project(n = 8, radius = 8)
g_cp <- suppressWarnings(identify_symmetry(cp$points[, c("x", "y")]))
```

``` r
quiet_plot(g_pen, pen, palette = "nazari") +
  labs(caption = wrap90(paste("Penrose rhombs after five deflations of the wheel, with the mirrors and the",
                              "five-fold centre of the dihedral group found by the generic route",
                              "(penrose_tiling and identify_symmetry of alhamRa)."))) +
  caption_theme
```

![Symmetry elements of a Penrose
patch](figure/symmetry-detection/aperiodic-figure-1.png)

Symmetry elements of a Penrose patch

The Penrose patch of 430 rhombs returns D5, with the note that no
translation shorter than the radius of its safe disc maps it to itself,
and since the tiling is aperiodic no larger patch would show one. A disc
of radius 8 about the origin of the octagonal cut-and-project set with a
random offset of the window returns C1, since with that offset the disc
is not centred at a centre of symmetry of the set; the articles on
Penrose tilings and on cut-and-project sets describe the local
symmetries of these patterns, which a group of isometries of the whole
patch does not capture.

  

## 12 Limits of the method

The generic route returns the group of the patch within its safe region.
A patch can have symmetries that do not extend beyond it, or lack the
room to show symmetries that need a larger safe region, and no finite
test excludes either; a larger patch is the only remedy. The tolerance
is relative to the median scale \\s\\, so a pattern with objects of very
different sizes is compared at the precision of its typical object, and
the noise that the route tolerates is about a thirtieth of \\\tau s\\. A
point set is assumed complete up to its convex hull, less \\2.1\\s\\, so
points cut from a tiling by whole tiles must be clipped to a disc or a
rectangle first. Curved edges are compared through their sampled
vertices, so congruent tiles must be sampled at corresponding points, as
those of
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)
and
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
are. The route reads polygons or points and does not extract them from
an image: the detection of lattices and groups from photographs by
autocorrelation and a test of each candidate group, as in the work of
Liu, Collins and Tsin [\[7\]](#ref7), is outside the package, and a
photograph taken at an angle distorts the lattice by an affine map,
which the warning on translations outside the lattice signals. Colour
groups are searched among the elements of the outline group within the
window, so a colouring whose period exceeds the safe disc is not found.
The classification of a pattern into one of the 17 groups follows the
invariants of the flow charts of Schattschneider and of Washburn and
Crowe [\[1\]](#ref1), [\[8\]](#ref8), and a pattern that matches none
raises a warning and returns the closest reading.

``` r
# A finite patch of polygons, its group, its elements and their diagram.
m <- nasrid_mosaic("hueso", window = 5)
g <- identify_symmetry(m, method = "generic")
g
summary(g)
plot(g, m)

# The same patch as points, with noise, and in colour.
identify_symmetry(unique(round(m$coords[, c("x", "y")], 7)))
identify_symmetry(nasrid_mosaic("hueso", window = 8, colouring = "historical"), colour = TRUE, method = "generic")
```

  

## References

**\[1\]** Schattschneider, D. (1978). The plane symmetry groups: their
recognition and notation. *The American Mathematical Monthly*, 85(6),
439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

**\[2\]** Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008).
*The Symmetries of Things*. A K Peters, Wellesley. ISBN
978-1-56881-220-5.

**\[3\]** Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types
of isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

**\[4\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[5\]** Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

**\[6\]** Grünbaum, B., Grünbaum, Z. and Shephard, G. C. (1986).
Symmetry in Moorish and other ornaments. *Computers and Mathematics with
Applications*, 12B(3-4), 641-653.
[doi:10.1016/0898-1221(86)90416-5](https://doi.org/10.1016/0898-1221(86)90416-5)

**\[7\]** Liu, Y., Collins, R. T. and Tsin, Y. (2004). A computational
model for periodic pattern perception based on frieze and wallpaper
groups. *IEEE Transactions on Pattern Analysis and Machine
Intelligence*, 26(3), 354-371.
[doi:10.1109/TPAMI.2004.1262332](https://doi.org/10.1109/TPAMI.2004.1262332)

**\[8\]** Washburn, D. K. and Crowe, D. W. (1988). *Symmetries of
Culture: Theory and Practice of Plane Pattern Analysis*. University of
Washington Press, Seattle. ISBN 978-0-295-97084-4.
