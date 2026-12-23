# Penrose tilings

  

## 1 Robinson triangles

Penrose’s tilings come in three versions, a set of pentagons, stars and
rhombs (P1), the kite and the dart (P2) and the thin and thick rhombs
(P3), each of which tiles the plane only non-periodically when its tiles
obey matching rules [\[1\]](#ref1), [\[2\]](#ref2). The package builds
P2 and P3 by substitution of two triangles of the golden ratio \\\varphi
= (1 + \sqrt{5})/2\\, known as Robinson triangles [\[3\]](#ref3): the
golden triangle, isosceles with apex angle \\36^\circ\\ and base angles
\\72^\circ\\, whose legs and base stand in the ratio \\\varphi : 1\\,
and the golden gnomon, isosceles with apex angle \\108^\circ\\ and base
angles \\36^\circ\\, whose base and legs stand in the same ratio. Two
mirror copies of the golden triangle joined along their base form the
thin rhomb, with angles \\36^\circ\\ and \\144^\circ\\, and two mirror
copies of the gnomon joined along their base form the thick rhomb, with
angles \\72^\circ\\ and \\108^\circ\\; joined along a leg instead, two
golden triangles form the kite, with angles \\72^\circ\\, \\72^\circ\\,
\\72^\circ\\ and \\144^\circ\\, and two gnomons form the dart, with
angles \\36^\circ\\, \\72^\circ\\, \\36^\circ\\ and \\216^\circ\\.

A substitution step inflates every triangle by \\\varphi\\ and divides
it into triangles of the original size: for the rhombs, a golden
triangle into one golden triangle and one gnomon, and a gnomon into one
golden triangle and two gnomons; for the kite and dart, the half-kite
into two half-kites and one half-dart, and the half-dart into one
half-kite and one half-dart. The mirror image of a half-tile is a
separate piece of the substitution, recorded by the sign \\s = \pm 1\\
of its similarity \\z \mapsto a\\z + b\\ or \\z \mapsto a\\\bar z + b\\,
so the arrows of Penrose’s matching rules are encoded in the half-tiles
without being drawn.

``` r
half_panel <- function(rule, type, g, cols, ylab = NULL) {
  seed <- data.frame(type = type, a = 1 + 0i, b = 0 + 0i, s = 1L)
  t <- substitution_tiling(rule, generations = g, seed = seed, merge = FALSE)
  quiet_plot(t, colours = cols, linewidth = 0.25, border = "grey15") +
    labs(title = if (type %in% c("thin", "kite_half")) sprintf("%d step%s", g, if (g == 1) "" else "s"),
         y = ylab) +
    theme(plot.title = element_text(size = 9, hjust = 0.5, colour = ink),
          axis.title.y = element_text(size = 9, angle = 90, colour = ink), legend.position = "none")
}
rows <- list(list("penrose_p3", "thin", p3_cols, "Golden\ntriangle"),
             list("penrose_p3", "thick", p3_cols, "Golden\ngnomon"),
             list("penrose_p2", "kite_half", p2_cols, "Half-kite"),
             list("penrose_p2", "dart_half", p2_cols, "Half-dart"))
ps <- list()
for (r in rows) for (g in 0:3) ps[[length(ps) + 1]] <- half_panel(r[[1]], r[[2]], g, r[[3]], if (g == 0) r[[4]])
patchwork::wrap_plots(patchwork::wrap_plots(ps[1:8], ncol = 4), patchwork::wrap_plots(ps[9:16], ncol = 4), ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90("Left: the rhomb half-tiles, golden triangles in gold and gnomons in lapis. Right: the kite and dart half-tiles, half-kites in pale blue and half-darts in red. Each row expands one half-tile by substitution_tiling() with merge = FALSE, keeping the size of the seed."),
    theme = caption_theme)
```

![Substitution of the four Robinson
half-tiles](figure/penrose-tilings/robinson-1.png)

Substitution of the four Robinson half-tiles

  

## 2 Substitution matrix and Fibonacci numbers

With the convention of the substitution article, entry \\M\_{ji}\\
counting the children of type \\j\\ in a tile of type \\i\\, the
matrices of the two rules are

\\M\_{\mathrm{P3}} = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix},
\qquad M\_{\mathrm{P2}} = \begin{pmatrix} 2 & 1 \\ 1 & 1
\end{pmatrix},\\

in the orders (golden triangle, gnomon) and (half-kite, half-dart). Both
have determinant 1 and trace 3, hence the eigenvalues \\\varphi^{2}\\
and \\\varphi^{-2}\\, and their powers are Fibonacci numbers: with \\F_0
= 0\\, \\F_1 = 1\\ and \\F\_{k+1} = F_k + F\_{k-1}\\, induction on \\n\\
gives

\\M\_{\mathrm{P3}}^{\\n} = \begin{pmatrix} F\_{2n-1} & F\_{2n} \\
F\_{2n} & F\_{2n+1} \end{pmatrix}, \qquad M\_{\mathrm{P2}}^{\\n} =
\begin{pmatrix} F\_{2n+1} & F\_{2n} \\ F\_{2n} & F\_{2n-1}
\end{pmatrix},\\

so that \\n\\ steps from one golden triangle give \\F\_{2n-1}\\ golden
triangles and \\F\_{2n}\\ gnomons. The Perron-Frobenius vector of
\\M\_{\mathrm{P3}}\\ is proportional to \\(1, \varphi)\\: thick rhombs
outnumber thin ones by the factor \\\varphi\\ in every Penrose rhomb
tiling, and since a unit rhomb with acute angle \\\alpha\\ has area
\\\sin\alpha\\, the thick rhombs cover the fraction \\\varphi \sin
72^\circ / (\sin 36^\circ + \varphi \sin 72^\circ)\\ of the plane. The
ratio \\\varphi\\ is irrational, whereas a tiling with a period lattice
has rational tile frequencies, so no Penrose tiling is periodic,
whatever its seed.

``` r
fib <- function(k) { a <- 0; b <- 1; for (i in seq_len(k)) { nx <- a + b; a <- b; b <- nx }; a }
M3 <- substitution_rules("penrose_p3")$matrix
M2 <- substitution_rules("penrose_p2")$matrix
mat_err <- max(vapply(1:15, function(n) {
  Mn3 <- Reduce(`%*%`, rep(list(M3), n)); Mn2 <- Reduce(`%*%`, rep(list(M2), n))
  max(abs(Mn3 - matrix(c(fib(2 * n - 1), fib(2 * n), fib(2 * n), fib(2 * n + 1)), 2)),
      abs(Mn2 - matrix(c(fib(2 * n + 1), fib(2 * n), fib(2 * n), fib(2 * n - 1)), 2)))
}, 0))
patch_counts <- t(vapply(1:10, function(n) {
  st <- penrose_tiling("P3", n, seed = data.frame(type = "thin", a = 1 + 0i, b = 0 + 0i, s = 1L),
                       merge = FALSE)$tiles$type
  c(thin = sum(st == "thin"), thick = sum(st == "thick"), F_odd = fib(2 * n - 1), F_even = fib(2 * n))
}, numeric(4)))
area_frac <- phi * sin(2 * pi / 5) / (sin(pi / 5) + phi * sin(2 * pi / 5))
knitr::kable(data.frame(Steps = 1:10, `Golden triangles` = big(patch_counts[, 1]), Gnomons = big(patch_counts[, 2]),
                        `F(2n-1)` = big(patch_counts[, 3]), `F(2n)` = big(patch_counts[, 4]), check.names = FALSE),
             align = "rrrrr", caption = "Half-tiles grown from one golden triangle against Fibonacci numbers")
```

| Steps | Golden triangles | Gnomons | F(2n-1) | F(2n) |
|------:|-----------------:|--------:|--------:|------:|
|     1 |                1 |       1 |       1 |     1 |
|     2 |                2 |       3 |       2 |     3 |
|     3 |                5 |       8 |       5 |     8 |
|     4 |               13 |      21 |      13 |    21 |
|     5 |               34 |      55 |      34 |    55 |
|     6 |               89 |     144 |      89 |   144 |
|     7 |              233 |     377 |     233 |   377 |
|     8 |              610 |     987 |     610 |   987 |
|     9 |            1,597 |   2,584 |   1,597 | 2,584 |
|    10 |            4,181 |   6,765 |   4,181 | 6,765 |

Half-tiles grown from one golden triangle against Fibonacci numbers

The matrix powers equal the Fibonacci matrices for \\n \le 15\\ (largest
difference 0), and the patches grown from one golden triangle by
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
hold exactly the predicted numbers of half-tiles for \\n \le 10\\. The
thick area fraction evaluates to 0.723606797749979, which agrees with
\\(5 + \sqrt{5})/10\\ exactly in double precision: since \\\sin 72^\circ
/ \sin 36^\circ = 2\cos 36^\circ = \varphi\\, the fraction equals
\\\varphi^{2}/(1 + \varphi^{2})\\, and \\1 + \varphi^{2} =
\sqrt{5}\\\varphi\\ reduces it to \\\varphi/\sqrt{5} = (5 +
\sqrt{5})/10\\.

  

## 3 Seeds and fivefold symmetry

A patch grown from a seed that is invariant under a group of isometries
keeps that group at every step, since the substitution of a tile depends
only on its type and its similarity, so that an isometry of the seed
maps the substituted patch onto itself. The default seeds of
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
are of this kind: the wheel of ten half golden triangles around a point
and the star of five thick rhombs for P3, and the sun of five kites and
the star of five darts for P2. Each is invariant under the dihedral
group of order 10, generated by the rotation by \\72^\circ\\ and a
reflection; the check below rotates the tile centroids of patches after
six steps by every multiple of \\36^\circ\\ and reflects them across
every line through the centre at a multiple of \\9^\circ\\, and records
which of these maps send the patch onto itself.

``` r
sym_check <- function(t) {
  P <- split(t$coords, t$coords$id)
  z <- vapply(P, function(p) complex(real = mean(p$x), imaginary = mean(p$y)), 0i)
  key <- function(w) sort(paste(round(Re(w), 7) + 0, round(Im(w), 7) + 0, t$tiles$type))
  k0 <- key(z)
  rot <- vapply(1:9, function(k) identical(key(z * exp(1i * pi * k / 5)), k0), TRUE)
  mir <- vapply(0:19, function(k) identical(key(exp(1i * pi * k / 10) * Conj(z)), k0), TRUE)
  c(Rotations = paste(36 * which(rot), collapse = ", "),
    `Mirror axes` = paste(9 * (which(mir) - 1), collapse = ", "))
}
seeds <- list(c("P3", "wheel"), c("P3", "star"), c("P2", "sun"), c("P2", "star"))
sym <- do.call(rbind, lapply(seeds, function(s) {
  t <- penrose_tiling(s[1], 6, seed = s[2])
  data.frame(Tiling = s[1], Seed = s[2], Tiles = big(nrow(t$tiles)), t(sym_check(t)), check.names = FALSE)
}))
knitr::kable(sym, align = "llrll", caption = "Rotations and mirror axes, in degrees, that map each patch onto itself")
```

| Tiling | Seed  | Tiles | Rotations         | Mirror axes          |
|:-------|:------|------:|:------------------|:---------------------|
| P3     | wheel | 1,140 | 72, 144, 216, 288 | 18, 54, 90, 126, 162 |
| P3     | star  | 1,845 | 72, 144, 216, 288 | 0, 36, 72, 108, 144  |
| P2     | sun   | 1,855 | 72, 144, 216, 288 | 0, 36, 72, 108, 144  |
| P2     | star  | 1,135 | 72, 144, 216, 288 | 0, 36, 72, 108, 144  |

Rotations and mirror axes, in degrees, that map each patch onto itself

Every patch keeps exactly the four non-trivial rotations by multiples of
\\72^\circ\\ and five mirror axes, the axes of the wheel being turned by
\\18^\circ\\ from those of the other seeds, and no patch is invariant
under the rotation by \\36^\circ\\.

``` r
# Rhombs shaded by the direction of their long diagonal modulo pi: five
# directions for each shape, at multiples of 36 degrees for thick rhombs and
# offset by 18 degrees for thin ones.
rhomb_class <- function(t) {
  P <- split(t$coords, t$coords$id)[as.character(t$tiles$id)]
  dir <- vapply(P, function(p) {
    z <- complex(real = p$x, imaginary = p$y)
    d <- if (Mod(z[3] - z[1]) > Mod(z[4] - z[2])) z[3] - z[1] else z[4] - z[2]
    Arg(d) %% pi
  }, 0)
  off <- ifelse(t$tiles$type == "thin", pi / 10, 0)
  paste(t$tiles$type, round((dir - off) / (pi / 5)) %% 5L)
}
shade_cols <- c(stats::setNames(c("#1F4E79", "#3E7CB1", "#2B5F8E", "#8FB8DE", "#5F95C6"), paste("thick", 0:4)),
                stats::setNames(c("#C9A227", "#7A1F1F", "#E3B23C", "#A0522D", "#E9DFC8"), paste("thin", 0:4)))
p3w <- penrose_tiling("P3", 9, seed = "wheel", rescale = TRUE, radius = 36)
p3w$tiles$shade <- rhomb_class(p3w)
p2s <- penrose_tiling("P2", 9, seed = "sun", rescale = TRUE, radius = 36)
pa <- quiet_plot(p2s, colours = p2_cols, linewidth = 0.08, border = "grey20") +
  ggtitle("Kites and darts from the sun") + theme(plot.title = element_text(size = 11, hjust = 0.5))
pb <- quiet_plot(p3w, fill = "shade", colours = shade_cols, linewidth = 0.08, border = "grey20") +
  ggtitle("Rhombs from the wheel") + theme(plot.title = element_text(size = 11, hjust = 0.5), legend.position = "none")
patchwork::wrap_plots(pa, pb, ncol = 2) + patchwork::plot_annotation(
  caption = wrap90(sprintf("Left: %s kites (pale blue) and darts (lapis) after nine steps from the sun. Right: %s rhombs after nine steps from the wheel, thick rhombs in blues and thin rhombs in golds and reds, each shade one direction of the long diagonal. Both patches are cut to tiles within distance 36 of the centre, in units of the edge, by penrose_tiling(radius = 36).", big(nrow(p2s$tiles)), big(nrow(p3w$tiles)))),
  theme = caption_theme)
```

![Penrose tilings grown from the sun and the
wheel](figure/penrose-tilings/seeds-1.png)

Penrose tilings grown from the sun and the wheel

  

## 4 Vertex stars

The vertex star of a vertex lists, in cyclic order, the tiles that meet
there with their corner angles, and
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)
classifies the interior vertices of a patch by their star, identifying a
star with its mirror image. Penrose’s matching rules leave exactly seven
vertex stars in the kite and dart tiling, which Conway named sun, star,
ace, deuce, jack, queen and king [\[2\]](#ref2); the package attaches
all seven names, with the compositions of the last three read from
Gardner’s figures: the jack joins two dart wings, two kite corners of 72
degrees and the kite corner of 144 degrees, the queen a dart tip and
four kite corners, and the king three dart tips and two kite corners.
The rhomb tiling also has seven vertex stars when the tiles are taken
without their decorations [\[3\]](#ref3).

``` r
a2 <- vertex_atlas(penrose_tiling("P2", 9))
a3 <- vertex_atlas(penrose_tiling("P3", 9))
plot(a2) + caption_theme
```

![Vertex stars of the kite and dart
tiling](figure/penrose-tilings/atlas-1.png)

Vertex stars of the kite and dart tiling

``` r
knitr::kable(data.frame(Name = ifelse(is.na(a2$atlas$name), "", a2$atlas$name),
                        Tiles = a2$atlas$description, Count = big(a2$atlas$count),
                        `Patch frequency` = sprintf("%.4f", a2$atlas$frequency), check.names = FALSE),
             align = "llrr", caption = sprintf("Vertex stars of a kite and dart patch after nine steps (%s interior vertices)",
                                               big(sum(a2$atlas$count))))
```

| Name  | Tiles                                                      |  Count | Patch frequency |
|:------|:-----------------------------------------------------------|-------:|----------------:|
| ace   | 3 tiles: Dart 216°, Kite 72°, Kite 72°                     | 12,755 |          0.3829 |
| deuce | 4 tiles: Dart 36°, Dart 36°, Kite 144°, Kite 144°          |  7,845 |          0.2355 |
| jack  | 5 tiles: Dart 36°, Kite 144°, Dart 36°, Kite 72°, Kite 72° |  4,850 |          0.1456 |
| queen | 5 tiles: Dart 72°, Kite 72°, Kite 72°, Kite 72°, Kite 72°  |  3,030 |          0.0910 |
| sun   | 5 tiles: Kite 72°, Kite 72°, Kite 72°, Kite 72°, Kite 72°  |  2,160 |          0.0648 |
| king  | 5 tiles: Dart 72°, Dart 72°, Dart 72°, Kite 72°, Kite 72°  |  1,855 |          0.0557 |
| star  | 5 tiles: Dart 72°, Dart 72°, Dart 72°, Dart 72°, Dart 72°  |    816 |          0.0245 |

Vertex stars of a kite and dart patch after nine steps (33,311 interior
vertices)

The 33,311 interior vertices of the kite and dart patch fall into 7
classes, and the 20,496 interior vertices of the rhomb patch into 7. The
patch frequencies are those of a finite region, whose boundary removes
vertices of some stars more than of others, so they have a bias of the
order of the perimeter divided by the area; for the rhomb tiling the
next section computes the exact frequencies and measures that bias.

  

## 5 Frequencies of the vertex stars

De Bruijn showed that every Penrose rhomb tiling is the dual of a
pentagrid [\[4\]](#ref4), and its vertices then form a model set
[\[5\]](#ref5): the points \\x = \sum\_{j=0}^{4} K_j e_j\\, with \\K \in
\mathbb{Z}^5\\ and \\e_j = (\cos 2\pi j/5, \sin 2\pi j/5)\\, whose index
\\\ell = \sum_j K_j\\ takes one of four consecutive values and whose
internal coordinate \\x^{\*} = \sum_j K_j e_j^{\*}\\, with \\e_j^{\*} =
(\cos 4\pi j/5, \sin 4\pi j/5)\\, lies in a pentagonal window
\\W\_\ell\\. The construction is the subject of the cut-and-project
article; here it gives the frequencies of the vertex stars without
counting. Two vertices of the tiling are joined by an edge exactly when
they differ by some \\\pm e_j\\, so the star of a vertex is fixed by the
set \\D\\ of directions \\\pm e_j\\ in which a neighbour exists, and the
neighbour \\x \pm e_j\\ belongs to the set exactly when \\x^{\*} \pm
e_j^{\*} \in W\_{\ell \pm 1}\\. The acceptance domain of \\D\\ is
therefore

\\A\_\ell(D) = \Big\\ u \in W\_\ell : u + s\\e_j^{\*} \in W\_{\ell + s}
\text{ for } (s, j) \in D, \\\\ u + s\\e_j^{\*} \notin W\_{\ell + s}
\text{ for } (s, j) \notin D \Big\\,\\

a finite union of polygons, and since the points of a regular model set
are uniformly distributed in the window [\[5\]](#ref5), the frequency of
the star among all vertices is \\\sum\_\ell \|A\_\ell(D)\| / \sum\_\ell
\|W\_\ell\|\\. The chunk below cuts each window successively by the ten
translated neighbour windows with `polyclip`, keeping both the
intersection and the difference at every cut, and reads the star of each
final piece from its set of directions.

``` r
cp <- cut_project(5, radius = 4)
C <- alhamRa:::.cp_embedding(5)$C
poly_area <- function(L) sum(vapply(L, function(p) signed_area(p$x, p$y), 0))
W <- lapply(cp$windows, function(w) list(level = w$level, P = list(x = w$polygon[, 1], y = w$polygon[, 2])))
lev <- vapply(W, `[[`, 1, "level")
w_area <- vapply(W, function(w) abs(poly_area(list(w$P))), 0)
nbr <- expand.grid(s = c(1, -1), j = 1:5)
acceptance_domains <- function(eps) {
pieces <- list()
for (w in W) {
  reg <- list(list(poly = list(w$P), on = logical(0)))
  for (k in seq_len(nrow(nbr))) {
    s <- nbr$s[k]; j <- nbr$j[k]
    if (!any(lev == w$level + s)) { reg <- lapply(reg, function(r) { r$on <- c(r$on, FALSE); r }); next }
    tg <- W[[which(lev == w$level + s)]]$P
    sh <- list(x = tg$x - s * C[3, j], y = tg$y - s * C[4, j])
    reg <- unlist(lapply(reg, function(r) {
      out <- list()
      for (op in c("intersection", "minus")) {
        q <- polyclip::polyclip(r$poly, list(sh), op = op, eps = eps)
        if (length(q) && abs(poly_area(q)) > 0) out[[length(out) + 1]] <- list(poly = q, on = c(r$on, op == "intersection"))
      }
      out
    }), recursive = FALSE)
  }
  for (r in reg) pieces[[length(pieces) + 1]] <- list(level = w$level, on = r$on, poly = r$poly,
                                                      area = abs(poly_area(r$poly)))
}
pieces
}
star_of <- function(on) {
  ang <- sort(atan2(nbr$s[on] * C[2, nbr$j[on]], nbr$s[on] * C[1, nbr$j[on]]) %% (2 * pi))
  d <- round((c(ang[-1], ang[1] + 2 * pi) - ang) * 180 / pi)
  alhamRa:::.canonical_word(paste0(ifelse(d %in% c(36, 144), "thin", "thick"), d))
}
pieces <- acceptance_domains(1e-13)
coarse <- acceptance_domains(1e-10)
co_star <- vapply(coarse, function(p) star_of(p$on), "")
pc_star <- vapply(pieces, function(p) star_of(p$on), "")
pc_area <- vapply(pieces, `[[`, 0, "area")
pc_level <- vapply(pieces, `[[`, 0, "level")
freq <- sort(tapply(pc_area, pc_star, sum) / sum(w_area), decreasing = TRUE)
main <- names(freq)[freq > 1e-9]
sliver <- sum(freq[freq <= 1e-9])
co_freq <- tapply(vapply(coarse, `[[`, 0, "area"), co_star, sum) / sum(w_area)
sliver_coarse <- sum(co_freq[!names(co_freq) %in% main])
expo <- c(2, 3, 4, 5, 6, 6, 7)
closed_err <- abs(freq[main] - phi^(-expo))
p3_atlas <- vertex_atlas(penrose_tiling("P3", 10))
patch_f <- p3_atlas$atlas$frequency[match(main, p3_atlas$atlas$star)]
bias <- vapply(6:10, function(n) {
  a <- vertex_atlas(penrose_tiling("P3", n))$atlas
  max(abs(a$frequency[match(main, a$star)] - freq[main]))
}, 0)
knitr::kable(data.frame(Star = unname(alhamRa:::.describe_star(main)), `Window frequency` = sprintf("%.12f", freq[main]),
                        `Closed form` = sprintf("$\\varphi^{-%d}$", expo), Difference = unname(fmt_e(closed_err)),
                        `Patch frequency` = sprintf("%.6f", patch_f), check.names = FALSE),
             align = "lrlrr", row.names = FALSE, caption = "Frequencies of the rhomb vertex stars from the window and from a patch after ten steps")
```

| Star                                                                             | Window frequency | Closed form      | Difference | Patch frequency |
|:---------------------------------------------------------------------------------|-----------------:|:-----------------|-----------:|----------------:|
| 3 tiles: Thick 108°, Thick 108°, Thin 144°                                       |   0.381966011250 | \\\varphi^{-2}\\ |    4.0e-13 |        0.382275 |
| 5 tiles: Thick 108°, Thick 108°, Thin 36°, Thick 72°, Thin 36°                   |   0.236067977500 | \\\varphi^{-3}\\ |    1.9e-13 |        0.234784 |
| 3 tiles: Thick 72°, Thin 144°, Thin 144°                                         |   0.145898033750 | \\\varphi^{-4}\\ |    9.7e-14 |        0.147121 |
| 4 tiles: Thick 72°, Thick 72°, Thick 72°, Thin 144°                              |   0.090169943749 | \\\varphi^{-5}\\ |    2.9e-14 |        0.090437 |
| 5 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thick 72°                   |   0.055728090001 | \\\varphi^{-6}\\ |    4.0e-15 |        0.055039 |
| 7 tiles: Thick 72°, Thick 72°, Thin 36°, Thin 36°, Thick 72°, Thin 36°, Thin 36° |   0.055728090001 | \\\varphi^{-6}\\ |    5.6e-14 |        0.056037 |
| 6 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thin 36°, Thin 36°          |   0.034441853749 | \\\varphi^{-7}\\ |    7.7e-15 |        0.034307 |

Frequencies of the rhomb vertex stars from the window and from a patch
after ten steps

The window gives seven stars, whose frequencies agree with
\\\varphi^{-2}, \varphi^{-3}, \varphi^{-4}, \varphi^{-5}, \varphi^{-6},
\varphi^{-6}\\ and \\\varphi^{-7}\\ to at most \\4 \times 10^{-13}\\;
the identity \\\varphi^{-k} = \varphi^{-k-1} + \varphi^{-k-2}\\ makes
these numbers sum to \\\varphi^{-1} + \varphi^{-2} = 1\\, and the
computed frequencies sum to 1 within \\7 \times 10^{-13}\\. Pieces with
5 further stars, which the tiling does not contain, have a total area
fraction of \\1 \times 10^{-13}\\ at the tolerance \\10^{-13}\\ of
`polyclip` and \\2 \times 10^{-10}\\ at the tolerance \\10^{-10}\\; they
are slivers left along shared edges by its snapping grid, and their area
falls with the tolerance. The patch frequencies after ten steps differ
from the exact values by at most 0.00128, and from six to ten steps this
largest difference falls as 0.0082, 0.0060, 0.0039, 0.0024, 0.0013, by
factors between 1.35 and 1.84 per step; the perimeter of a patch shrinks
relative to its area by the factor \\\varphi \approx 1.618\\ per step,
the inflation factor.

``` r
idx <- pc_level - min(lev) + 1
by_index <- tapply(pc_area, list(pc_star, idx), sum) / sum(w_area)
five_thick <- "thick72|thick72|thick72|thick72|thick72"
ft <- by_index[five_thick, ]
ft_small <- ft[1] + ft[4]
ft_large <- ft[2] + ft[3]
uses <- apply(by_index[main, , drop = FALSE] > 1e-9, 1, function(z) paste(which(z), collapse = ", "))
knitr::kable(data.frame(Star = unname(alhamRa:::.describe_star(main)), Indices = unname(uses[main])), align = "ll", row.names = FALSE,
             caption = "Indices, counted from 1, at which each rhomb vertex star occurs")
```

| Star                                                                             | Indices    |
|:---------------------------------------------------------------------------------|:-----------|
| 3 tiles: Thick 108°, Thick 108°, Thin 144°                                       | 2, 3       |
| 5 tiles: Thick 108°, Thick 108°, Thin 36°, Thick 72°, Thin 36°                   | 2, 3       |
| 3 tiles: Thick 72°, Thin 144°, Thin 144°                                         | 1, 4       |
| 4 tiles: Thick 72°, Thick 72°, Thick 72°, Thin 144°                              | 1, 4       |
| 5 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thick 72°                   | 1, 2, 3, 4 |
| 7 tiles: Thick 72°, Thick 72°, Thin 36°, Thin 36°, Thick 72°, Thin 36°, Thin 36° | 2, 3       |
| 6 tiles: Thick 72°, Thick 72°, Thick 72°, Thick 72°, Thin 36°, Thin 36°          | 2, 3       |

Indices, counted from 1, at which each rhomb vertex star occurs

The four windows have two sizes, the small pentagons at the first and
last index (area 2.377641) and the large ones at the two middle indices
(area 6.224746, larger by the factor \\\varphi^{2}\\ exactly in double
precision), and every star except one occurs in windows of only one
size. The star of five thick rhombs occurs in all four: its frequency
splits into 0.040325 from the small windows and 0.015403 from the large
ones, which agree with \\\varphi^{-5}/\sqrt{5}\\ and
\\\varphi^{-7}/\sqrt{5}\\ to \\7 \times 10^{-15}\\, so the geometric
star of five thick rhombs comprises two classes of vertices that differ
in their index.

``` r
star_cols <- stats::setNames(c("#1F4E79", "#C9A227", "#3E7CB1", "#7A1F1F", "#2E6B4F", "#E3B23C", "#8FB8DE"), main)
star_lab <- stats::setNames(alhamRa:::.describe_star(main), main)
# Windows laid out on a 2 x 2 grid by index, each centred on its centroid.
pos <- rbind(c(0, 0), c(3.6, 0), c(0, -3.6), c(3.6, -3.6))
cen <- t(vapply(W, function(w) c(mean(w$P$x), mean(w$P$y)), numeric(2)))
dom <- do.call(rbind, lapply(seq_along(pieces), function(i) {
  if (!pc_star[i] %in% main) return(NULL)
  k <- idx[i]
  do.call(rbind, lapply(seq_along(pieces[[i]]$poly), function(m) {
    q <- pieces[[i]]$poly[[m]]
    data.frame(g = paste(i, m), star = pc_star[i], x = q$x - cen[k, 1] + pos[k, 1], y = q$y - cen[k, 2] + pos[k, 2])
  }))
}))
lab <- data.frame(x = pos[, 1], y = pos[, 2] + 1.95, label = paste("Index", 1:4))
pw <- ggplot(dom, aes(x, y, group = g, fill = star)) +
  geom_polygon(colour = "grey15", linewidth = 0.15) +
  geom_text(data = lab, aes(x, y, label = label), inherit.aes = FALSE, size = 3.3, colour = ink) +
  scale_fill_manual(values = star_cols, labels = star_lab, name = "Vertex star",
                    guide = guide_legend(ncol = 2, title.position = "top")) +
  coord_equal() + theme_void() + ggtitle("Acceptance domains in the four windows") +
  theme(plot.title = element_text(size = 11, hjust = 0.5))
pt <- penrose_tiling("P3", 7, seed = "wheel", rescale = TRUE, radius = 9)
top <- tiling_topology(pt)
vv <- top$vertices[!top$vertices$boundary, ]
vv$star <- vapply(strsplit(vv$star, "|", fixed = TRUE), alhamRa:::.canonical_word, "")
# The dots take the colour aesthetic, so that the fill scale of the tiles stays
# their own; the legend of the windows serves both panels.
ptile <- quiet_plot(pt, colours = c(thin = "#F5F0E6", thick = "#E9DFC8"), linewidth = 0.2, border = "grey45") +
  geom_point(data = vv, aes(x, y), inherit.aes = FALSE, size = 2.5, colour = "grey10") +
  geom_point(data = vv, aes(x, y, colour = star), inherit.aes = FALSE, size = 1.9) +
  scale_colour_manual(values = star_cols, guide = "none") +
  guides(fill = "none") +
  ggtitle("Vertex stars in a patch") + theme(plot.title = element_text(size = 11, hjust = 0.5))
patchwork::wrap_plots(ptile, pw, ncol = 2) + patchwork::plot_layout(guides = "collect") +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Left: the %s interior vertices of a rhomb patch after seven steps from the wheel, within distance 9 of the centre, coloured by vertex star. Right: the four windows of the cut-and-project construction, laid out by index, partitioned into the acceptance domains of the seven stars; the area of each colour, summed over the windows and divided by their total area, is the frequency of its star.", big(nrow(vv)))),
    theme = caption_theme) &
  theme(legend.position = "bottom", legend.text = element_text(size = 7.5),
        legend.title = element_text(size = 9), legend.key.size = grid::unit(0.35, "cm"))
```

![Rhomb vertex stars in a patch and their acceptance
domains](figure/penrose-tilings/domains-plot-1.png)

Rhomb vertex stars in a patch and their acceptance domains

  

## 6 Validation of the patches

The patches are tested as coverings and against the constraints that the
matching rules impose. Every point of a shifted square grid of 200 by
200 points, kept inside the largest disc around the origin that contains
no boundary vertex, must lie in exactly one tile, which detects gaps and
overlaps down to a fraction of a tile; every edge of an edge-to-edge
tiling lies in at most two tiles, and an edge in only one tile must lie
on the boundary of the patch, never inside the disc; and the tiles must
be unit rhombs, or kites and darts with edges 1 and \\1/\varphi\\, of
the prescribed areas. A negative control removes the tile nearest the
centre of the first patch, which must leave uncovered points and open
edges.

``` r
coverage <- function(t, keep = NULL, n = 200) {
  top <- tiling_topology(t)
  vtx <- top$vertices
  r0 <- 0.95 * min(sqrt(vtx$x[vtx$boundary]^2 + vtx$y[vtx$boundary]^2))
  if (!is.null(keep)) t <- subset_tiling(t, keep)
  g <- expand.grid(x = seq(-r0, r0, length.out = n) + 0.01234, y = seq(-r0, r0, length.out = n) + 0.02345)
  g <- g[g$x^2 + g$y^2 < r0^2, ]
  hits <- integer(nrow(g))
  for (P in split(t$coords, t$coords$id)) {
    sel <- which(g$x >= min(P$x) & g$x <= max(P$x) & g$y >= min(P$y) & g$y <= max(P$y))
    if (length(sel)) hits[sel] <- hits[sel] + alhamRa:::.points_in_polygon(g$x[sel], g$y[sel], cbind(P$x, P$y))
  }
  top2 <- if (is.null(keep)) top else tiling_topology(t)
  e <- top2$edges
  mx <- (top2$vertices$x[e$v1] + top2$vertices$x[e$v2]) / 2
  my <- (top2$vertices$y[e$v1] + top2$vertices$y[e$v2]) / 2
  c(points = nrow(g), uncovered = sum(hits == 0), multiple = sum(hits > 1),
    open_inside = sum(e$multiplicity == 1 & mx^2 + my^2 < r0^2), max_mult = max(e$multiplicity), radius = r0)
}
cases <- list(`P3, wheel` = penrose_tiling("P3", 7, seed = "wheel", rescale = TRUE),
              `P3, star` = penrose_tiling("P3", 7, seed = "star", rescale = TRUE),
              `P2, sun` = penrose_tiling("P2", 7, seed = "sun", rescale = TRUE),
              `P2, ace` = penrose_tiling("P2", 7, seed = "ace", rescale = TRUE))
expected_area <- c(thin = sin(pi / 5), thick = sin(2 * pi / 5),
                   kite = 2 * 0.5 * sin(pi / 5), dart = 2 * 0.5 * phi^-2 * sin(3 * pi / 5))
row_of <- function(nm, t, keep = NULL) {
  cv <- coverage(t, keep)
  t2 <- if (is.null(keep)) t else subset_tiling(t, keep)
  g <- tile_geometry(t2)
  data.frame(Patch = nm, Tiles = big(nrow(t2$tiles)), `Disc radius` = sprintf("%.1f", cv[["radius"]]),
             `Sample points` = big(cv[["points"]]), Uncovered = cv[["uncovered"]], `In two tiles` = cv[["multiple"]],
             `Open edges inside` = cv[["open_inside"]], `Largest edge multiplicity` = cv[["max_mult"]],
             `Area error` = fmt_e(max(abs(g$area - expected_area[t2$tiles$type]))),
             `Vertex stars` = nrow(vertex_atlas(t2)$atlas), check.names = FALSE)
}
val <- do.call(rbind, lapply(names(cases), function(nm) row_of(nm, cases[[nm]])))
g1 <- tile_geometry(cases[[1]])
mid <- which.min(g1$cx^2 + g1$cy^2)
ctrl <- row_of("P3, wheel without its centre tile", cases[[1]], keep = setdiff(seq_len(nrow(cases[[1]]$tiles)), mid))
knitr::kable(rbind(val, ctrl), align = "lrrrrrrrrr", row.names = FALSE,
             caption = "Covering, edge and shape tests of Penrose patches after seven steps, and a negative control")
```

| Patch                             | Tiles | Disc radius | Sample points | Uncovered | In two tiles | Open edges inside | Largest edge multiplicity | Area error | Vertex stars |
|:----------------------------------|------:|------------:|--------------:|----------:|-------------:|------------------:|--------------------------:|-----------:|-------------:|
| P3, wheel                         | 3,010 |        25.5 |        31,086 |         0 |            0 |                 0 |                         2 |    5.7e-14 |            7 |
| P3, star                          | 4,870 |        27.1 |        31,086 |         0 |            0 |                 0 |                         2 |    1.1e-13 |            7 |
| P2, sun                           | 4,885 |        25.7 |        31,086 |         0 |            0 |                 0 |                         2 |    6.7e-14 |            7 |
| P2, ace                           | 2,544 |         9.5 |        31,104 |         0 |            0 |                 0 |                         2 |    6.7e-14 |            7 |
| P3, wheel without its centre tile | 3,009 |        25.5 |        31,086 |        15 |            0 |                 4 |                         2 |    5.7e-14 |            7 |

Covering, edge and shape tests of Penrose patches after seven steps, and
a negative control

Every point of the four patches lies in exactly one tile, no open edge
lies inside the sampled disc, no edge lies in more than two tiles, and
every tile has the area of its prototile to within \\1 \times
10^{-13}\\: a unit rhomb with acute angle \\\alpha\\ has area
\\\sin\alpha\\, a kite, made of two golden triangles with legs 1, has
area \\\sin 36^\circ\\, and a dart, made of two gnomons with legs
\\1/\varphi\\, has area \\\varphi^{-2} \sin 108^\circ\\. Each patch
already shows all seven vertex stars of its tiling after seven steps.
The control leaves 15 points uncovered and 4 open edges, the four sides
of the removed rhomb. The union of the tiles computed by
[`polyclip::polysimplify()`](https://rdrr.io/pkg/polyclip/man/polysimplify.html),
used for the monotiles, is not used here: on these patches it returns
the union with the correct area but splits it into many contours that
share edges, so its count of regions and holes does not measure the
covering.

  

## 7 Limits of the construction

The pentagon tiling P1 is not built, and the arrows and arcs by which
Penrose’s matching rules are usually drawn are encoded in the
orientation of the half-tiles but not shown; a patch therefore displays
the tiles of a Penrose tiling without the decorations that force it. The
names jack, queen and king are not attached to the three remaining kite
and dart stars until a source that states their compositions has been
checked. The exact frequencies of the previous section are computed for
the rhomb tiling, from the canonical pentagrid whose shifts sum to an
integer; they hold for every Penrose rhomb tiling because all of them
contain the same finite patches with the same frequencies
[\[5\]](#ref5), which is a theorem and not a computation of this
article, and the corresponding frequencies of the kite and dart tiling
are not derived here. Finally,
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
grows patches whose size is a power of \\\varphi\\ and whose shape is
that of the seed, so a disc of a chosen radius is obtained with the
argument `radius`, which keeps the tiles that lie entirely inside it.

``` r
# Patches, their composition and their vertex stars.
p3 <- penrose_tiling("P3", generations = 7, seed = "wheel")
summary(p3)
plot(p3)
a <- vertex_atlas(penrose_tiling("P2", generations = 8))
summary(a)
plot(a)

# A disc of unit-edge rhombs.
plot(penrose_tiling("P3", generations = 9, rescale = TRUE, radius = 20))
```

  

## References

**\[1\]** Penrose, R. (1979). Pentaplexity: a class of non-periodic
tilings of the plane. *The Mathematical Intelligencer*, 2(1), 32-37.
[doi:10.1007/BF03024384](https://doi.org/10.1007/BF03024384)

**\[2\]** Gardner, M. (1977). Mathematical games: extraordinary
nonperiodic tiling that enriches the theory of tiles. *Scientific
American*, 236(1).
[doi:10.1038/scientificamerican0177-110](https://doi.org/10.1038/scientificamerican0177-110)

**\[3\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[4\]** de Bruijn, N. G. (1981). Algebraic theory of Penrose’s
non-periodic tilings of the plane. I. *Indagationes Mathematicae
(Proceedings)*, 84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258(81)90016-0)

**\[5\]** Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)
