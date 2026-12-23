# Hyperbolic ornament

The ornament of the Alhambra lives in the Euclidean plane, where a
regular polygon tiles only as the triangle, the square and the hexagon;
in the hyperbolic plane every regular polygon tiles, with any number of
copies at a vertex that makes the angle sum fall short of a Euclidean
one. Escher’s Circle Limit prints, discussed with their deformed edges
in the article on Escher’s mathematics, draw such tilings in the
Poincaré disk, and Dunham [\[1\]](#ref1) gave the algorithms that
enumerate their tiles by the group of the tiling. Kaplan and Salesin
[\[2\]](#ref2) showed that Hankin’s construction of Islamic star
patterns, which the article on star patterns follows on Euclidean
tilings, works in any geometry of constant curvature once the rays are
geodesics. This article computes the regular tilings \\\\p, q\\\\ with
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md),
their perfect colourings, their images in four models of the hyperbolic
plane with
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md),
and their star patterns with
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
and checks every closed form of the construction against the drawn
geometry; the formulas of hyperbolic trigonometry used below are those
of Anderson [\[3\]](#ref3) and Beardon [\[4\]](#ref4).

  

## 1 Regular tilings of the disk

The Poincaré disk is the open unit disk \\\mathbb{D} = \\z \in
\mathbb{C} : \|z\| \< 1\\\\ with the metric \\ds = 2\|dz\|/(1 -
\|z\|^2)\\, in which the distance between \\z\\ and \\w\\ is \\d(z, w) =
2\\\mathrm{artanh}\|(z - w)/(1 - \bar w z)\|\\. Its geodesics are the
diameters and the arcs of circles orthogonal to the unit circle, angles
are Euclidean angles, and its orientation-preserving isometries are the
Möbius maps \\z \mapsto e^{i\varphi}(z - a)/(1 - \bar a z)\\ with
\\\|a\| \< 1\\. The regular tiling \\\\p, q\\\\ has \\q\\ regular
\\p\\-gons at every vertex, each with interior angle \\2\pi/q\\; it
exists in the hyperbolic plane exactly when \\1/p + 1/q \< 1/2\\, that
is \\(p - 2)(q - 2) \> 4\\, since the angle sum \\p \cdot 2\pi/q\\ of
the polygon must then fall below the Euclidean sum \\(p - 2)\pi\\.

Proposition 1 (central polygon of \\\\p, q\\\\). Let the central
\\p\\-gon of \\\\p, q\\\\ have its centre at 0. Its inradius \\\rho\\,
circumradius \\R\\ and area \\A\\ are given by \\\cosh\rho =
\frac{\cos(\pi/q)}{\sin(\pi/p)}, \qquad \cosh R =
\cot\frac{\pi}{p}\cot\frac{\pi}{q}, \qquad A = (p - 2)\pi - \frac{2\pi
p}{q},\\ and its vertices lie on the Euclidean circle of radius \\r =
\tanh(R/2)\\, with \\r^2 = \cos(\pi/p + \pi/q)/\cos(\pi/p - \pi/q)\\.

*Proof.* The centre \\O\\, the midpoint \\m\\ of an edge and an end
\\v\\ of that edge form a right triangle, with the right angle at \\m\\,
the angle \\\pi/p\\ at \\O\\ and the angle \\\pi/q\\ at \\v\\, half the
interior angle. For a hyperbolic right triangle with angles \\\alpha\\,
\\\beta\\ and the side \\a\\ opposite \\\alpha\\, \\\cos\alpha = \cosh a
\sin\beta\\, and the hypotenuse \\c\\ satisfies \\\cosh c =
\cot\alpha\cot\beta\\ [\[4\]](#ref4); with \\\alpha = \pi/q\\, \\a =
\rho\\, \\\beta = \pi/p\\ and \\c = R\\ these give the first two
formulas. The polygon is the union of \\2p\\ such triangles, each of
area \\\pi/2 - \pi/p - \pi/q\\ by the Gauss-Bonnet formula, whose sum is
\\A\\. A point at hyperbolic distance \\R\\ from 0 lies at Euclidean
distance \\\tanh(R/2)\\, and \\\tanh^2(R/2) = (\cosh R - 1)/(\cosh R +
1)\\; with \\\cosh R = \cos(\pi/p)\cos(\pi/q)/(\sin(\pi/p)\sin(\pi/q))\\
the numerator and the denominator become \\\cos(\pi/p + \pi/q)\\ and
\\\cos(\pi/p - \pi/q)\\ over the same factor. \\\square\\

``` r
pqs <- list(c(7, 3), c(8, 3), c(12, 3), c(5, 4), c(6, 4), c(4, 5), c(4, 6), c(3, 7))
# Hyperbolic area of a star-shaped region about 0, by Green's theorem in polar form:
# the integral of 4 / (1 - |z|^2)^2 over the region is the contour integral of 2 r^2 / (1 - r^2) d(theta).
hyp_area <- function(z) {
  F <- 2 * Mod(z)^2 / (1 - Mod(z)^2)
  dth <- (diff(c(Arg(z), Arg(z[1]))) + pi) %% (2 * pi) - pi
  sum((F + c(F[-1], F[1])) / 2 * dth)
}
geometry <- do.call(rbind, lapply(pqs, function(pq) {
  p <- pq[1]; q <- pq[2]
  h <- hyperbolic_tiling(p, q, colours = 1, min_size = 0.5, n = 2001)
  g <- h$meta$geometry
  rho <- acosh(cos(pi / q) / sin(pi / p)); R <- acosh(1 / (tan(pi / p) * tan(pi / q)))
  data.frame(tiling = pq_label(p, q), p = p, q = q, rho = rho, rho_drawn = 2 * atanh(Mod(g$midpoints[1])),
             R = R, R_drawn = 2 * atanh(g$r), r = g$r, area = (p - 2) * pi - 2 * pi * p / q,
             area_quad = hyp_area(h$meta$outline))
}))
```

``` r
knitr::kable(data.frame(Tiling = geometry$tiling, `Inradius` = fmt(geometry$rho, 6),
                        `Circumradius` = fmt(geometry$R, 6), `Euclidean radius of the vertices` = fmt(geometry$r, 6),
                        `Area, Gauss-Bonnet` = fmt(geometry$area, 6), `Area, quadrature` = fmt(geometry$area_quad, 6),
                        check.names = FALSE), row.names = FALSE,
             caption = "Central polygon of eight regular hyperbolic tilings")
```

| Tiling | Inradius | Circumradius | Euclidean radius of the vertices | Area, Gauss-Bonnet | Area, quadrature |
|:-------|:---------|:-------------|:---------------------------------|:-------------------|:-----------------|
| {7,3}  | 0.545275 | 0.620672     | 0.300743                         | 1.047198           | 1.047198         |
| {8,3}  | 0.764285 | 0.860706     | 0.405616                         | 2.094395           | 2.094395         |
| {12,3} | 1.276687 | 1.401994     | 0.605000                         | 6.283185           | 6.283186         |
| {5,4}  | 0.626870 | 0.842482     | 0.397975                         | 1.570796           | 1.570797         |
| {6,4}  | 0.881374 | 1.146216     | 0.517638                         | 3.141593           | 3.141593         |
| {4,5}  | 0.530638 | 0.842482     | 0.397975                         | 1.256637           | 1.256637         |
| {4,6}  | 0.658479 | 1.146216     | 0.517638                         | 2.094395           | 2.094396         |
| {3,7}  | 0.283128 | 0.620672     | 0.300743                         | 0.448799           | 0.448799         |

Central polygon of eight regular hyperbolic tilings

For the eight tilings of the table, the inradius and the circumradius
read from the drawn polygon, \\2\\\mathrm{artanh}\\ of the Euclidean
radii of an edge midpoint and of a vertex, agree with Proposition 1 to
\\6.7 \times 10^{-16}\\, and the area obtained by integrating \\4/(1 -
\|z\|^2)^2\\ over the drawn polygon, with 2,001 points per edge and the
contour form \\\oint 2r^2/(1 - r^2)\\d\theta\\ of Green’s theorem,
agrees with the Gauss-Bonnet area to \\6.1 \times 10^{-7}\\ in relative
terms, the error of the trapezoidal rule. The area grows with \\p\\ and
\\q\\ toward the limit \\(p - 2)\pi\\ of an ideal polygon with all its
vertices on the boundary circle, while the Euclidean picture shrinks:
the \\12\\-gons of \\\\12, 3\\\\ have area 6.283, and their vertices lie
at Euclidean radius 0.605.

  

## 2 Symmetry and colourings

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
generates the orientation-preserving symmetries of \\\\p, q\\\\ from the
rotation \\\rho_0\\ by \\2\pi/p\\ about the centre and the half-turn
\\h\\ about the midpoint of an edge; these satisfy \\\rho_0^p = h^2 =
(\rho_0 h)^q = 1\\, the product \\\rho_0 h\\ being a rotation by
\\2\pi/q\\ about a vertex, and the tiles are found by a breadth-first
search over the words in the generators. A perfect colouring in \\k\\
colours is a permutation representation \\\pi\\ of the group on the
colours in which \\\pi(\rho_0)\\ fixes the colour of the central tile,
transitive on the colours; tile \\\gamma\\ takes the colour
\\\pi(\gamma)(1)\\, so that every orientation-preserving symmetry
permutes the colours, as in the article on colour symmetry, and the
condition \\\pi(h)(1) \ne 1\\ gives neighbouring tiles different
colours. The function searches all pairs \\\pi(\rho_0)\\, \\\pi(h)\\ for
\\k \le 7\\.

``` r
avail <- vapply(pqs, function(pq) {
  ok <- Filter(function(k) !inherits(try(hyperbolic_tiling(pq[1], pq[2], colours = k, min_size = 0.5),
                                         silent = TRUE), "try-error"), 2:7)
  if (length(ok)) paste(ok, collapse = ", ") else "none"
}, "")
names(avail) <- vapply(pqs, function(pq) pq_label(pq[1], pq[2]), "")
```

``` r
knitr::kable(data.frame(Tiling = names(avail), `Numbers of colours from 2 to 7` = unname(avail), check.names = FALSE),
             row.names = FALSE, caption = "Perfect colourings with neighbouring tiles in different colours")
```

| Tiling | Numbers of colours from 2 to 7 |
|:-------|:-------------------------------|
| {7,3}  | none                           |
| {8,3}  | 3, 6                           |
| {12,3} | 3, 4, 6, 7                     |
| {5,4}  | 2, 6                           |
| {6,4}  | 2, 4, 6, 7                     |
| {4,5}  | 5, 6                           |
| {4,6}  | 2, 3, 5, 6, 7                  |
| {3,7}  | 7                              |

Perfect colourings with neighbouring tiles in different colours

When \\q\\ is odd, the \\q\\ tiles around a vertex form an odd cycle of
neighbours, which two colours cannot alternate, and when \\q = 3\\ the
three tiles are pairwise neighbours and need three colours; the table
agrees, with no two-colouring for \\q = 3\\, 5 and 7. It also shows that
the existence of a colouring is not a matter of the parity of \\p\\ and
\\q\\ alone: \\\\7, 3\\\\ has no perfect colouring in up to seven
colours, while \\\\3, 7\\\\, its dual, has one in seven.

``` r
choice <- list(list(8, 3, 3), list(12, 3, 3), list(5, 4, 2), list(6, 4, 4), list(4, 5, 5), list(3, 7, 7))
tilings <- lapply(choice, function(cs) hyperbolic_tiling(cs[[1]], cs[[2]], colours = cs[[3]], min_size = 0.003))
```

``` r
pals <- c("hyperbolic", "woodcut", "tessellation", "hyperbolic", "woodcut", "tessellation")
panels <- lapply(seq_along(choice), function(i) {
  cs <- choice[[i]]
  quiet_plot(tilings[[i]], palette = pals[i], linewidth = 0.5) +
    labs(title = pq_label(cs[[1]], cs[[2]]), subtitle = paste(cs[[3]], "colours")) + panel_theme
})
wrap_plots(panels, ncol = 3) + plot_annotation(caption = wrap90(paste0(
  "hyperbolic_tiling(p, q, colours = k) in the Poincaré disk, tiles of Euclidean size below 0.003 omitted; outline ",
  "width proportional to 1 - |z|^2 at the centre of each tile, which keeps the hyperbolic width constant.")), theme = caption_theme)
```

![Six regular hyperbolic tilings with perfect
colourings](figure/hyperbolic-ornament/tilings-figure-1.png)

Six regular hyperbolic tilings with perfect colourings

  

## 3 Models of the hyperbolic plane

The disk is one of several models, each the image of the others under an
isometry between the models.
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)
maps a tiling or a star pattern from the Poincaré disk to the Klein disk
by \\z \mapsto 2z/(1 + \|z\|^2)\\, to the upper half-plane by the Cayley
map \\z \mapsto i(1 + z)/(1 - z)\\ and to the band model by \\z \mapsto
(2/\pi)\log((1 + z)/(1 - z))\\. In the Klein disk the geodesics are
straight chords but angles are distorted; the half-plane and the band
are conformal, the first with geodesics on half-circles centred on the
real axis and on vertical half-lines and the point 1 of the boundary
sent to infinity, the second with the strip \\\|\mathrm{Im}\\w\| \< 1\\
as image and the diameter from \\-1\\ to 1 as its axis. The distance has
the closed forms \\\cosh d = \frac{1 - \langle a, b\rangle}{\sqrt{(1 -
\|a\|^2)(1 - \|b\|^2)}} \quad \text{(Klein)}, \qquad \cosh d = 1 +
\frac{\|a - b\|^2}{2\\\mathrm{Im}\\a\\\mathrm{Im}\\b} \quad
\text{(half-plane)},\\ where \\\langle a, b\rangle\\ is the Euclidean
inner product, and the image of a pattern is an isometric copy when
these distances between the images equal the disk distances between the
originals.

``` r
set.seed(2026)
z <- complex(modulus = sqrt(runif(2000)) * 0.95, argument = runif(2000, 0, 2 * pi))
w <- complex(modulus = sqrt(runif(2000)) * 0.95, argument = runif(2000, 0, 2 * pi))
d <- 2 * atanh(Mod((z - w) / (1 - Conj(w) * z)))
k1 <- 2 * z / (1 + Mod(z)^2); k2 <- 2 * w / (1 + Mod(w)^2)
dk <- acosh((1 - (Re(k1) * Re(k2) + Im(k1) * Im(k2))) / sqrt((1 - Mod(k1)^2) * (1 - Mod(k2)^2)))
u1 <- 1i * (1 + z) / (1 - z); u2 <- 1i * (1 + w) / (1 - w)
du <- acosh(1 + Mod(u1 - u2)^2 / (2 * Im(u1) * Im(u2)))
dist_err <- c(klein = max(abs(dk - d) / d), half = max(abs(du - d) / d))
h83 <- hyperbolic_tiling(8, 3, colours = 3, min_size = 0.004)
s83 <- hankin(h83, angle = 67.5, n = 24)
# The half-plane and the band magnify the disk near the points -1 and 1 of its boundary, so their panels need
# the tiles of a smaller Euclidean size there.
s83_fine <- hankin(hyperbolic_tiling(8, 3, colours = 3, min_size = 4e-4), angle = 67.5, n = 24)
# Straightness of the edges in the Klein disk: largest distance of an edge point from its chord.
kl <- hyperbolic_model(h83, "klein")
straight <- max(vapply(1:40, function(id) {
  e <- kl$coords[kl$coords$id == id, ]
  n <- nrow(e) / 8
  max(vapply(0:7, function(j) {
    s <- e[j * n + seq_len(n + (j < 7)), ]
    if (j == 7) s <- rbind(s, e[1, ])
    a <- c(s$x[1], s$y[1]); b <- c(s$x[nrow(s)], s$y[nrow(s)])
    max(abs((s$x - a[1]) * (b[2] - a[2]) - (s$y - a[2]) * (b[1] - a[1]))) / sqrt(sum((b - a)^2))
  }, 0))
}, 0))
```

On 2,000 random pairs of points within Euclidean radius 0.95 of the
centre, where hyperbolic distances reach 6.6, the Klein and half-plane
distances of the images equal the disk distances to \\3.1 \times
10^{-14}\\ and \\8.7 \times 10^{-15}\\ in relative terms, and in the
Klein image of \\\\8, 3\\\\ the points of the edges of 40 tiles lie
within \\3.8 \times 10^{-16}\\ of the chords through their ends. The
figure shows one star pattern, built in the disk by the construction of
the next section, in all four models.

``` r
mp <- list(quiet_plot(s83, palette = "nazari") + labs(title = "Poincaré disk"),
           quiet_plot(hyperbolic_model(s83, "klein"), palette = "nazari") + labs(title = "Klein disk"),
           quiet_plot(hyperbolic_model(s83_fine, "half-plane"), palette = "nazari") + labs(title = "Upper half-plane"),
           quiet_plot(hyperbolic_model(s83_fine, "band"), palette = "nazari") + labs(title = "Band model"))
mp <- lapply(mp, function(g) g + panel_theme)
# Widths of the lower panels in the ratio of their aspect ratios, so that both have one height.
(mp[[1]] | mp[[2]]) / (mp[[3]] + mp[[4]] + plot_layout(widths = c(6 / 3.06, 6 / 2.08))) +
  plot_layout(heights = c(1, 0.43)) +
  plot_annotation(caption = wrap90(paste0(
    "hankin(hyperbolic_tiling(8, 3, colours = 3), angle = 67.5) and hyperbolic_model(): stars coloured by the ",
    "perfect 3-colouring of the tiles, rosettes around the vertices in cream, bands as geodesic arcs. The ",
    "half-plane shows the window -3 < Re w < 3, 0 < Im w < 3 and the band the window -3 < Re w < 3, both from ",
    "tiles down to the Euclidean size 0.0004 in the disk, the two disks from tiles down to 0.004.")),
    theme = caption_theme)
```

![One hyperbolic star pattern in four
models](figure/hyperbolic-ornament/models-figure-1.png)

One hyperbolic star pattern in four models

  

## 4 Star patterns by Hankin’s method

On a regular tiling the construction of Hankin, as
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
applies it on the Euclidean plane, sends two rays into every tile from
the midpoint of each edge at the contact angle \\\theta\\ with the edge,
and stops the two rays that lean toward a vertex where they meet; Kaplan
and Salesin [\[2\]](#ref2) noted that in the hyperbolic plane the rays
are geodesics and that the stopping point follows from the triangle of
the construction. In the frame of the disk automorphism that sends the
midpoint \\m\\ to 0, the edge and the rays are diameters, so that
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
draws each ray as the image of a radius under the inverse automorphism
and maps the motif of the central tile to the others by the Möbius maps
of the tiling.

Proposition 2 (Hankin’s construction on \\\\p, q\\\\). Let \\\theta \in
(0, \pi/2)\\ be the contact angle, and let the rays from the midpoints
\\m\\ and \\m'\\ of the two edges at a vertex \\v\\ of a tile, leaning
toward \\v\\, meet at \\X\\. Then \\X\\ lies on the geodesic from the
centre \\O\\ of the tile to \\v\\, the angle \\2\gamma\\ of the star at
\\X\\, measured on the side of \\O\\, satisfies \\\cos\gamma =
\cos\frac{\pi}{q}\cos\theta - \cos\frac{\pi}{p}\sin\theta,\\ and the
segment \\mX\\ and the distance \\OX\\ satisfy \\\sinh \|mX\| =
\frac{\sin(\pi/p)\sinh\rho}{\sin\gamma}, \qquad \sinh \|OX\| =
\frac{\cos\theta\sinh\rho}{\sin\gamma},\\ with \\\rho\\ the inradius of
Proposition 1. The two rays meet for every \\\theta \in (0, \pi/2)\\,
and the angle of the star at \\X\\ is reflex exactly when \\\tan\theta
\> \cos(\pi/q)/\cos(\pi/p)\\.

*Proof.* The reflection in the geodesic \\Ov\\ is a symmetry of the tile
that exchanges \\m\\ and \\m'\\ and the two rays, so their meeting point
lies on \\Ov\\, and in the triangle \\OmX\\ the angle at \\O\\ is
\\\pi/p\\, the angle at \\m\\ is \\\pi/2 - \theta\\, since \\Om\\ is
perpendicular to the edge, and the side \\Om\\ is \\\rho\\. The
hyperbolic law of cosines for angles, \\\cos C = -\cos A\cos B + \sin
A\sin B\cosh c\\ [\[3\]](#ref3), with \\A = \pi/p\\, \\B = \pi/2 -
\theta\\ and \\c = \rho\\, gives \\\cos\gamma = -\cos(\pi/p)\sin\theta +
\sin(\pi/p)\cos\theta\cosh\rho\\, and Proposition 1 replaces
\\\sin(\pi/p)\cosh\rho\\ by \\\cos(\pi/q)\\. The law of sines, \\\sinh
a/\sin A = \sinh b/\sin B = \sinh c/\sin C\\, gives the two lengths. The
right-hand side of the formula for \\\cos\gamma\\ decreases in
\\\theta\\ from \\\cos(\pi/q) \< 1\\ to \\-\cos(\pi/p) \> -1\\, so
\\\gamma \in (0, \pi)\\ and the triangle exists for every \\\theta\\;
the angle \\2\gamma\\ exceeds \\\pi\\ when \\\cos\gamma \< 0\\, which is
the stated inequality. \\\square\\

When the tiling is Euclidean, \\1/p + 1/q = 1/2\\ and \\\cos(\pi/q) =
\sin(\pi/p)\\, so that \\\cos\gamma = \sin(\pi/p - \theta)\\ and
\\\gamma = \pi/2 + \theta - \pi/p\\, the angle of the Euclidean
triangle; then \\\rho = 0\\, and the ratio \\\sinh\|mX\|/\sinh\rho =
\sin(\pi/p)/\sin\gamma\\ becomes the Euclidean ratio \\\|mX\|/a =
\sin(\pi/p)/\cos(\theta - \pi/p)\\ of the segment to the apothem \\a\\,
and the threshold of the reflex angle becomes \\\tan\theta =
\tan(\pi/p)\\, that is \\\theta = 180/p\\ degrees, where the Euclidean
motif changes from a convex \\2p\\-gon to a star.
[`summary()`](https://rdrr.io/r/base/summary.html) of a hyperbolic star
pattern measures each quantity on the drawn central tile, the angles in
the frame of the automorphism that sends their vertex to 0, where the
model is conformal, and the lengths by the distance formula.

``` r
grid <- expand.grid(i = seq_along(pqs), theta = c(15, 30, 45, 60, 67.5, 75, 85))
checks <- do.call(rbind, lapply(seq_len(nrow(grid)), function(r) {
  pq <- pqs[[grid$i[r]]]
  s <- hankin(hyperbolic_tiling(pq[1], pq[2], colours = 1, min_size = 0.2), angle = grid$theta[r], n = 8)
  sm <- summary(s)
  data.frame(tiling = pq_label(pq[1], pq[2]), theta = grid$theta[r], max_error = sm$max_error,
             meeting = s$meta$meeting_angle, length = s$meta$contact_length)
}))
len_min <- do.call(rbind, lapply(split(checks, checks$tiling), function(d) {
  k <- which.min(d$length)
  data.frame(tiling = d$tiling[1], theta = d$theta[k], interior = k > 1 && k < nrow(d))
}))
# The Euclidean limit: the ratio of segment to apothem on the three regular Euclidean tilings.
euclid <- do.call(rbind, lapply(list(c("3.3.3.3.3.3", 3), c("4.4.4.4", 4), c("6.6.6", 6)), function(cs) {
  p <- as.integer(cs[2]); q <- 2 * p / (p - 2)
  # Angles away from 180 / p, where the Euclidean rays become collinear and merge.
  do.call(rbind, lapply(c(20, 50, 70), function(th) {
    t <- archimedean_tiling(cs[1], window = 3)
    s <- hankin(t, angle = th)$segments
    co <- t$coords[t$coords$id == 1, ]
    edge <- sqrt(diff(co$x[1:2])^2 + diff(co$y[1:2])^2)
    apothem <- edge / (2 * tan(pi / p))
    L <- sqrt((s$xend - s$x)^2 + (s$yend - s$y)^2)[s$tile == 1]
    gam <- acos(cos(pi / q) * cos(th * pi / 180) - cos(pi / p) * sin(th * pi / 180))
    data.frame(tiling = cs[1], theta = th, ratio = mean(L) / apothem, spread = diff(range(L)) / apothem,
               formula = sin(pi / p) / sin(gam))
  }))
}))
```

Over the eight tilings and seven contact angles from 15 to 85 degrees,
56 patterns in all, the measured contact angle, the right angle at the
midpoint, the angle of the star at the meeting point, the length of a
segment, the inradius and the distance from the centre to the meeting
point agree with Proposition 2 to \\2.6 \times 10^{-13}\\, the largest
difference of any of the six. On the three regular Euclidean tilings, at
20, 50 and 70 degrees, the segments drawn by the Euclidean
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
have the length that the formula of Proposition 2, evaluated with \\q =
2p/(p - 2)\\, gives in units of the apothem, to \\1.1 \times 10^{-16}\\,
so that one formula covers the two code paths.

``` r
sel <- checks[checks$theta %in% c(30, 60, 85), ]
knitr::kable(data.frame(Tiling = sel$tiling, `Contact angle` = sel$theta,
                        `Angle of the star at the meeting points` = fmt(sel$meeting, 3),
                        `Segment length` = fmt(sel$length, 5), `Largest difference` = signif(sel$max_error, 2),
                        check.names = FALSE)[order(sel$tiling, sel$theta), ], row.names = FALSE,
             caption = "Hankin's construction on regular hyperbolic tilings at three contact angles")
```

| Tiling | Contact angle | Angle of the star at the meeting points | Segment length | Largest difference |
|:-------|--------------:|:----------------------------------------|:---------------|-------------------:|
| {12,3} |            30 | 185.726                                 | 0.41621        |                  0 |
| {12,3} |            60 | 251.820                                 | 0.50628        |                  0 |
| {12,3} |            85 | 313.465                                 | 0.93885        |                  0 |
| {3,7}  |            30 | 115.954                                 | 0.28904        |                  0 |
| {3,7}  |            60 | 177.998                                 | 0.24603        |                  0 |
| {3,7}  |            85 | 229.615                                 | 0.27044        |                  0 |
| {4,5}  |            30 | 139.383                                 | 0.40774        |                  0 |
| {4,5}  |            60 | 203.994                                 | 0.39176        |                  0 |
| {4,5}  |            85 | 258.678                                 | 0.48857        |                  0 |
| {4,6}  |            30 | 133.288                                 | 0.52077        |                  0 |
| {4,6}  |            60 | 200.665                                 | 0.48857        |                  0 |
| {4,6}  |            85 | 257.943                                 | 0.60545        |                  0 |
| {5,4}  |            30 | 156.006                                 | 0.39176        |                  0 |
| {5,4}  |            60 | 220.617                                 | 0.40774        |                  0 |
| {5,4}  |            85 | 276.200                                 | 0.55901        |                  0 |
| {6,4}  |            30 | 159.335                                 | 0.48857        |                  0 |
| {6,4}  |            60 | 226.712                                 | 0.52077        |                  0 |
| {6,4}  |            85 | 286.471                                 | 0.76006        |                  0 |
| {7,3}  |            30 | 182.002                                 | 0.24603        |                  0 |
| {7,3}  |            60 | 244.046                                 | 0.28904        |                  0 |
| {7,3}  |            85 | 297.291                                 | 0.46104        |                  0 |
| {8,3}  |            30 | 183.315                                 | 0.31662        |                  0 |
| {8,3}  |            60 | 246.748                                 | 0.37639        |                  0 |
| {8,3}  |            85 | 302.514                                 | 0.62724        |                  0 |

Hankin’s construction on regular hyperbolic tilings at three contact
angles

The table shows a second difference from the Euclidean case: on \\\\p,
q\\\\ the threshold of the reflex angle lies above \\180/p\\ degrees, at
28.42 degrees on \\\\8, 3\\\\ against 22.5 on the Euclidean octagon,
because \\1/q \< 1/2 - 1/p\\ gives \\\cos(\pi/q) \> \sin(\pi/p)\\, so
that a contact angle that already folds a Euclidean motif into a star
can leave the hyperbolic one convex. The segment length is not monotone
in \\\theta\\: on all eight tilings the shortest segment of the grid
occurs at an interior angle, 30 degrees, 45 degrees and 60 degrees,
between the half-edge at small angles and the long segments whose
meeting points approach the centre.

``` r
spec <- list(list(8, 3, 3, 67.5), list(6, 4, 2, 60), list(5, 4, 2, 72), list(12, 3, 3, 75),
             list(4, 5, 5, 45), list(10, 3, 3, 72))
patterns <- lapply(spec, function(cs) hankin(hyperbolic_tiling(cs[[1]], cs[[2]], colours = cs[[3]], min_size = 0.003),
                                             angle = cs[[4]], n = 24))
```

``` r
spal <- c("nazari", "embajadores", "alicatado", "zellige", "dos_hermanas", "generalife")
panels <- lapply(seq_along(spec), function(i) {
  cs <- spec[[i]]
  quiet_plot(patterns[[i]], palette = spal[i], linewidth = 1.8) +
    labs(title = pq_label(cs[[1]], cs[[2]]), subtitle = paste0(cs[[4]], " degrees, ", cs[[3]], " colours")) +
    panel_theme
})
wrap_plots(panels, ncol = 3) + plot_annotation(caption = wrap90(paste0(
  "hankin(hyperbolic_tiling(p, q, colours = k), angle) with the stars coloured by the perfect colouring of the tiles; ",
  "band width proportional to 1 - |z|^2, which keeps the hyperbolic width constant.")), theme = caption_theme)
```

![Six hyperbolic star
patterns](figure/hyperbolic-ornament/patterns-figure-1.png)

Six hyperbolic star patterns

The six patterns pass the same checks, to \\1.1 \times 10^{-13}\\. Every
line of a pattern runs on from tile to tile, since the half-turn about
an edge midpoint, a symmetry of the tiling, maps each ray of one tile to
the continuation of a ray of its neighbour; the two segments of
neighbouring tiles at a midpoint therefore form one geodesic arc between
a meeting point of each tile, and two such arcs cross at every contact
point with the angle \\2\theta\\. The tests of the package check this on
the drawn lines, with every sampled segment on a circle orthogonal to
the unit circle and the four segments at a midpoint in two opposite
pairs.

  

## 5 A hyperbolic translation

The product of the half-turns about the centre of a tile and about the
midpoint of one of its edges, both symmetries when \\p\\ is even, is a
hyperbolic translation by \\2\rho\\ along the geodesic through the two
points, which maps the central tile onto its neighbour. Applied in steps
to a star pattern of \\\\8, 3\\\\ with one colour of stars, it moves the
pattern along the axis, every star growing as it approaches the centre
and shrinking as it recedes toward the boundary, and the last frame
repeats the first.

``` r
s1 <- hankin(hyperbolic_tiling(8, 3, colours = 1, min_size = 0.002), angle = 67.5, n = 8)
m0 <- s1$meta$central$midpoints[1]
rho83 <- s1$meta$inradius
# Translation by distance t along the geodesic from 0 through m0.
shift <- function(z, t) { u <- m0 / Mod(m0); a <- tanh(t / 2); u * (z / u + a) / (1 + a * z / u) }
frames <- lapply(seq(0, 2 * rho83, length.out = 31)[-31], function(t) {
  f <- s1
  zl <- shift(complex(real = f$lines$x, imaginary = f$lines$y), t)
  zr <- shift(complex(real = f$regions$x, imaginary = f$regions$y), t)
  f$lines$x <- Re(zl); f$lines$y <- Im(zl); f$regions$x <- Re(zr); f$regions$y <- Im(zr)
  zc <- shift(complex(real = f$tiling$tiles$cx, imaginary = f$tiling$tiles$cy), t)
  f$tiling$tiles$cx <- Re(zc); f$tiling$tiles$cy <- Im(zc)
  f
})
# The last step returns the pattern onto itself: the meeting points of the drawn tiles
# within radius 0.9 map to meeting points.
M <- s1$tiling$meta$maps
X <- s1$meta$central$meeting
allX <- as.vector(vapply(seq_len(nrow(M)), function(i) (M[i, 1] * X + M[i, 2]) / (M[i, 3] * X + M[i, 4]), X))
inner <- allX[Mod(allX) < 0.9]
end_map <- shift(inner, 2 * rho83)
end_map <- end_map[Mod(end_map) < 0.9]
loop_err <- max(vapply(end_map, function(z) min(Mod(allX - z)), 0))
```

Hyperbolic translation of a star pattern on {8,3}

After the translation by \\2\rho = 1.5286\\, the 108 meeting points of
the drawn tiles that lie within Euclidean radius 0.9 before and after
the translation land on meeting points of the pattern to \\1.5 \times
10^{-15}\\, so the animation closes on itself.

  

## 6 Limits of the implementation

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
builds the regular tilings \\\\p, q\\\\ for \\p, q \le 24\\ from the
rotation group, so that the colourings are those of its permutation
representations, found by exhaustive search up to seven colours; tilings
by several polygons, such as the hyperbolic analogues of the Archimedean
tilings, and colourings of the full group with reflections are outside
its scope.
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
on a hyperbolic tiling requires geodesic edges, a single contact angle,
the pairing `"shortest"` and `delta = 0`, and builds the star pattern in
the Poincaré disk;
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
and
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
accept only Euclidean star patterns. A drawn tiling stops where the
tiles fall below the Euclidean size `min_size`, so that a figure is a
finite patch around the centre, and the Klein image distorts angles, so
that its star points are not the hyperbolic contact angles.

  

## References

**\[1\]** Dunham, D. (1986). Hyperbolic symmetry. *Computers and
Mathematics with Applications*, 12(1-2), 139-153.
[doi:10.1016/0898-1221(86)90147-1](https://doi.org/10.1016/0898-1221(86)90147-1)

**\[2\]** Kaplan, C. S. and Salesin, D. H. (2004). Islamic star patterns
in absolute geometry. *ACM Transactions on Graphics*, 23(2), 97-119.
[doi:10.1145/990002.990003](https://doi.org/10.1145/990002.990003)

**\[3\]** Anderson, J. W. (2005). *Hyperbolic Geometry*. Second edition.
Springer, London.
[doi:10.1007/1-84628-220-9](https://doi.org/10.1007/1-84628-220-9)

**\[4\]** Beardon, A. F. (1983). *The Geometry of Discrete Groups*.
Springer, New York.
[doi:10.1007/978-1-4612-1146-4](https://doi.org/10.1007/978-1-4612-1146-4)
