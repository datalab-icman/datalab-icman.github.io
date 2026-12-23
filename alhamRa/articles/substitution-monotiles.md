# Substitution tilings and the aperiodic monotiles

  

## 1 Inflation and subdivision

A substitution rule on prototiles \\P_1, \dots, P_m\\, compact polygons
of the plane, consists of an inflation factor \\\lambda \> 1\\ and, for
every \\i\\, a decomposition of the inflated tile \\\lambda P_i\\ into
congruent copies of the prototiles, written equivalently as a
decomposition of \\P_i\\ into copies scaled by \\\lambda^{-1}\\: \\P_i =
\bigcup\_{k} g\_{ik}(P\_{j(i,k)})\\, where each \\g\_{ik}\\ is a
similarity of ratio \\\lambda^{-1}\\ (in complex notation \\z \mapsto a
z + b\\ or \\z \mapsto a \bar z + b\\ with \\\|a\| = \lambda^{-1}\\, the
second form reversing orientation) and the copies have disjoint
interiors [\[1\]](#ref1), [\[2\]](#ref2). Applying the rule to every
tile of a patch and inflating by \\\lambda\\ returns a patch of the same
prototiles with more tiles, and iterating from one prototile builds
patches that exhaust the plane; a tiling of the plane is called a
substitution tiling when every finite patch of it lies in such an
iterate.

[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md)
lists the rules shipped with the package and
[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md)
builds new ones from the vertices of the children, fitting the
similarity of each child and refusing a child whose ratio differs from
\\\lambda^{-1}\\. The two Penrose rules are treated in their own
article; the table below lists every rule with its inflation factor and
the checks of the next section. One rule, Socolar’s dodecagonal rule,
assigns to each prototile children that cross its boundary, so that they
do not dissect it; it is treated in its own section.

``` r
rules <- substitution_rules()
chk <- do.call(rbind, lapply(rules$name, function(nm) {
  r <- substitution_rules(nm)
  s <- summary(r)
  data.frame(Rule = r$name, Prototiles = length(r$prototiles),
             `Inflation factor` = sprintf("%.10f", r$inflation),
             `Perron-Frobenius eigenvalue` = sprintf("%.10f", s$eigenvalue),
             `Difference from the squared factor` = fmt_e(abs(s$eigenvalue - r$inflation^2)),
             `Area error` = fmt_e(s$area_check), Dissection = s$dissection, Primitive = s$primitive,
             check.names = FALSE)
}))
knitr::kable(chk, align = "lrrrrrcc")
```

| Rule                | Prototiles | Inflation factor | Perron-Frobenius eigenvalue | Difference from the squared factor | Area error | Dissection | Primitive |
|:--------------------|-----------:|-----------------:|----------------------------:|-----------------------------------:|-----------:|:----------:|:---------:|
| Penrose P3          |          2 |     1.6180339887 |                2.6180339887 |                                  0 |    1.9e-16 |    TRUE    |   TRUE    |
| Penrose P2          |          2 |     1.6180339887 |                2.6180339887 |                                  0 |    1.9e-16 |    TRUE    |   TRUE    |
| Ammann-Beenker      |          2 |     2.4142135624 |                5.8284271247 |                                  0 |          0 |    TRUE    |   TRUE    |
| Chair               |          1 |     2.0000000000 |                4.0000000000 |                                  0 |          0 |    TRUE    |   TRUE    |
| Sphinx              |          1 |     2.0000000000 |                4.0000000000 |                                  0 |          0 |    TRUE    |   TRUE    |
| Half-hex            |          1 |     2.0000000000 |                4.0000000000 |                                  0 |          0 |    TRUE    |   TRUE    |
| Pinwheel            |          1 |     2.2360679775 |                5.0000000000 |                            8.9e-16 |    4.4e-16 |    TRUE    |   TRUE    |
| Domino              |          1 |     2.0000000000 |                4.0000000000 |                                  0 |          0 |    TRUE    |   TRUE    |
| Danzer sevenfold    |          3 |     2.8019377358 |                7.8508550753 |                            3.6e-15 |    1.9e-16 |    TRUE    |   TRUE    |
| Tübingen triangle   |          4 |     1.6180339887 |                2.6180339887 |                            1.8e-15 |    1.2e-16 |    TRUE    |   TRUE    |
| Socolar dodecagonal |          3 |     3.7320508076 |               13.9282032303 |                            1.8e-15 |    7.7e-02 |   FALSE    |   TRUE    |

  

## 2 Substitution matrix and frequencies

The substitution matrix \\M\\ of a rule has entry \\M\_{ji}\\ equal to
the number of children of type \\j\\ in the decomposition of \\P_i\\, so
that a patch with tile counts \\c \in \mathbb{N}^m\\ becomes, after one
step, a patch with counts \\M c\\, and \\n\\ steps from one tile of type
\\i\\ give the counts \\M^n e_i\\, with \\e_i\\ the \\i\\-th unit
vector. When the children dissect their parent, the area of \\\lambda
P_i\\ equals the sum of the areas of its children, \\\lambda^2 \|P_i\| =
\sum_j M\_{ji} \|P_j\|\\, so the row vector of prototile areas is a left
eigenvector of \\M\\ with eigenvalue \\\lambda^2\\; when \\M\\ is
primitive (some power has all entries positive) the Perron-Frobenius
theorem makes \\\lambda^2\\ the eigenvalue of largest modulus, simple,
with a positive right eigenvector \\v\\, and the normalised counts \\M^n
c / \lVert M^n c \rVert_1\\ converge to \\v / \lVert v \rVert_1\\ for
every non-zero \\c \geq 0\\ [\[2\]](#ref2). The entries of \\v\\ are
therefore the frequencies of the prototiles in every substitution tiling
of the rule, and the table above confirms the identity between the
largest eigenvalue and \\\lambda^2\\ and the primitivity of the matrix
for all 11 rules, and the conservation of area by the children for the
10 rules whose children dissect their parent.

The counts of the patches built by
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)
follow the matrix powers, since one step composes the similarity of
every tile with the similarities of its children; the check below
compares the two for six steps of every rule (four for Socolar’s rule,
whose patches grow by a factor close to 14 per step), without joining
half-tiles, and follows the ratio of thick to thin half-tiles of the
Penrose rhomb rule towards the golden ratio \\\varphi = (1 +
\sqrt{5})/2\\.

``` r
count_error <- vapply(rules$name, function(nm) {
  r <- substitution_rules(nm)
  types <- names(r$prototiles)
  c0 <- as.numeric(types == types[1])
  max(vapply(0:(if (nm == "socolar_12fold") 4 else 6), function(g) {
    st <- substitution_tiling(nm, generations = g, merge = FALSE)$meta$substitution$state
    max(abs(as.numeric(table(factor(st$type, levels = types))) -
              as.vector(Reduce(`%*%`, rep(list(r$matrix), g), diag(length(types))) %*% c0)))
  }, 0))
}, 0)
p3_err <- vapply(9:12, function(g) {
  st <- substitution_tiling("penrose_p3", generations = g, merge = FALSE)$meta$substitution$state
  abs(sum(st$type == "thick") / sum(st$type == "thin") - phi)
}, 0)
p3 <- substitution_tiling("penrose_p3", generations = 12, merge = FALSE)$meta$substitution$state
p3_ratio <- sum(p3$type == "thick") / sum(p3$type == "thin")
p3_factor <- exp(mean(diff(-log(p3_err))))
```

The largest difference between the tile counts and the matrix powers is
0 over all rules and steps, and after 12 steps from one thin half-tile
the patch holds 75,025 half-tiles, whose ratio of thick to thin is
1.6180339882 against \\\varphi = 1.6180339887\\, a difference of \\5.4
\times 10^{-10}\\. From step 9 to step 12 the difference falls by a mean
factor of 6.8541 per step, against \\\varphi^4 = 6.8541\\, the ratio of
the two eigenvalues \\\varphi^{2}\\ and \\\varphi^{-2}\\ of the matrix.

  

## 3 Iterated patches

The rules of the table differ in the rigidity of the orientations that
they produce. The chair, an L-tromino divided into four half-size
chairs, and the domino, a two by one rectangle divided into four
dominoes, keep their tiles at multiples of a right angle; the sphinx, a
hexiamond that divides into four half-size sphinxes of which three are
reflected, and the half-hexagon keep theirs at multiples of 60 degrees;
the Ammann-Beenker rule, with squares halved into chiral triangles, uses
multiples of 45 degrees and the silver mean \\1 + \sqrt{2}\\ as
inflation factor; and the pinwheel, treated next, uses infinitely many.

``` r
# Largest disc inside a polygon with complex vertices P: the grid point inside P
# farthest from the edges, refined once on a finer grid around the first optimum.
inscribed_disc <- function(P) {
  x <- Re(P); y <- Im(P); n <- length(P)
  ex <- x[c(2:n, 1)] - x; ey <- y[c(2:n, 1)] - y
  dist_edges <- function(px, py) {
    do.call(pmin, lapply(seq_len(n), function(k) {
      u <- pmin(1, pmax(0, ((px - x[k]) * ex[k] + (py - y[k]) * ey[k]) / (ex[k]^2 + ey[k]^2)))
      sqrt((px - x[k] - u * ex[k])^2 + (py - y[k] - u * ey[k])^2)
    }))
  }
  best <- function(xr, yr) {
    g <- expand.grid(x = seq(xr[1], xr[2], length.out = 201), y = seq(yr[1], yr[2], length.out = 201))
    g <- g[alhamRa:::.points_in_polygon(g$x, g$y, cbind(x, y)), ]
    d <- dist_edges(g$x, g$y)
    c(g$x[which.max(d)], g$y[which.max(d)], max(d))
  }
  b <- best(range(x), range(y))
  h <- diff(range(x)) / 100
  best(b[1] + c(-h, h), b[2] + c(-h, h))
}
direct_ramp <- grDevices::colorRampPalette(c("#1F4E79", "#3E7CB1", "#8FB8DE", "#E9DFC8"))
mirror_ramp <- grDevices::colorRampPalette(c("#7A1F1F", "#B5651D", "#C9A227", "#E3B23C"))
# Orientation class of every tile from its similarity: rotation angle and
# handedness; direct copies take the blue ramp and mirror images the warm ramp.
orientation_classes <- function(t) {
  st <- t$meta$substitution$state
  i <- t$tiles$half1
  ang <- round((Arg(st$a[i]) %% (2 * pi)) * 1e6) / 1e6
  key <- paste(st$s[i], ang)
  lev <- unique(data.frame(s = st$s[i], ang = ang, key = key))
  lev <- lev[order(-lev$s, lev$ang), ]
  cols <- character(nrow(lev))
  for (h in c(1, -1)) {
    j <- which(lev$s == h)
    if (length(j)) cols[j] <- (if (h == 1) direct_ramp else mirror_ramp)(length(j))
  }
  list(key = key, colours = stats::setNames(cols, lev$key))
}
# Ammann-Beenker tiles after joining: rhombs by the direction of their long
# diagonal modulo pi, squares by the direction of an edge modulo pi / 2.
ab_classes <- function(t) {
  key <- vapply(split(t$coords, t$coords$id)[as.character(t$tiles$id)], function(P) {
    z <- complex(real = P$x, imaginary = P$y)
    if (length(z) == 4L && abs(Mod(z[3] - z[1]) - Mod(z[4] - z[2])) > 1e-6) {
      d <- if (Mod(z[3] - z[1]) > Mod(z[4] - z[2])) z[3] - z[1] else z[4] - z[2]
      sprintf("rhomb %d", round((Arg(d) %% pi) / (pi / 4)) %% 4L)
    } else if (length(z) == 4L) {
      sprintf("square %d", round((Arg(z[2] - z[1]) %% (pi / 2)) / (pi / 4)) %% 2L)
    } else "tri"
  }, "")
  list(key = key, colours = c(`rhomb 0` = "#1F4E79", `rhomb 1` = "#3E7CB1", `rhomb 2` = "#8FB8DE",
                              `rhomb 3` = "#2E6B4F", `square 0` = "#C9A227", `square 1` = "#7A1F1F",
                              tri = "#E9DFC8"))
}
medallion <- function(nm, g, title) {
  r <- substitution_rules(nm)
  t <- substitution_tiling(nm, generations = g, rescale = TRUE)
  P <- r$inflation^g * r$prototiles[[1]]
  stopifnot(abs(range(t$coords$x) - range(Re(P))) < 1e-6, abs(range(t$coords$y) - range(Im(P))) < 1e-6)
  disc <- inscribed_disc(P)
  cl <- if (nm == "ammann_beenker") ab_classes(t) else orientation_classes(t)
  t$tiles$orient <- cl$key
  tc <- clip_tiling(t, 0.98 * disc[3], method = "inside", centre = disc[1:2])
  list(n = nrow(tc$tiles), classes = length(unique(cl$key)),
       plot = quiet_plot(tc, fill = "orient", colours = cl$colours, linewidth = 0.1, border = "grey25") +
         ggtitle(title) + theme(plot.title = element_text(size = 11, colour = ink, hjust = 0.5),
                                legend.position = "none"))
}
med <- list(medallion("chair", 6, "Chair"), medallion("domino", 6, "Domino"),
            medallion("sphinx", 5, "Sphinx"), medallion("half_hex", 5, "Half-hexagon"),
            medallion("ammann_beenker", 4, "Ammann-Beenker"), medallion("pinwheel", 5, "Pinwheel"))
patchwork::wrap_plots(lapply(med, `[[`, "plot"), ncol = 3) +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Each disc is the largest one inside the supertile of its rule, after six steps for the chair and the domino, five for the sphinx, the half-hexagon and the pinwheel and four for Ammann-Beenker, cut with clip_tiling() to %s whole tiles, in that order. Tiles are coloured by orientation: direct copies in blues and mirror images in reds and golds, shaded by rotation angle; Ammann-Beenker rhombs by the direction of their long diagonal and squares by that of their edges.", paste(big(vapply(med, `[[`, 1, "n")), collapse = ", "))),
    theme = caption_theme)
```

![Patches of six substitution
rules](figure/substitution-monotiles/patches-1.png)

Patches of six substitution rules

  

## 4 Orientations of the pinwheel

The pinwheel rule of Conway and Radin [\[3\]](#ref3) acts on the right
triangle \\T\\ with legs 1 and 2. The altitude to the hypotenuse cuts
\\T\\ into two triangles similar to it, with ratios \\1/\sqrt{5}\\ and
\\2/\sqrt{5}\\; the larger is cut into two corner copies at the ends of
its hypotenuse and a two by one rectangle, which is split into two
copies along the diagonal that ends at the midpoint of the long leg of
\\T\\, so that four of the five children meet at that point. Three
children are mirror images of \\T\\ and two are not, and every child is
rotated, relative to its parent, by \\\theta\\ or \\-\theta\\ plus a
multiple of \\\pi/2\\, with \\\theta = \arctan(1/2)\\ and the sign set
by the handedness of the parent. After \\n\\ steps a tile is therefore
rotated by \\k\theta\\ plus a multiple of \\\pi/2\\, with \\\|k\| \le
n\\ and \\k \equiv n \pmod 2\\, and since children of both handednesses
occur at every step, both signs of \\\theta\\ enter the sum from the
second step on.

No multiple of \\\theta\\ is a multiple of \\\pi\\ except \\0\\:
\\e^{i\theta} = (2 + i)/\sqrt{5}\\, so \\e^{2ik\theta} = 1\\ with \\k
\neq 0\\ would give \\(2 + i)^{k} = (2 - i)^{k}\\ in the Gaussian
integers \\\mathbb{Z}\[i\]\\, which is impossible because \\2 + i\\ and
\\2 - i\\ are prime elements of \\\mathbb{Z}\[i\]\\ that do not differ
by a unit, and factorisation in \\\mathbb{Z}\[i\]\\ is unique. The
orientations \\k\theta \bmod \pi/2\\ are therefore pairwise distinct,
and the number of distinct orientations in a patch grows with the number
of steps, whereas every other rule of the table reaches a finite
maximum. Radin showed that in the pinwheel tilings the orientations are
uniformly distributed on the circle [\[3\]](#ref3).

``` r
orient_count <- function(nm, g) {
  st <- substitution_tiling(nm, generations = g, merge = FALSE)$meta$substitution$state
  u <- st$a / Mod(st$a)
  length(unique(paste(st$type, round(Re(u), 8) + 0, round(Im(u), 8) + 0, st$s)))
}
orient <- sapply(c("chair", "sphinx", "ammann_beenker", "pinwheel"),
                 function(nm) vapply(1:7, function(g) orient_count(nm, g), 1))
knitr::kable(data.frame(Steps = 1:7, Chair = orient[, 1], Sphinx = orient[, 2],
                        `Ammann-Beenker` = orient[, 3], Pinwheel = orient[, 4], check.names = FALSE),
             caption = "Distinct orientations of the tiles in a patch")
```

| Steps | Chair | Sphinx | Ammann-Beenker | Pinwheel |
|------:|------:|-------:|---------------:|---------:|
|     1 |     3 |      3 |              7 |        4 |
|     2 |     4 |      7 |             28 |       13 |
|     3 |     4 |     11 |             32 |       22 |
|     4 |     4 |     12 |             32 |       30 |
|     5 |     4 |     12 |             32 |       38 |
|     6 |     4 |     12 |             32 |       46 |
|     7 |     4 |     12 |             32 |       54 |

Distinct orientations of the tiles in a patch

An orientation is counted as the pair formed by the unit rotation and
the handedness of a tile’s similarity, separately for each prototile
type. The chair, the sphinx and the Ammann-Beenker patches stop at 4, 12
and 32 orientations, every combination of a rotation by a multiple of
the angle of the rule (90, 60 and 45 degrees) with a handedness that
occurs in it (the chair has no mirror images) for each of its
prototiles, while the pinwheel count rises by about eight per step and
reaches 54 after seven steps, in a patch of 78,125 triangles.

``` r
pw <- substitution_tiling("pinwheel", generations = 6, rescale = TRUE)
st <- pw$meta$substitution$state
# The long leg of a tile, from 0 to 2 in the prototile, points along Arg(a) for
# both handednesses, since a * 2 and a * Conj(2) coincide.
ang <- (Arg(st$a[pw$tiles$half1]) %% (pi / 2)) / (pi / 2)
cyc <- grDevices::colorRampPalette(c("#1F4E79", "#3E7CB1", "#8FB8DE", "#F5F0E6", "#C9A227", "#7A1F1F", "#1F4E79"))(256)
plot(pw, fill = cyc[1 + floor(255 * ang)], border = "grey20", linewidth = 0.05) +
  labs(caption = wrap90("Pinwheel tiling after six steps (15,625 triangles), each tile coloured by the direction of its long leg modulo a right angle on a cyclic ramp; substitution_tiling() with rescale = TRUE.")) +
  caption_theme
```

![Pinwheel patch coloured by
orientation](figure/substitution-monotiles/pinwheel-plot-1.png)

Pinwheel patch coloured by orientation

  

## 5 Danzer and Tübingen triangles

``` r
# Share of the interior bases of golden triangles that another golden triangle
# shares: the base joins vertices 1 and 2 of a Tübingen triangle and vertices 2
# and 3 of a thin Penrose half.
shared_bases <- function(t, types, idx) {
  top <- tiling_topology(t)
  keys <- unlist(lapply(t$tiles$id[t$tiles$type %in% types], function(i) {
    paste(sort(top$corner_vertex[t$coords$id == i][idx]), collapse = "-")
  }))
  ek <- paste(pmin(top$edges$v1, top$edges$v2), pmax(top$edges$v1, top$edges$v2), sep = "-")
  interior <- keys %in% ek[top$edges$multiplicity == 2L]
  mean(table(keys)[keys[interior]] == 2L)
}
seed_golden <- data.frame(type = "golden_L", a = 1 + 0i, b = 0 + 0i, s = 1L)
tt_share <- shared_bases(substitution_tiling("tuebingen", 8, seed = seed_golden, merge = FALSE),
                         c("golden_L", "golden_R"), 1:2)
p3_share <- shared_bases(substitution_tiling("penrose_p3", 8, merge = FALSE), "thin", 2:3)
# Every tile direction is a multiple of pi/7 or of pi/5.
for (m in list(c("danzer_7fold", 7, 4), c("tuebingen", 5, 8))) {
  st <- substitution_tiling(m[1], generations = as.integer(m[3]), merge = FALSE)$meta$substitution$state
  k <- Arg(st$a) / (pi / as.numeric(m[2]))
  stopifnot(max(abs(k - round(k))) < 1e-9)
}
```

Two further rules of the table subdivide triangles, and their tiles
point in directions that are multiples of \\\pi/7\\ and of \\\pi/5\\.
Danzer’s sevenfold rule acts on the triangles \\T_2\\, \\T_4\\ and
\\T_5\\ with angles \\(1, 2, 4)\pi/7\\, \\(1, 3, 3)\pi/7\\ and \\(2, 2,
3)\pi/7\\, whose sides opposite an angle \\k\pi/7\\ have length
\\\sin(k\pi/7)\\. Its inflation factor is \\\lambda = 1 + 2\cos(\pi/7)
\approx 2.8019\\, and an arrow on the base makes each of the two
isosceles triangles chiral [\[10\]](#ref10). The arrow on the short edge
of \\T_4\\ is used here in the direction opposite to the printed figure,
as the Tilings Encyclopedia records [\[11\]](#ref11); with the printed
arrow the patches are not edge to edge. The Tübingen triangle rule of
Baake, Kramer, Schlottmann and Zeidler [\[12\]](#ref12) uses the golden
triangle and the golden gnomon of the Penrose rhomb rule, each in a
left- and a right-handed version, with \\\lambda = \varphi\\, but places
the children with other handednesses. After eight steps from a golden
triangle, 13.5 per cent of the interior bases of golden triangles are
shared with another golden triangle, against 100 per cent of those of
the thin halves in the Penrose rule, so the Tübingen triangles do not
pair into rhombs.

``` r
tri_panel <- function(nm, g, colours, title) {
  r <- substitution_rules(nm)
  t <- substitution_tiling(nm, generations = g, rescale = TRUE)
  disc <- inscribed_disc(r$inflation^g * r$prototiles[[1]])
  tc <- clip_tiling(t, 0.98 * disc[3], method = "inside", centre = disc[1:2])
  list(n = nrow(tc$tiles),
       plot = quiet_plot(tc, fill = "type", colours = colours, linewidth = 0.1, border = "grey25") +
         ggtitle(title) + theme(plot.title = element_text(size = 11, colour = ink, hjust = 0.5),
                                legend.position = "none"))
}
tri <- list(tri_panel("danzer_7fold", 5, c(T2 = "#1F4E79", T4 = "#C9A227", T5 = "#7A1F1F"), "Danzer sevenfold"),
            tri_panel("tuebingen", 10, c(gnomon_L = "#C9A227", gnomon_R = "#7A1F1F",
                                         golden_L = "#1F4E79", golden_R = "#8FB8DE"), "Tübingen triangle"))
patchwork::wrap_plots(lapply(tri, `[[`, "plot"), ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Each disc is the largest one inside the supertile of the first prototile of its rule, after five steps of Danzer's rule from T2 and ten steps of the Tübingen rule from a left-handed gnomon, cut with clip_tiling() to %s and %s whole tiles. Danzer's triangles T2, T4 and T5 are in blue, gold and red; the Tübingen gnomons are in gold (left-handed) and red (right-handed) and the golden triangles in dark and light blue, in the same order.", big(tri[[1]]$n), big(tri[[2]]$n))),
    theme = caption_theme)
```

![Patches of the Danzer and Tübingen
rules](figure/substitution-monotiles/triangles-1.png)

Patches of the Danzer and Tübingen rules

  

## 6 Socolar’s dodecagonal rule

Socolar’s dodecagonal rule acts on a regular hexagon, a square and a
rhombus with an angle of \\30^\circ\\, all with unit edges, so that the
edges of a patch point in the twelve directions \\k\pi/6\\, \\k = 0,
\dots, 11\\; its inflation factor \\\lambda = 2 + \sqrt{3}\\ is the
fundamental unit of \\\mathbb{Z}\[\sqrt{3}\]\\, as \\\varphi\\ and \\1 +
\sqrt{2}\\ are those of \\\mathbb{Z}\[\varphi\]\\ and
\\\mathbb{Z}\[\sqrt{2}\]\\ for the Penrose and the Ammann-Beenker rules
[\[13\]](#ref13). The subdivision of the hexagon breaks the symmetry of
its shape and that of the square keeps only a mirror along one diagonal,
so arrows on the tiles fix the orientation of each subdivision; the
arrows also break the remaining mirrors of the square and of the
rhombus, in anticipation of the matching rules, and every marked tile
therefore occurs in two versions related by a reflection, the children
of a reflected tile being the reflections of its children. In
`substitution_rules("socolar_12fold")` the arrow of a tile is recorded
by the vertex order of its prototile, and the version by the handedness
\\s\\ of its similarity, with \\s = 1\\ for a direct copy and \\s = -1\\
for a reflected one.

The rule is given only by a drawing, Fig. 1(c) of [\[13\]](#ref13), in
which each tile is shown with its children, and the children drawn are
not a dissection of the tile: every edge of the inflated parent is
crossed by one child hexagon whose centre lies at distance \\1/2\\ from
the edge, in units of the child edge, on one side of it or the other,
and part of the inflated square and of the inflated rhombus is covered
only by children of their neighbours. The package assigns each child of
the figure to the parent that contains its centroid. No centroid lies on
the boundary of its parent, so every tile of an iterated patch is
produced once, and the children so assigned give the substitution
matrix, with rows and columns in the order hexagon, square, rhombus, \\M
= \begin{pmatrix} 7 & 4 & 0 \\ 12 & 1 & 6 \\ 12 & 4 & 3 \end{pmatrix}.\\
Its characteristic polynomial \\\det(xI - M)\\, with \\I\\ the \\3
\times 3\\ identity, factors as \\(x + 3)(x^2 - 14x + 1)\\, with roots
\\-3\\ and \\7 \pm 4\sqrt{3} = \lambda^{\pm 2}\\; the Perron-Frobenius
eigenvalue is therefore \\\lambda^2\\ although the children do not
dissect their parents, and the eigenvector \\(1, \sqrt{3}, \sqrt{3})\\
gives the ratio of the frequencies of hexagons, squares and rhombi
stated in Eq. (3) of [\[13\]](#ref13). The children of the hexagon have
the area of the inflated hexagon, whereas those of the square lack \\4 -
2\sqrt{3}\\ and those of the rhombus exceed by the same amount, so the
row vector \\a = (3\sqrt{3}/2, 1, 1/2)\\ of prototile areas obeys \\a M
= \lambda^2 a + (4 - 2\sqrt{3})(0, -1, 1)\\; the area error of the
table, \\104 - 60\sqrt{3} \approx 0.077\\, is the excess of the rhombus
relative to the area of the inflated rhombus. The row vector \\(0, 1,
-1)\\ is a left eigenvector of \\M\\ with eigenvalue \\-3\\, so one step
multiplies the difference between the numbers of squares and of rhombi
by \\-3\\: the difference vanishes in every supertile of a hexagon,
where the ratio of squares to hexagons approaches \\\sqrt{3}\\ by a
factor \\\lambda^{-4}\\ per step, and it equals \\\pm 3^n\\ after \\n\\
steps from a square or a rhombus, while area is conserved on average
through the equal frequencies of squares and rhombi.

``` r
so <- substitution_rules("socolar_12fold")
so_lam <- so$inflation
so_sig <- function(z, s) ifelse(s == 1L, z, Conj(z))
# Tile keys from the rounded vertex sets, so that a patch and its mirror image
# compare as sets.
so_keys <- function(t) {
  sp <- split(t$coords, t$coords$id)
  sort(paste(t$tiles$type, vapply(sp, function(d) {
    z <- round(complex(real = d$x, imaginary = d$y), 6)
    paste(sort(sprintf("%.6f,%.6f", Re(z) + 0, Im(z) + 0)), collapse = ";")
  }, "")))
}
# Three steps from each marked prototile: edge multiplicities, vertices near the
# centre of the supertile, repeated tiles, edge directions and the mirror image.
so_geom <- do.call(rbind, lapply(names(so$prototiles), function(ty) {
  do.call(rbind, lapply(c(1L, -1L), function(sg) {
    seed <- data.frame(type = ty, a = 1 + 0i, b = 0 + 0i, s = sg)
    t <- substitution_tiling(so, 3, seed = seed, rescale = TRUE)
    top <- tiling_topology(t)
    v <- top$vertices
    cen <- so_lam^3 * so_sig(mean(so$prototiles[[ty]]), sg)
    rad <- (if (ty == "rhombus") 0.12 else 0.3) * so_lam^3
    inner <- Mod(complex(real = v$x, imaginary = v$y) - cen) < rad
    k <- unlist(lapply(split(t$coords, t$coords$id), function(d) {
      Arg(diff(complex(real = c(d$x, d$x[1]), imaginary = c(d$y, d$y[1]))))
    })) / (pi / 6)
    mirror <- if (sg == 1L) {
      tm <- substitution_tiling(so, 3, seed = transform(seed, s = -1L), rescale = TRUE)
      tm$coords$y <- -tm$coords$y
      identical(so_keys(tm), so_keys(t))
    } else NA
    data.frame(seed = ty, s = sg, tiles = nrow(t$tiles), max_mult = max(top$edges$multiplicity),
               inner = sum(inner), bad = sum(v$boundary[inner] | abs(v$angle_sum[inner] - 2 * pi) > 1e-9),
               duplicates = anyDuplicated(so_keys(t)), dir_error = max(abs(k - round(k))),
               directions = length(unique(round(k) %% 12)), mirror = mirror)
  }))
}))
stopifnot(so_geom$max_mult <= 2, so_geom$bad == 0, so_geom$duplicates == 0, so_geom$directions == 12,
          isTRUE(all(so_geom$mirror, na.rm = TRUE)))
# Overlap: summed tile area against the area of the union, two steps from a hexagon.
so_t2 <- substitution_tiling(so, 2, rescale = TRUE)
so_polys <- lapply(split(so_t2$coords, so_t2$coords$id), function(d) list(x = d$x, y = d$y))
so_union <- polyclip::polyclip(so_polys[1], so_polys[-1], op = "union", eps = 1e-12, x0 = 0, y0 = 0)
so_overlap <- sum(vapply(so_polys, function(p) abs(signed_area(p$x, p$y)), 0)) -
  abs(sum(vapply(so_union, function(q) signed_area(q$x, q$y), 0)))
# Children that the figure draws outside their parent (type, rotation k in units
# of pi/6, handedness, translation (n0 + n1 z + n2 z^2 + n3 z^3) / 2 with
# z = exp(i pi/6), in child units of the inflated parent): each must be produced
# by a neighbouring parent, with the same position and arrow.
so_z <- exp(1i * pi / 6)
so_extra <- list(hexagon = c("hexagon 0 1 4 4 -2 -4", "hexagon 4 1 -2 0 4 4", "hexagon 6 -1 -2 -4 -2 0"),
                 rhombus = c("hexagon 3 -1 0 2 2 0", "hexagon 9 -1 6 6 0 -2", "hexagon 4 1 4 6 2 0",
                             "hexagon 10 1 2 2 0 -2"))
so_st3 <- substitution_tiling(so, 3, rescale = TRUE)$meta$substitution$state
so_st2 <- substitution_tiling(so, 2, rescale = TRUE)$meta$substitution$state
so_st2$a <- so_st2$a * so_lam
so_st2$b <- so_st2$b * so_lam
so_tkey <- function(type, a, b, s) {
  paste(type, s, round(Re(a), 6) + 0, round(Im(a), 6) + 0, round(Re(b), 6) + 0, round(Im(b), 6) + 0)
}
so_have <- so_tkey(so_st3$type, so_st3$a, so_st3$b, so_st3$s)
so_drawn <- c(found = 0, checked = 0, parents = 0)
for (p in names(so_extra)) {
  i <- which(so_st2$type == p & Mod(so_st2$b) < 0.25 * so_lam^3)
  so_drawn["parents"] <- so_drawn["parents"] + length(i)
  for (row in so_extra[[p]]) {
    f <- strsplit(row, " ")[[1]]
    ca <- so_z^as.numeric(f[2]) / so_lam
    cb <- sum(as.numeric(f[4:7]) * so_z^(0:3)) / 2 / so_lam
    k <- so_tkey(f[1], so_st2$a[i] * so_sig(ca, so_st2$s[i]), so_st2$a[i] * so_sig(cb, so_st2$s[i]) + so_st2$b[i],
                 so_st2$s[i] * as.integer(f[3]))
    so_drawn <- so_drawn + c(sum(k %in% so_have), length(k), 0)
  }
}
stopifnot(so_drawn[["found"]] == so_drawn[["checked"]])
# Tile counts in the disc of radius lambda^4 / 4 around the centre of a four-step
# hexagon supertile, and ratios of whole supertiles from the matrix powers.
so_st4 <- substitution_tiling(so, 4, rescale = TRUE)$meta$substitution$state
so_cen4 <- so_st4$a * so_sig(vapply(so$prototiles, mean, 0i)[so_st4$type], so_st4$s) + so_st4$b
so_counts <- table(factor(so_st4$type[Mod(so_cen4) < 0.25 * so_lam^4], levels = names(so$prototiles)))
so_pow <- function(n, e) as.vector(Reduce(`%*%`, rep(list(so$matrix), n), diag(3)) %*% e)
so_dev <- vapply(1:5, function(n) { v <- so_pow(n, c(1, 0, 0)); v[2] / v[1] - sqrt(3) }, 0)
so_rate <- exp(mean(log(so_dev[-1] / so_dev[-5])))
so_diff <- vapply(1:6, function(n) { v <- so_pow(n, c(0, 1, 0)); v[2] - v[3] }, 0)
stopifnot(so_diff == (-3)^(1:6), all(vapply(1:6, function(n) diff(so_pow(n, c(1, 0, 0))[2:3]), 0) == 0))
```

Because children cross the boundaries of their parents, neither the
matrix nor the areas show that the patches are tilings, and the checks
above work on the geometry of the patches. After three steps from each
of the six marked prototiles, the three shapes in their two versions,
with 1,257 to 6,031 tiles, no edge belongs to more than two tiles and no
tile is repeated; each of the 3,502 vertices near the centre of the six
supertiles has corner angles summing to \\2\pi\\ and no edge used by a
single tile, so no vertex lies inside another tile’s edge and the
patches have neither gaps nor overlaps there. The summed area of the 433
tiles after two steps from a hexagon exceeds the area of their union by
\\6.3 \times 10^{-11}\\, the reflected seed gives the reflected patch,
and the edges point in all twelve directions \\k\pi/6\\, to within \\2.6
\times 10^{-14}\\ of a multiple. Each of the 7 children that the figure
draws outside their parent, attached to the 13 hexagons and rhombi near
the centre of a three-step patch, 45 placements in all, is produced by a
neighbouring parent with the same position and arrow; this tests the
arrows read from the figure, which the assigned children alone do not
constrain. In the disc of radius \\\lambda^4/4\\ around the centre of a
four-step supertile of the hexagon, the counts of hexagons, squares and
rhombi are 1,411, 2,460 and 2,460, in the ratio \\1 : 1.7434 : 1.7434\\
against \\\sqrt{3} \approx 1.7321\\; over whole supertiles of the
hexagon the ratio of squares to hexagons departs from \\\sqrt{3}\\ by
\\1.8 \times 10^{-2}\\ after one step and by \\1.3 \times 10^{-11}\\
after five, a mean factor of 0.005161 per step against \\\lambda^{-4} =
0.005155\\, and after \\n = 1, \dots, 6\\ steps from a square the
difference between squares and rhombi is \\(-3)^n\\.

``` r
so_pal <- alhambra_palette("embajadores", n = 3)
names(so_pal) <- names(so$prototiles)
so_tint <- function(col, f) {
  grDevices::rgb(t(grDevices::col2rgb(col) * (1 - f) + as.vector(grDevices::col2rgb(paper)) * f), maxColorValue = 255)
}
so_cols <- c(stats::setNames(so_pal, paste(names(so_pal), "direct")),
             stats::setNames(so_tint(so_pal, 0.55), paste(names(so_pal), "mirror")))
so_t3 <- substitution_tiling(so, 3, rescale = TRUE)
so_cut <- min(0.98 * inner_radius(so_t3, c(0, 0), 0.5 * so_lam^3), 14)
so_t3$tiles$cls <- paste(so_t3$tiles$type, ifelse(so_t3$tiles$orientation == 1L, "direct", "mirror"))
so_tc <- clip_tiling(so_t3, so_cut, method = "inside", centre = c(0, 0))
# Arrow of every tile along the tip of its marker: down in the hexagon and the
# square, along the first edge in the rhombus, mapped by the tile's similarity.
so_st <- so_t3$meta$substitution$state
j <- so_tc$tiles$half1
so_dir <- c(hexagon = -1i, square = -1i, rhombus = 1 + 0i)
so_c <- so_st$a[j] * so_sig(vapply(so$prototiles, mean, 0i)[so_st$type[j]], so_st$s[j]) + so_st$b[j]
so_d <- so_st$a[j] * so_sig(so_dir[so_st$type[j]], so_st$s[j])
so_len <- ifelse(so_st$type[j] == "rhombus", 0.26, 0.36)
so_arrows <- data.frame(x = Re(so_c - so_len * so_d), y = Im(so_c - so_len * so_d),
                        xend = Re(so_c + so_len * so_d), yend = Im(so_c + so_len * so_d))
so_patch <- quiet_plot(so_tc, fill = "cls", colours = so_cols, linewidth = 0.2, border = "grey25") +
  geom_segment(data = so_arrows, aes(x = x, y = y, xend = xend, yend = yend), inherit.aes = FALSE,
               colour = ink, linewidth = 0.3, arrow = grid::arrow(length = grid::unit(1.1, "mm"), type = "closed")) +
  labs(title = NULL, subtitle = NULL, caption = NULL) + theme(legend.position = "none")
so_rule <- quiet_plot(so, palette = "embajadores") + labs(title = NULL, subtitle = NULL, caption = NULL) +
  theme(legend.position = "none", plot.background = element_rect(fill = paper, colour = NA),
        panel.background = element_rect(fill = paper, colour = NA))
patchwork::wrap_plots(list(so_rule, so_patch), ncol = 2, widths = c(1, 1.45)) +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Left: the hexagon, the square and the 30-degree rhombus of substitution_rules(\"socolar_12fold\"), each beside the children assigned to it, which cross the parent outline. Right: the patch after three steps from a hexagon, cut with clip_tiling() to the %s whole tiles inside the disc of radius %.0f edges; hexagons in blue, squares in gold and rhombi in red, direct copies dark and reflected copies light, each with an arrow along the tip of its marker.", big(nrow(so_tc$tiles)), so_cut)),
    theme = caption_theme)
```

![Socolar's dodecagonal rule and a
patch](figure/substitution-monotiles/socolar-plot-1.png)

Socolar’s dodecagonal rule and a patch

  

## 7 The monotile problem

Whether a set of tiles can tile the plane only non-periodically was
first asked for square tiles with coloured edges: Berger proved that no
algorithm decides whether such a set tiles the plane and, on the way,
constructed an aperiodic set [\[4\]](#ref4), Robinson simplified the
construction to a small set of polygons with edge markings
[\[5\]](#ref5), and Penrose reduced the number of prototiles to two, the
kite and dart and the thick and thin rhombs, with matching rules
[\[6\]](#ref6). The question of a single tile, the einstein problem,
stayed open: Socolar and Taylor described a hexagonal tile that is
aperiodic when its markings enforce rules between tiles that do not
touch [\[7\]](#ref7). In 2023 Smith, Myers, Kaplan and Goodman-Strauss
announced the hat, a polykite of eight kites that tiles the plane, but
only non-periodically, by its shape alone [\[8\]](#ref8); every tiling
by hats uses reflected copies, and the same authors then showed that
Tile(1,1), a relative of the hat, tiles only non-periodically when
reflections are forbidden, and that curving its edges gives the spectre,
which tiles only non-periodically even when reflections are allowed
[\[9\]](#ref9).

The constructions of this section follow the substitutions in those
papers, as implemented in the BSD-licensed applications hatviz and
spectreviz of Kaplan, which
[`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)
and
[`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)
port. A substitution builds a tiling; it does not prove that the tile
admits no periodic tiling, which is the content of the two papers and is
not reproduced here.

  

## 8 Hat and metatiles

The hat is the polygon with 13 vertices on the triangular lattice whose
edges have lengths 1 and \\\sqrt{3}\\, with one edge of length 2 that
joins two collinear unit edges; it is the union of eight kites of the
deltoidal trihexagonal tiling, each with two edges of length 1, two of
length \\\sqrt{3}\\ and area \\\sqrt{3}\\, so its area is \\8\sqrt{3}\\.
The hats of a tiling group into four metatiles: H (three hats and one
reflected hat), T (one hat), P (two hats) and F (two hats). One step
places the metatiles of the current level into a fixed patch of 29
metatiles by matching their edges and cuts four larger metatiles out of
it, so that the substitution matrix of the metatiles, in the order H, T,
P, F and with the convention of the previous section, is

``` r
h_mat <- hat_tiling(0)$meta$matrix
h_eig <- eigen(h_mat)
h_lead <- Re(h_eig$values[1])
h_vec <- Re(h_eig$vectors[, 1]) / sum(Re(h_eig$vectors[, 1]))
hats_per <- c(H = 4, T = 1, P = 2, F = 2)
refl_limit <- h_vec[1] / sum(h_vec * hats_per)
h_counts <- vapply(0:6, function(g) sum(as.vector(Reduce(`%*%`, rep(list(h_mat), g), diag(4)) %*% c(1, 0, 0, 0)) * hats_per), 0)
h_built <- vapply(0:4, function(g) nrow(hat_tiling(g, outlines = FALSE)$tiles), 0)
h5 <- hat_tiling(5, outlines = FALSE)
refl_obs <- mean(h5$tiles$type == "H1")
h_mat
#>      parent
#> child H T P F
#>     H 3 1 2 2
#>     T 1 0 0 0
#>     P 3 0 1 1
#>     F 3 0 2 3
round(Re(h_eig$values), 9)
#> [1]  6.854102  1.000000 -1.000000  0.145898
```

\\M\_{\mathrm{hat}} = \begin{pmatrix} 3 & 1 & 2 & 2 \\ 1 & 0 & 0 & 0 \\
3 & 0 & 1 & 1 \\ 3 & 0 & 2 & 3 \end{pmatrix},\\

where column \\i\\ lists the children of metatile \\i\\: the new H
contains three H, one T, three P and three F. Its eigenvalue of largest
modulus is 6.854101966250, equal to \\\varphi^4 = (7 + 3\sqrt{5})/2\\ to
\\2.7 \times 10^{-15}\\, and the others are \\-1\\, \\1\\ and
0.145898034, which is \\\varphi^{-4}\\ to \\8 \times 10^{-17}\\, so the
number of hats grows by \\\varphi^4\\ per step and lengths by
\\\varphi^2\\. One H metatile expands to 4, 25, 169, 1,156, 7,921,
54,289, 372,100 hats after 0 to 6 steps, and
[`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)
returns those counts for the five steps built here (4, 25, 169, 1,156,
7,921). Each H metatile of level 0 holds one reflected hat, so the limit
frequency of reflected hats is the H entry of the Perron-Frobenius
vector divided by the mean number of hats per metatile, 0.127322, which
agrees with \\1/(1 + \varphi^4)\\ to \\2.8 \times 10^{-17}\\; the patch
of 54,289 hats after five steps holds a fraction 0.127319 of reflected
hats.

``` r
h4 <- hat_tiling(4)
r_hat <- inner_radius(h4, c(0, 0), 90)
h4c <- clip_tiling(h4, 0.97 * r_hat, method = "inside")
hat_cols <- c(H1 = "#1F4E79", H = "#8FB8DE", T = "#F5F0E6", P = "#E9DFC8", F = "#C9A227")
ol <- h4$meta$outlines
ol1 <- ol[ol$level == 1, ]
keep <- tapply(ol1$x^2 + ol1$y^2, ol1$id, max) < (0.97 * r_hat)^2
ol1 <- ol1[ol1$id %in% as.integer(names(keep)[keep]), ]
plot(h4c, colours = hat_cols, linewidth = 0.1, border = "grey25") +
  geom_polygon(data = ol1, aes(x = .data$x, y = .data$y, group = .data$id), inherit.aes = FALSE,
               fill = NA, colour = "#7A1F1F", linewidth = 0.4) +
  labs(caption = wrap90(sprintf("Hats after four steps from one H metatile, cut to the %s hats inside a disc of radius %.0f; hat_tiling() colours each hat by its metatile: reflected hats (H1) in lapis, the other hats of H in pale blue, T in ivory, P in sand and F in gold. Red outlines: metatiles of the first level, the polygons of the construction.", big(nrow(h4c$tiles)), 0.97 * r_hat))) +
  caption_theme
```

![Hat tiling with its metatiles of the first
level](figure/substitution-monotiles/hat-plot-1.png)

Hat tiling with its metatiles of the first level

The reflected hats sit one in every H metatile and form a sparse, never
periodic array; the outlines of the metatiles of the first level are the
polygons used to place them, which follow the hats closely but not
exactly.

  

## 9 Tile(1,1) and the spectre

Tile(a, b) denotes the polygon obtained from the hat, read with its edge
of length 2 as two unit edges, by giving its unit edges the length \\a\\
and its edges of length \\\sqrt{3}\\ the length \\b\\ while keeping the
turning angles; the polygon closes for every \\a, b \> 0\\, since the
unit edges point in directions that are multiples of 60 degrees and the
others in the directions between them, and the two vector sums vanish
separately. The hat is Tile(1, \\\sqrt{3}\\), the turtle is
Tile(\\\sqrt{3}\\, 1), and Tile(1,1) is equilateral, with 14 edges of
unit length [\[9\]](#ref9). Tile(1,1) tiles the plane periodically when
reflected copies are allowed and only non-periodically when they are
not; replacing each of its edges by a curve that bulges alternately to
the two sides gives the spectre, which admits only non-periodic tilings
even when reflected copies are allowed, and those tilings contain no
reflected copy [\[9\]](#ref9).
[`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)
builds the tilings by Tile(1,1) through a substitution on nine clusters:
Gamma, the mystic, holds two tiles, and Delta, Theta, Lambda, Xi, Pi,
Sigma, Phi and Psi hold one each. One step places eight copies of the
current clusters with rotations by multiples of 60 degrees and one
reflection of the whole system, the Gamma supertile leaving its third
place empty, and the reflection, applied at every level, keeps all tiles
of one handedness.

``` r
s_mat <- spectre_tiling(0)$meta$matrix
s_eig <- eigen(s_mat)
s_lead <- Re(s_eig$values[1])
s_vec <- Re(s_eig$vectors[, 1]) / sum(Re(s_eig$vectors[, 1]))
names(s_vec) <- rownames(s_mat)
tiles_per <- c(2, rep(1, 8))
gamma2_limit <- s_vec["Gamma"] / sum(s_vec * tiles_per)
s_counts <- vapply(0:5, function(g) nrow(spectre_tiling(g, shape = "tile11")$tiles), 0)
s5 <- spectre_tiling(5, shape = "tile11")
ht5 <- spectre_tiling(4, shape = "hats_turtles")
c(eigenvalue = s_lead, gamma_row = unique(s_mat["Gamma", ]))
#> eigenvalue  gamma_row 
#>   7.872983   1.000000
```

The substitution matrix has eigenvalue of largest modulus
7.872983346207, equal to \\4 + \sqrt{15}\\ to \\8.9 \times 10^{-16}\\,
and one Delta cluster expands to 1, 9, 71, 559, 4,401, 34,649 tiles
after 0 to 5 steps. Every supertile contains exactly one Gamma cluster
(the Gamma row of the matrix is constant and equal to 1), so the
frequency of Gamma among the clusters of a level is the ratio of the
numbers of clusters at consecutive levels, which tends to \\(4 +
\sqrt{15})^{-1} = 4 - \sqrt{15}\\; the Perron-Frobenius vector gives
0.127017 against \\4 - \sqrt{15} = 0.127017\\. The second tile of the
mystic therefore has frequency 0.112702 among all tiles, and the patch
of 34,649 tiles after five steps holds a fraction 0.112702. The same
substitution with the hat in the place of Tile(1,1) and the turtle in
the place of the second tile of each mystic gives a tiling by hats with
sparse turtles, one of the two tilings by hats and turtles that Smith
and coauthors relate to every tiling by spectres [\[9\]](#ref9), in
which turtles have that frequency; after four steps the patch holds 496
turtles among 4,401 tiles.

``` r
sp4 <- spectre_tiling(4)
c_sp <- colMeans(centroids(sp4))
r_sp <- inner_radius(sp4, c_sp, 60)
sp4c <- clip_tiling(sp4, 0.97 * r_sp, method = "inside", centre = c_sp)
ht4 <- spectre_tiling(4, shape = "hats_turtles")
c_ht <- colMeans(centroids(ht4))
r_ht <- inner_radius(ht4, c_ht, 90)
ht4c <- clip_tiling(ht4, 0.97 * r_ht, method = "inside", centre = c_ht)
sp_cols <- c(Gamma1 = "#1F4E79", Gamma2 = "#7A1F1F", Delta = "#3E7CB1", Theta = "#C9A227",
             Lambda = "#E3B23C", Xi = "#8FB8DE", Pi = "#2E6B4F", Sigma = "#6B8F71",
             Phi = "#E9DFC8", Psi = "#F5F0E6")
p_sp <- quiet_plot(sp4c, colours = sp_cols, linewidth = 0.12, border = "grey25") +
  ggtitle("Spectres") + theme(plot.title = element_text(size = 11, hjust = 0.5))
p_ht <- quiet_plot(ht4c, fill = "shape", colours = c(hat = "#8FB8DE", turtle = "#C9A227"),
                   linewidth = 0.1, border = "grey25") +
  ggtitle("Hats and turtles") + theme(plot.title = element_text(size = 11, hjust = 0.5))
patchwork::wrap_plots(p_sp, p_ht, ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Left: %s spectres after four steps from a Delta cluster, coloured by cluster, the second tile of each mystic in red. Right: the same substitution with hats in the place of Tile(1,1) and a turtle (gold) in the place of the second tile of each mystic, %s tiles; both cut to a disc with clip_tiling().", big(nrow(sp4c$tiles)), big(nrow(ht4c$tiles)))),
    theme = caption_theme)
```

![Spectre tiling and the equivalent tiling by hats and
turtles](figure/substitution-monotiles/spectre-plot-1.png)

Spectre tiling and the equivalent tiling by hats and turtles

  

## 10 Validation of the monotile patches

A substitution that places tiles by matching edges can fail silently, by
a misplaced child that overlaps a neighbour or leaves a gap, so every
patch is tested as a covering. The tiles are united with
[`polyclip::polysimplify()`](https://rdrr.io/pkg/polyclip/man/polysimplify.html);
a patch that covers a simply connected region without overlaps gives one
contour of non-negligible area, no hole, and a union whose area equals
the summed tile areas. A negative control removes one tile near the
centre of a hat patch, which must appear as one hole.

``` r
h3 <- hat_tiling(3)
cases <- list(`Hats, 3 steps` = h3, `Hats, 4 steps` = h4,
              `Tile(1,1), 3 steps` = spectre_tiling(3, shape = "tile11"),
              `Spectres, 3 steps` = spectre_tiling(3, curve_points = 4),
              `Hats and turtles, 3 steps` = spectre_tiling(3, shape = "hats_turtles"),
              `Turtles and hats, 3 steps` = spectre_tiling(3, shape = "turtles_hats"))
val <- do.call(rbind, lapply(names(cases), function(nm) {
  u <- union_check(cases[[nm]])
  data.frame(Patch = nm, Tiles = big(nrow(cases[[nm]]$tiles)), Regions = u[["regions"]],
             Holes = u[["holes"]], `Relative overlap` = formatC(u[["overlap"]], format = "e", digits = 1),
             check.names = FALSE)
}))
cen3 <- centroids(h3)
mid <- which.min(rowSums(sweep(cen3, 2, colMeans(cen3))^2))
control <- union_check(h3, keep = -mid)
# Congruence: every hat has the edge lengths and the area of the prototile.
edge_sets <- vapply(split(h4$coords, h4$coords$id), function(P) {
  Q <- cbind(P$x, P$y)
  paste(round(sort(sqrt(rowSums((Q - Q[c(2:nrow(Q), 1), ])^2))), 9), collapse = " ")
}, "")
hat_area <- vapply(split(h4$coords, h4$coords$id), function(P) signed_area(P$x, P$y), 0)
proto <- alhamRa:::.hat_outline()
mirrored <- sign(hat_area) != sign(signed_area(proto[, 1], proto[, 2]))
mismatch <- sum(mirrored != (h4$tiles$type == "H1"))
s4 <- spectre_tiling(4, shape = "tile11")
s4_area <- vapply(split(s4$coords, s4$coords$id), function(P) signed_area(P$x, P$y), 0)
knitr::kable(val, align = "lrrrr", caption = "Covering tests of the monotile patches")
```

| Patch                     | Tiles | Regions | Holes | Relative overlap |
|:--------------------------|------:|--------:|------:|-----------------:|
| Hats, 3 steps             | 1,156 |       1 |     0 |          3.4e-08 |
| Hats, 4 steps             | 7,921 |       1 |     0 |          7.4e-09 |
| Tile(1,1), 3 steps        |   559 |       1 |     0 |          2.9e-08 |
| Spectres, 3 steps         |   559 |       1 |     0 |          3.1e-08 |
| Hats and turtles, 3 steps |   559 |       1 |     0 |          2.0e-08 |
| Turtles and hats, 3 steps |   559 |       1 |     0 |          3.0e-08 |

Covering tests of the monotile patches

Every patch covers one region without holes, with a relative excess of
tile area over the union of at most \\3 \times 10^{-8}\\, far below the
share of a single tile in the largest patch, \\1 \times 10^{-4}\\; the
control without hat 598 reports 1 hole. The 7,921 hats of the patch
after four steps share a single multiset of edge lengths, six of length
1, six of length \\\sqrt{3}\\ and one of length 2, and their unsigned
areas lie within \\8 \times 10^{-12}\\ of \\8\sqrt{3}\\. The 1,009 hats
whose signed area has the sign opposite to that of the prototile, the
mirror images, and the 1,009 hats labelled H1 differ in 0 tiles. The
4,401 tiles of the Tile(1,1) patch after four steps all have the signed
area of the prototile, 8.1961524227, to \\9 \times 10^{-12}\\: no tile
is reflected.

  

## 11 Limits of the constructions

A patch returned by
[`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)
or
[`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)
is the expansion of one supertile, whose outline is irregular and
becomes fractal for the spectre, so a round picture needs
[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md)
and a radius inside the covered region, found here by sampling a polar
grid. The outlines of the metatiles of level one and above are the
polygons of the construction, which guide the placement of the next
level and do not follow the boundaries of their hats; only the hats
themselves are exact. The substitution matrices, eigenvalues and
frequencies are algebraic facts about the rules, and the covering tests
confirm the geometry of the patches up to the sizes tested, but neither
proves aperiodicity, which rests on the arguments of the original papers
[\[8\]](#ref8), [\[9\]](#ref9); likewise the pinwheel’s uniform
distribution of orientations is Radin’s theorem and is not measured
here. Socolar’s dodecagonal rule is read from a drawing, and the
agreement of its children with the printed figure rests on the checks of
its section: the iterated patches are tilings near the centre, and every
child that the figure draws outside its parent is produced by a
neighbouring parent; the assignment of children by centroid is a
convention of the package, which leaves the tilings unchanged and fixes
the substitution matrix. The number of steps is capped at 6 for the hat
and 5 for the spectre, about 372,000 and 34,600 tiles, since each tile
of a spectre is drawn with 14 curved edges of `curve_points` points
each.

``` r
# A rule, its matrix and frequencies, and a patch.
r <- substitution_rules("sphinx")
summary(r)
plot(substitution_tiling(r, generations = 4))

# The hat and the spectre, cut to a disc.
h <- hat_tiling(4)
plot(clip_tiling(h, 60, method = "inside"))
s <- spectre_tiling(3)
plot(s)
plot(spectre_tiling(3, shape = "turtles_hats"), fill = "shape")
```

  

## References

**\[1\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[2\]** Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)

**\[3\]** Radin, C. (1994). The pinwheel tilings of the plane. *Annals
of Mathematics*, 139(3), 661-702.
[doi:10.2307/2118575](https://doi.org/10.2307/2118575)

**\[4\]** Berger, R. (1966). The undecidability of the domino problem.
*Memoirs of the American Mathematical Society*, 66.
[doi:10.1090/memo/0066](https://doi.org/10.1090/memo/0066)

**\[5\]** Robinson, R. M. (1971). Undecidability and nonperiodicity for
tilings of the plane. *Inventiones Mathematicae*, 12(3), 177-209.
[doi:10.1007/BF01418780](https://doi.org/10.1007/BF01418780)

**\[6\]** Penrose, R. (1979). Pentaplexity: a class of non-periodic
tilings of the plane. *The Mathematical Intelligencer*, 2(1), 32-37.
[doi:10.1007/BF03024384](https://doi.org/10.1007/BF03024384)

**\[7\]** Socolar, J. E. S. and Taylor, J. M. (2011). An aperiodic
hexagonal tile. *Journal of Combinatorial Theory, Series A*, 118(8),
2207-2231.
[doi:10.1016/j.jcta.2011.05.001](https://doi.org/10.1016/j.jcta.2011.05.001)

**\[8\]** Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C.
(2024). An aperiodic monotile. *Combinatorial Theory*, 4(1).
[doi:10.5070/C64163843](https://doi.org/10.5070/C64163843)

**\[9\]** Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C.
(2024). A chiral aperiodic monotile. *Combinatorial Theory*, 4(2).
[doi:10.5070/C64264241](https://doi.org/10.5070/C64264241)

**\[10\]** Nischke, K.-P. and Danzer, L. (1996). A construction of
inflation rules based on n-fold symmetry. *Discrete and Computational
Geometry*, 15(2), 221-236.
[doi:10.1007/BF02717732](https://doi.org/10.1007/BF02717732)

**\[11\]** Frettlöh, D., Gähler, F. and Harriss, E. *Tilings
Encyclopedia*, entries “Danzer’s 7-fold original” and “Tuebingen
Triangle”. <https://tilings.math.uni-bielefeld.de/>

**\[12\]** Baake, M., Kramer, P., Schlottmann, M. and Zeidler, D.
(1990). Planar patterns with fivefold symmetry as sections of periodic
structures in 4-space. *International Journal of Modern Physics B*,
4(15-16), 2217-2268.
[doi:10.1142/S0217979290001054](https://doi.org/10.1142/S0217979290001054)

**\[13\]** Socolar, J. E. S. (1989). Simple octagonal and dodecagonal
quasicrystals. *Physical Review B*, 39(15), 10519-10551.
[doi:10.1103/PhysRevB.39.10519](https://doi.org/10.1103/PhysRevB.39.10519)
