# Girih tiles and the Darb-i Imam

The girih tiles are five equilateral polygons, a regular decagon, a
regular pentagon, an elongated hexagon, a bowtie and a rhombus, whose
corner angles are all multiples of \\36^\circ\\ and whose edges are
crossed at their midpoints by decorative lines, the strap lines or
girih, at fixed angles; laid edge to edge, the tiles make the lines of
adjacent tiles join into a continuous pattern, and the tiles themselves
can be erased once the pattern is drawn. Lu and Steinhardt
[\[1\]](#ref1) proposed that the decagonal patterns of Iran and Central
Asia from the fifteenth century onwards were designed with such tiles,
and that the panel of the Darb-i Imam shrine in Isfahan shows the same
tiles at two scales related by a subdivision rule which, iterated, would
generate a quasi-periodic pattern. This article builds the tiles and
their strap lines with
[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
and
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md),
implements the subdivision with
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md),
checks the rules exactly, and computes the frequencies they imply. Its
last sections state what the later literature has found on the
construction and on the date of the panel [\[2\]](#ref2) [\[3\]](#ref3).

  

## 1 Girih tiles

Write \\\tau = (1 + \sqrt{5})/2\\ for the golden ratio. With unit edges,
the decagon has its ten corners of \\144^\circ\\ at radius \\\tau\\ from
its centre; the pentagon has five corners of \\108^\circ\\; the hexagon
has two corners of \\72^\circ\\, its tips, at distance \\\tau^2\\ from
each other, and four corners of \\144^\circ\\; the bowtie has four
corners of \\72^\circ\\ and two reflex corners of \\216^\circ\\ at its
waist; and the rhombus has corners of \\72^\circ\\ and \\108^\circ\\. In
the reference position used by
[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
every edge is parallel to \\e^{ik\pi/5}\\ for an integer \\k\\, so that
all the tiles of a girih tiling built from these positions by rotations
through multiples of \\36^\circ\\ share ten edge directions; this
property is what makes the angles of the strap lines a local rule. The
areas follow from the corner angles by elementary trigonometry: \\
A\_{\mathrm{dec}} = \tfrac{5}{2}\cot 18^\circ, \quad A\_{\mathrm{pen}} =
\tfrac{5}{4}\cot 36^\circ, \quad A\_{\mathrm{hex}} = 2\sin
36^\circ\\(1 + \cos 36^\circ), \quad A\_{\mathrm{bow}} = 2\sin
72^\circ\\(1 - \cos 72^\circ), \quad A\_{\mathrm{rho}} = \sin 72^\circ,
\\ where the hexagon is a unit by \\2\sin 36^\circ\\ rectangle with two
triangles of height \\\cos 36^\circ\\ at its ends, and the bowtie is a
\\2 \sin 72^\circ\\ by \\1\\ rectangle less two triangles of base
\\2\sin 72^\circ\\ and height \\\cos 72^\circ\\ cut from its long sides.

``` r
g <- girih_tiles()
corner_angles <- function(z) {
  n <- length(z)
  (Arg((z[c(n, seq_len(n - 1L))] - z) / (z[c(2:n, 1L)] - z)) * 180 / pi) %% 360
}
d2r <- pi / 180
closed <- c(decagon = 2.5 / tan(18 * d2r), pentagon = 1.25 / tan(36 * d2r),
            hexagon = 2 * sin(36 * d2r) * (1 + cos(36 * d2r)), bowtie = 2 * sin(72 * d2r) * (1 - cos(72 * d2r)),
            rhombus = sin(72 * d2r))
tile_tab <- do.call(rbind, lapply(g$tiles$type, function(t) {
  z <- alhamRa:::.girih_template(t)
  data.frame(Tile = t, Corners = paste(round(corner_angles(z)), collapse = ", "),
             Edges = paste(range(round(Mod(diff(c(z, z[1]))), 12)), collapse = " to "),
             Area = tile_geometry(girih_tiles(t))$area, Closed = closed[[t]])
}))
tile_tab$Error <- abs(tile_tab$Area - tile_tab$Closed)
area_err <- max(tile_tab$Error)
```

``` r
knitr::kable(transform(tile_tab, Tile = tools::toTitleCase(Tile), Area = sprintf("%.10f", Area),
                       Closed = sprintf("%.10f", Closed), Error = signif(Error, 2)),
             col.names = c("Tile", "Corner angles (degrees)", "Edge lengths", "Area", "Closed form", "Difference"),
             row.names = FALSE, align = "llrrrr", caption = "Girih tiles with unit edges")
```

| Tile     | Corner angles (degrees)                          | Edge lengths |         Area |  Closed form | Difference |
|:---------|:-------------------------------------------------|-------------:|-------------:|-------------:|-----------:|
| Decagon  | 144, 144, 144, 144, 144, 144, 144, 144, 144, 144 |       1 to 1 | 7.6942088429 | 7.6942088429 |          0 |
| Pentagon | 108, 108, 108, 108, 108                          |       1 to 1 | 1.7204774006 | 1.7204774006 |          0 |
| Hexagon  | 72, 144, 144, 72, 144, 144                       |       1 to 1 | 2.1266270209 | 2.1266270209 |          0 |
| Bowtie   | 216, 72, 72, 216, 72, 72                         |       1 to 1 | 1.3143277803 | 1.3143277803 |          0 |
| Rhombus  | 72, 108, 72, 108                                 |       1 to 1 | 0.9510565163 | 0.9510565163 |          0 |

Girih tiles with unit edges

The computed areas agree with the closed forms to \\8.9 \times
10^{-16}\\, and every edge has unit length. The decagon and the pentagon
are regular, so their symmetry groups are \\D\_{10}\\ and \\D_5\\,
whereas the hexagon, the bowtie and the rhombus have the group \\D_2\\
of the rectangle;
[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
records for each tile its centre, its rotation from the reference
position and its edge length, and the other functions of this article
work from these placements and not from the vertex lists, so that a tile
cut by the boundary of a patch keeps the decoration of the whole tile.

  

## 2 Strap lines

Lu and Steinhardt [\[1\]](#ref1) describe the decoration of every tile
by one rule: two lines cross each edge at its midpoint, and each makes
an angle of \\54^\circ\\ with the edge, so that the two lines meet each
other at \\72^\circ\\ and \\108^\circ\\. In the language of Hankin’s
method of polygons in contact, which the article on star patterns
develops, this is the contact angle \\\theta = 54^\circ\\, and in four
of the five tiles the lines stop where they first meet a line from
another midpoint. At a corner of angle \\\alpha\\ the lines from its two
adjacent midpoints, each at distance \\1/2\\ from the corner and
inclined at \\\theta\\ toward it, cut the base of the isosceles triangle
formed by the corner and the two midpoints at the angle \\\theta -
(90^\circ - \alpha/2)\\, so that they meet on the bisector of the corner
after a length \\ \ell(\alpha) = \frac{\sin(\alpha/2)}{2\cos(\alpha/2 -
36^\circ)}, \qquad \alpha \ge 72^\circ, \\ each; at \\\alpha =
72^\circ\\ the two lines are collinear and form a single segment of
length \\2\ell(72^\circ) = \sin 36^\circ\\ joining the midpoints, at
\\\alpha = 108^\circ\\ each line has length \\\ell(108^\circ) =
\sqrt{(5 + \sqrt{5})/40}\\, and at \\\alpha = 144^\circ\\ each has
length \\\ell(144^\circ) = \sin 36^\circ\\. The bowtie departs from this
local rule at its reflex corners, where the lines from the two edges of
the waist diverge; in each wing they meet instead on the long axis,
after a length \\\sin 36^\circ / \tau\\ each. The decagon departs from
it in the other direction: there the line from the midpoint \\M_k\\ of
the edge \\k\\ passes its first crossing, on the bisector of the corner
it shares with the edge \\k + 1\\ at distance \\\tau - 1/2 =
\sqrt{5}/2\\ from the centre, and continues to the point
\\M\_{k+1}/\tau\\ of the segment from the centre to \\M\_{k+1}\\, after
a total length \\\sin 72^\circ\\. The twenty segments of the decagon
draw a ten-pointed star with its points at the edge midpoints and point
angle \\180^\circ - 2\theta = 72^\circ\\, the star \\\\10/3\\\\ of
Cromwell’s notation [\[2\]](#ref2), divided into ten kites and a central
ten-pointed star by the crossings. The greedy pairing of Hankin’s method
at \\54^\circ\\ would stop the decagon lines at their first crossing,
and the comparison below shows both readings.

``` r
strap_len <- lapply(stats::setNames(g$tiles$type, g$tiles$type), function(t) {
  s <- alhamRa:::.girih_straps(t)
  sort(Mod(s$z1 - s$z0))
})
ell <- function(a) sin(a / 2 * d2r) / (2 * cos((a / 2 - 36) * d2r))
expected_len <- list(decagon = rep(sin(72 * d2r), 20), pentagon = rep(ell(108), 10),
                     hexagon = c(rep(sin(36 * d2r), 2), rep(ell(144), 8)),
                     bowtie = c(rep(sin(36 * d2r) / tau, 4), rep(sin(36 * d2r), 4)),
                     rhombus = c(rep(ell(108), 4), rep(sin(36 * d2r), 2)))
len_err <- max(unlist(Map(function(a, b) abs(a - sort(b)), strap_len, expected_len)))
# The angle that every line makes with the edge through whose midpoint it passes.
mid_angles <- unlist(lapply(g$tiles$type, function(t) {
  z <- alhamRa:::.girih_template(t); n <- length(z)
  M <- (z + z[c(2:n, 1L)]) / 2; u <- z[c(2:n, 1L)] - z
  s <- alhamRa:::.girih_straps(t)
  e <- c(s$z0, s$z1); d <- c(s$z1 - s$z0, s$z0 - s$z1)
  k <- match(round(e, 9), round(M, 9))
  abs(Arg(d[!is.na(k)] / u[k[!is.na(k)]])) * 180 / pi
}))
angle_err <- max(pmin(abs(mid_angles - 54), abs(mid_angles - 126)))
# The decagon by the greedy rule of Hankin's method at 54 degrees.
zd <- alhamRa:::.girih_template("decagon")
hk_dec <- hankin(tiling(list(cbind(Re(zd), Im(zd))), type = "decagon"), angle = 54)
hk_len <- range(sqrt((hk_dec$segments$xend - hk_dec$segments$x)^2 + (hk_dec$segments$yend - hk_dec$segments$y)^2))
# Regions inside the decagon and their corner angles.
reg_dec <- star_regions(girih_pattern(girih_tiles("decagon")))
reg_z <- split(complex(real = reg_dec$coords$x, imaginary = reg_dec$coords$y), reg_dec$coords$id)
reg_angles <- lapply(reg_z, corner_angles)
kite_angles <- unique(lapply(reg_angles[reg_dec$tiles$type == "quadrilateral"], function(a) sort(round(a, 9))))
star_angles <- sort(unique(round(unlist(reg_angles[reg_dec$tiles$type == "10-pointed star"]), 9)))
```

``` r
pg <- girih_pattern(g)
top <- ggplot() +
  geom_polygon(data = polys(g), aes(x, y, group = id, fill = type), colour = "grey45", linewidth = 0.3) +
  geom_segment(data = segs(pg), aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.9,
               lineend = "round") +
  scale_fill_manual(values = tile_cols, labels = tools::toTitleCase) +
  coord_equal() + art + labs(title = "Girih tiles with their strap lines")
dec_poly <- data.frame(x = Re(zd), y = Im(zd))
one <- function(s, ttl) {
  ggplot() + geom_polygon(data = dec_poly, aes(x, y), fill = tile_cols[["decagon"]], colour = "grey45") +
    geom_segment(data = s, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.8,
                 lineend = "round") +
    coord_equal() + art + labs(title = ttl)
}
pd <- girih_pattern(girih_tiles("decagon"))
library(patchwork)
(top / (one(segs(hk_dec), "Greedy pairing at 54 degrees") | one(segs(pd), "Girih decagon"))) +
  plot_layout(heights = c(1, 1.15)) +
  plot_annotation(caption = wrap90(paste0(
    "Top: the five tiles of girih_tiles() with the lines of girih_pattern(), crossing every edge midpoint at 54 and ",
    "126 degrees. Bottom: in the decagon the greedy rule of hankin() stops each line at its first crossing (length ",
    format(round(hk_len[1], 6)), "), whereas the girih lines run on to length sin 72 = ", format(round(sin(72 * d2r), 6)),
    " and draw the star {10/3} with its points at the edge midpoints.")), theme = caption_theme)
```

![Girih tiles and the decagon by the greedy
rule](figure/girih/straps-figure-1.png)

Girih tiles and the decagon by the greedy rule

``` r
len_tab <- do.call(rbind, lapply(names(strap_len), function(t) {
  tb <- table(round(strap_len[[t]], 9))
  data.frame(Tile = tools::toTitleCase(t), Segments = length(strap_len[[t]]),
             Lengths = paste0(names(tb), " (", as.integer(tb), ")", collapse = ", "))
}))
knitr::kable(len_tab, col.names = c("Tile", "Segments", "Segment lengths (number)"), row.names = FALSE,
             caption = "Strap segments of the unit girih tiles")
```

| Tile     | Segments | Segment lengths (number)         |
|:---------|---------:|:---------------------------------|
| Decagon  |       20 | 0.951056516 (20)                 |
| Pentagon |       10 | 0.425325404 (10)                 |
| Hexagon  |       10 | 0.587785252 (10)                 |
| Bowtie   |        8 | 0.363271264 (4), 0.587785252 (4) |
| Rhombus  |        6 | 0.425325404 (4), 0.587785252 (2) |

Strap segments of the unit girih tiles

The segment lengths agree with the expressions above to \\3.3 \times
10^{-16}\\, and every line meets the edge through whose midpoint it
passes at \\54^\circ\\ or \\126^\circ\\ to within \\2.8 \times
10^{-14}\\ degrees. Inside the decagon,
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
finds 10 kites, all with angles \\72^\circ, 72^\circ, 72^\circ,
144^\circ\\ in some order, around one ten-pointed star whose corners
measure \\108^\circ\\ at its points and \\216^\circ\\ at its inner
corners. The extension of a decagon line beyond its first crossing has
length \\\sin 72^\circ - \sin 36^\circ = \sin 36^\circ/\tau\\, the
length of the four short segments of the bowtie, so that the kites
between the star \\\\10/3\\\\ and the corners of the decagon are
congruent to the kites in the wings of the bowtie, as Cromwell
[\[2\]](#ref2) observes.

  

## 3 Continuity across edges

Since every line meets its edge at the midpoint and at the same pair of
angles, and since two tiles that share an edge see it with opposite
orientations, the line of one tile through a shared midpoint continues
straight into a line of the other tile; the pattern of a girih tiling is
therefore a union of straight-line paths that bend only inside the
tiles. The check below takes the whole tiles of one subdivided decagon,
of the next section, and examines every point at which four segment ends
meet, which are the midpoints of the interior edges.

``` r
d1_in <- girih_subdivide(girih_tiles("decagon", edge = lam), boundary = "inside")
p_in <- girih_pattern(d1_in)
s <- p_in$segments
ends <- complex(real = c(s$x, s$xend), imaginary = c(s$y, s$yend))
dirs <- complex(real = c(s$xend - s$x, s$x - s$xend), imaginary = c(s$yend - s$y, s$y - s$yend))
tile_of <- c(s$tile, s$tile)
key <- paste(round(Re(ends), 7), round(Im(ends), 7))
groups <- split(seq_along(key), key)
four <- groups[lengths(groups) == 4L]
# For each line of one tile, the distance of its unit direction from the
# reverse of the nearest direction of the other tile.
straight_err <- max(vapply(four, function(gi) {
  u <- dirs[gi] / Mod(dirs[gi])
  a <- tile_of[gi] == tile_of[gi][1]
  max(vapply(which(a), function(i) min(Mod(u[i] + u[!a])), numeric(1)))
}, numeric(1)))
two_tiles <- all(vapply(four, function(gi) length(unique(tile_of[gi])) == 2L, logical(1)))
il1 <- interlace(p_in)
# A wider band for the figure, which shows the centre of the patch.
il_fig <- interlace(p_in, width = 0.24)
```

The patch has 181 whole tiles and 550 interior midpoints; at each of
them the four segment ends come from two tiles, and each line continues
into a line of the other tile with a direction that differs from the
straight continuation by at most \\3.6 \times 10^{-15}\\. The strands of
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
follow these straight paths, and the alternation of over and under
crossings, the subject of the article on interlace, is consistent on
this pattern, with 860 crossings on 123 strands.

``` r
plot(il_fig, fill = "#F5F0E6", border = navy, linewidth = 0.3, background = blue) +
  coord_equal(xlim = c(-6.5, 6.5), ylim = c(-6.5, 6.5), expand = FALSE) +
  labs(caption = wrap90(paste0(
    "Centre of interlace() on girih_pattern() of the ", nrow(d1_in$tiles), " whole tiles of one subdivided decagon ",
    "with small edge 1, band width 0.24; the ", nrow(il_fig$crossings), " crossings of the patch alternate along ",
    "every strand."))) +
  caption_theme
```

![Interlace on the whole tiles of a subdivided
decagon](figure/girih/interlace-figure-1.png)

Interlace on the whole tiles of a subdivided decagon

  

## 4 Subdivision rules

Lu and Steinhardt [\[1\]](#ref1) showed in their Fig. 3D and 3E how the
large bowtie and the large decagon of the Darb-i Imam panel are covered
by small decagons, hexagons and bowties, the three tiles that Cromwell
[\[2\]](#ref2) calls the standard triad; P. J. Lu’s drawing of the
corresponding rule for the large hexagon is reproduced by Tennant
[\[4\]](#ref4). The coordinates used by
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
were read from the vector paths of these figures and snapped to the
module \\\mathbb{Z}\[\zeta\]\\, \\\zeta = e^{2\pi i/5}\\, in which every
vertex of a girih tiling with unit edges in the reference directions
lies; the package stores one child per orbit of the symmetry group of
the parent, \\D\_{10}\\ for the decagon and \\D_2\\ for the hexagon and
the bowtie, and expands the orbits on first use. Write \\ \lambda = 4 +
2\sqrt{5} = 2\tau^3 \approx 8.472136 \\ for the ratio of the large edge
to the small edge, the scale factor that Cromwell lists for the spandrel
of the Darb-i Imam [\[2\]](#ref2). Every large edge is cut by the small
tiles in the same way: a half hexagon split along its long axis, of
length \\\tau^2\\, a half decagon split through two opposite corners, of
length \\2\tau\\, and a second half hexagon, so that \\\lambda =
\tau^2 + 2\tau + \tau^2\\, an identity that follows from \\\tau^2 =
\tau + 1\\. Since the cut is symmetric about the midpoint of the edge,
the halves cut from two large tiles that share an edge form whole small
tiles, and the subdivision of an edge-to-edge tiling by decagons,
hexagons and bowties is again such a tiling; pentagons and rhombi have
no rule, and
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
refuses them. The argument `boundary` decides the treatment of the
halves on the boundary of the region: `"clip"` keeps the half pieces,
`"whole"` completes them into whole tiles that overhang the region, and
`"inside"` drops them.

``` r
rules <- lapply(c(decagon = "decagon", hexagon = "hexagon", bowtie = "bowtie"), function(t) {
  big <- girih_tiles(t, edge = lam)
  list(big = big, clip = girih_subdivide(big), inside = girih_subdivide(big, boundary = "inside"))
})
# Positions along every large edge of the small-tile vertices that lie on it.
cut_positions <- unlist(lapply(rules, function(r) {
  zb <- complex(real = r$big$coords$x, imaginary = r$big$coords$y)
  zs <- complex(real = r$clip$coords$x, imaginary = r$clip$coords$y)
  n <- length(zb)
  lapply(seq_len(n), function(k) {
    a <- zb[k]; b <- zb[if (k == n) 1L else k + 1L]
    t <- Re((zs - a) * Conj(b - a)) / Mod(b - a)
    off <- abs(Im((zs - a) * Conj(b - a))) / Mod(b - a)
    sort(unique(round(t[off < 1e-9 & t > -1e-9 & t < Mod(b - a) + 1e-9], 9)))
  })
}), recursive = FALSE)
cut_expected <- c(0, tau^2, tau^2 + 2 * tau, lam)
cut_ok <- all(vapply(cut_positions, function(p) length(p) == 4L && max(abs(p - cut_expected)) < 1e-8, logical(1)))
cover <- vapply(rules, function(r) abs(sum(tile_geometry(r$clip)$area) / tile_geometry(r$big)$area - 1), numeric(1))
counts <- vapply(rules, function(r) c(whole = sum(r$clip$tiles$part == "whole"),
                                      cut = sum(r$clip$tiles$part == "partial")), numeric(2))
sym <- vapply(rules, function(r) identify_symmetry(r$clip)$group, character(1))
```

``` r
rule_panel <- function(r, ttl) {
  co <- polys(r$clip)
  ggplot() +
    geom_polygon(data = co, aes(x, y, group = id, fill = type, alpha = part), colour = "grey35", linewidth = 0.2) +
    geom_polygon(data = r$big$coords, aes(x, y), fill = NA, colour = blue, linewidth = 0.9) +
    scale_fill_manual(values = tile_cols[c("decagon", "hexagon", "bowtie")], labels = tools::toTitleCase) +
    scale_alpha_manual(values = c(whole = 1, partial = 0.45), guide = "none") +
    coord_equal() + art + labs(title = ttl)
}
(rule_panel(rules$decagon, "Decagon") | rule_panel(rules$hexagon, "Hexagon") | rule_panel(rules$bowtie, "Bowtie")) +
  plot_layout(widths = c(1.35, 1.2, 0.75), guides = "collect") +
  plot_annotation(caption = wrap90(paste0(
    "girih_subdivide() with boundary = \"clip\" on a large tile of edge 4 + 2 sqrt(5); pale pieces are the halves cut by ",
    "a large edge. Every large edge is cut at tau^2 and tau^2 + 2 tau.")), theme = caption_theme) &
  theme(legend.position = "bottom", legend.title = element_blank())
```

![Subdivision rules of the large decagon, hexagon and
bowtie](figure/girih/rules-figure-1.png)

Subdivision rules of the large decagon, hexagon and bowtie

Every large edge of the three rules is cut at the positions \\0, \tau^2,
\tau^2 + 2\tau, \lambda\\ and at no others. The clipped children cover
their parents with relative area errors of \\3.6 \times 10^{-13}\\, \\1
\times 10^{-12}\\ and \\3.3 \times 10^{-13}\\, the decagon rule has 181
whole children and 30 halves, the hexagon rule 45 and 18, and the bowtie
rule 25 and 18, and the generic route of
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
reads the subdivided tiles as D10, D2 and D2, the groups of the parents.

  

## 5 Substitution matrix and frequencies

Count a half tile as one half, and let \\M\_{ij}\\ be the number of
small tiles of type \\i\\ in a large tile of type \\j\\, with the types
ordered as decagon, hexagon and bowtie. The matrix computed from the
rules is \\ M = \begin{pmatrix} 36 & 10 & 6 \\ 80 & 22 & 14 \\ 80 & 22 &
14 \end{pmatrix}, \\ the matrix whose eigenvalues Tennant [\[4\]](#ref4)
reports. Its characteristic polynomial is \\\mu(\mu^2 - 72\mu + 16)\\,
so its eigenvalues are \\36 \pm 16\sqrt{5}\\ and \\0\\, and the
Perron-Frobenius eigenvalue \\36 + 16\sqrt{5} = (4 + 2\sqrt{5})^2 =
\lambda^2\\ is the ratio of the areas of a large and a small tile, as it
must be for a subdivision by similar tiles. The row vector of areas \\a
= (A\_{\mathrm{dec}}, A\_{\mathrm{hex}}, A\_{\mathrm{bow}})\\ is a left
eigenvector, \\a M = \lambda^2 a\\, which restates that the children
fill the parent, and the right eigenvector \\v = (1, \sqrt{5},
\sqrt{5})^{\top}\\ gives the limiting proportions of the three tiles:
since all entries of \\M\\ are positive, \\M^k e_j / \lVert M^k e_j
\rVert_1 \to v / \lVert v \rVert_1\\ for every starting tile \\j\\,
where \\e_j\\ is the \\j\\-th unit vector.

``` r
ty <- c("decagon", "hexagon", "bowtie")
R <- alhamRa:::.girih_rules()
M <- sapply(ty, function(pa) sapply(ty, function(t) sum(R[[pa]]$type == t & R[[pa]]$part == "whole") +
                                      sum(R[[pa]]$type == t & R[[pa]]$part == "half") / 2))
ev <- eigen(M)
ev_err <- max(abs(ev$values - c(36 + 16 * sqrt(5), 36 - 16 * sqrt(5), 0)))
a <- vapply(ty, function(t) tile_geometry(girih_tiles(t))$area, numeric(1))
left_err <- max(abs(a %*% M - lam^2 * a)) / max(a)
v <- ev$vectors[, 1] / ev$vectors[1, 1]
right_err <- max(abs(v - c(1, sqrt(5), sqrt(5))))
# Area fractions of the clipped level-2 subdivision of a decagon, against M^2.
d2 <- girih_subdivide(girih_tiles("decagon", edge = lam^2), levels = 2)
frac2 <- tapply(tile_geometry(d2)$area / a[d2$tiles$type], factor(d2$tiles$type, levels = ty), sum)
M2 <- M %*% M
lvl2_err <- max(abs(frac2 - M2[, "decagon"]))
# Proportions of the three tiles over eight levels from each starting tile.
props <- do.call(rbind, lapply(ty, function(j) {
  x <- diag(3)[, match(j, ty)]
  do.call(rbind, lapply(1:8, function(k) {
    x <<- M %*% x
    data.frame(start = j, level = k, hex_dec = x[2] / x[1], hex_bow = x[2] / x[3])
  }))
}))
dec_area_share <- a[["decagon"]] / sum(a * v)
dec_area_err <- abs(a[["decagon"]] - sqrt(5) * (a[["hexagon"]] + a[["bowtie"]]))
```

``` r
ggplot(props, aes(level, hex_dec, colour = tools::toTitleCase(start))) +
  geom_hline(yintercept = sqrt(5), colour = "grey50", linetype = "22") +
  geom_line(linewidth = 0.7) + geom_point(size = 1.8) +
  scale_colour_manual(values = c(Decagon = "#B8862B", Hexagon = "#1F3A5F", Bowtie = "#8B3A3A"), name = "Starting tile") +
  scale_x_continuous(breaks = 1:8) +
  labs(title = "Ratio of hexagons to decagons by level", x = "Level of subdivision", y = "Hexagons per decagon",
       caption = wrap90(paste0("Counts M^k e_j from the substitution matrix of girih_subdivide(), halves counted as one ",
                               "half; the dashed line is sqrt(5). The number of hexagons equals the number of bowties ",
                               "at every level."))) +
  theme_minimal() + caption_theme + theme(legend.position = "bottom")
```

![Ratio of hexagons to decagons over eight
levels](figure/girih/matrix-figure-1.png)

Ratio of hexagons to decagons over eight levels

The eigenvalues agree with \\36 \pm 16\sqrt{5}\\ and \\0\\ to \\8.9
\times 10^{-16}\\, the relative error of the identity \\aM = \lambda^2
a\\ is \\1.5 \times 10^{-14}\\, and the right eigenvector equals \\(1,
\sqrt{5}, \sqrt{5})^{\top}\\ to \\8.9 \times 10^{-16}\\. The tiling
itself confirms the matrix: the area fractions of the small tiles in the
clipped two-level subdivision of one decagon, which has 14,211 tiles,
reproduce the column \\M^2 e_1 = (2576, 5760, 5760)^{\top}\\ to \\3.7
\times 10^{-10}\\. The limiting share of the area covered by decagons is
\\A\_{\mathrm{dec}} / (A\_{\mathrm{dec}} + \sqrt{5}A\_{\mathrm{hex}} +
\sqrt{5}A\_{\mathrm{bow}}) = 0.5\\, since \\A\_{\mathrm{dec}} =
\sqrt{5}(A\_{\mathrm{hex}} + A\_{\mathrm{bow}})\\ to \\8.9 \times
10^{-16}\\.

The second and third rows of \\M\\ are equal, so every large tile, and
every patch obtained by subdividing whole tiles, contains as many small
hexagons as small bowties when halves count as one half; the ratio of
hexagons to bowties is \\1\\ at every level, and the irrational limiting
ratio is that of hexagons to decagons, \\\sqrt{5} = 2\tau - 1\\. Lu and
Steinhardt [\[1\]](#ref1) state on p. 1107 that “the asymptotic ratio of
hexagons to bowties approaches the golden ratio \\\tau\\”; the rules of
their Fig. 3D and 3E, with the hexagon rule of Tennant’s reproduction,
do not give that ratio. Their conclusion survives the correction,
however: in a periodic tiling the ratio of the numbers of two kinds of
tile per period is rational, so a tiling in which hexagons and decagons
occur in the ratio \\\sqrt{5}\\ cannot be periodic.

  

## 6 Two scales of strap lines

The Darb-i Imam panel shows two patterns at once: a large-scale pattern
of strap lines on the large tiles, and a small-scale pattern on the
small tiles that fill them [\[1\]](#ref1). With
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
applied to the large tiles and to their subdivision, the two patterns
are drawn in the same coordinates, and a second subdivision adds a third
scale that no historical panel shows; the figure below draws the three
scales over one large decagon.

``` r
big0 <- girih_tiles("decagon", edge = lam^2)
d1 <- girih_subdivide(big0)
L0 <- segs(girih_pattern(big0))
L1 <- segs(girih_pattern(d1))
L2 <- segs(girih_pattern(d2))
# Two large tiles that share an edge: a decagon and a bowtie on its upper edge.
apo <- tau * cos(18 * d2r)
pair_tiles <- girih_tiles(c("decagon", "bowtie"), edge = lam, centre = c(0, 1i * lam * (apo + sin(72 * d2r))))
pair_sub <- girih_subdivide(pair_tiles)
pair_cut <- sum(pair_sub$tiles$part == "partial")
# Three halves on each side of the common edge become three whole tiles.
pair_expect_cut <- counts["cut", "decagon"] + counts["cut", "bowtie"] - 2 * 3
```

``` r
ggplot() +
  geom_polygon(data = polys(d2), aes(x, y, group = id, fill = type), colour = NA) +
  scale_fill_manual(values = c(decagon = "#EFE3C2", hexagon = "#D8E1EA", bowtie = "#E9D3CB"), guide = "none") +
  geom_segment(data = L2, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.12) +
  geom_segment(data = L1, aes(x = x, y = y, xend = xend, yend = yend), colour = "#8B3A3A", linewidth = 0.9,
               alpha = 0.8, lineend = "round") +
  geom_segment(data = L0, aes(x = x, y = y, xend = xend, yend = yend), colour = gold, linewidth = 3.2, alpha = 0.75,
               lineend = "round") +
  geom_polygon(data = big0$coords, aes(x, y), fill = NA, colour = blue, linewidth = 0.8) +
  coord_equal() + art +
  labs(caption = wrap90(paste0(
    "Lines of girih_pattern() on a large decagon (gold), on its subdivision (red, ", nrow(d1$tiles), " tiles) and on ",
    "the second subdivision (navy, ", format(nrow(d2$tiles), big.mark = ","), " tiles); the edge ratio between ",
    "consecutive scales is 4 + 2 sqrt(5).")))
```

![Three scales of strap lines over one large
decagon](figure/girih/scales-figure-1.png)

Three scales of strap lines over one large decagon

``` r
ggplot() +
  geom_polygon(data = polys(pair_sub), aes(x, y, group = id, fill = type, alpha = part), colour = "grey40",
               linewidth = 0.2) +
  scale_fill_manual(values = tile_cols[c("decagon", "hexagon", "bowtie")], labels = tools::toTitleCase) +
  scale_alpha_manual(values = c(whole = 1, partial = 0.45), guide = "none") +
  geom_segment(data = segs(girih_pattern(pair_sub)), aes(x = x, y = y, xend = xend, yend = yend), colour = navy,
               linewidth = 0.35) +
  geom_segment(data = segs(girih_pattern(pair_tiles)), aes(x = x, y = y, xend = xend, yend = yend), colour = gold,
               linewidth = 2, alpha = 0.8, lineend = "round") +
  geom_polygon(data = pair_tiles$coords, aes(x, y, group = id), fill = NA, colour = blue, linewidth = 0.8) +
  coord_equal() + art +
  labs(caption = wrap90(paste0(
    "girih_subdivide() on a large decagon and a large bowtie with a common edge, with the lines of girih_pattern() on ",
    "both scales: the halves cut from the two sides of that edge form whole tiles, and only ", pair_cut, " halves ",
    "remain, drawn pale, on the outer boundary.")))
```

![Subdivision of a decagon and a bowtie that share an
edge](figure/girih/pair-figure-1.png)

Subdivision of a decagon and a bowtie that share an edge

Along the common edge of the decagon and the bowtie, the two half
hexagons and the half decagon cut from each side fuse into three whole
tiles, so that the six halves on that edge drop out of the 30 and 18
halves of the two rules taken apart; the subdivided pair has \\42 = 30 +
18 - 6\\ halves left, all on the outer boundary, and the small-scale
lines run straight across the former large edge, by the argument of the
section on continuity.

  

## 7 Construction and date of the Darb-i Imam panel

The rules implemented here are those that Lu and Steinhardt
[\[1\]](#ref1) drew for the large bowtie and the large decagon, and
their subdivisions have the full symmetry of the parent tile. Cromwell
[\[2\]](#ref2) compared the small-scale pattern of a tympanum of the
Darb-i Imam with the large-scale modules and found that the arrangement
of the small bowties is consistent between the pentagonal compartments
of the large-scale pattern but not between the large decagons, nor
symmetric within them; he concludes that the small-scale pattern was
produced by filling the compartments, not by subdividing the large
tiles, and that the reconstruction of Lu and Steinhardt “looks
superficially like” the mosaic without matching it. In the same survey
of forty two-level patterns from Iran and Central Asia, none of the
medieval examples is quasi-periodic [\[2\]](#ref2). The patterns drawn
by
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
are therefore idealisations, exact for the rules as drawn, and not
copies of the panel.

Lu and Steinhardt date the portal to 1453 [\[1\]](#ref1), the date of
the shrine. Lauwers [\[3\]](#ref3) points to an Arabic inscription
directly above the present entrance, dated 1129 AH (1717 CE), which in
his reading dates that extension of the shrine, and to architectural
descriptions of the building that the recent literature on Islamic
patterns had overlooked; he argues that the panel in question dates from
the end of the Safavid period, 1715 to 1717, so that the techniques it
shows would belong to the eighteenth century and not to the fifteenth.
The geometry of this article does not depend on either date.

  

## 8 Limits of the implementation

The rule of the large hexagon comes from a raster reproduction of Lu’s
drawing [\[4\]](#ref4), snapped to \\\mathbb{Z}\[\zeta\]\\; its counts,
its symmetry and the exact coverage of the parent agree with Tennant’s
matrix and with the area identity, but no vector source was available
for it. Pentagons and rhombi have no rule, so tilings that contain them
can be decorated with
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
but not subdivided. Each level multiplies the number of tiles by about
\\\lambda^2 \approx 71.8\\, and
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
stops at three levels. Finally, the strap lines are the decorations of
Lu and Steinhardt’s Fig. 1; other decorations of the same tiles exist in
the historical record, for instance with lines meeting the edges at
other angles, and are drawn with
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
on the same tiles.

``` r
g <- girih_tiles()                                   # The five tiles.
p <- girih_pattern(g)                                # Their strap lines, a star_pattern.
d <- girih_subdivide(girih_tiles("decagon"), levels = 2, boundary = "clip")
plot(d, fill = "type")
plot(girih_pattern(d))
plot(interlace(girih_pattern(girih_subdivide(girih_tiles("hexagon"), boundary = "inside"))))
identify_symmetry(girih_subdivide(girih_tiles("bowtie")))
```

  

## References

**\[1\]** Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and
quasi-crystalline tilings in medieval Islamic architecture. *Science*,
315(5815), 1106-1110.
[doi:10.1126/science.1135491](https://doi.org/10.1126/science.1135491)

**\[2\]** Cromwell, P. R. (2016). Modularity and hierarchy in Persian
geometric ornament. *Nexus Network Journal*, 18(1), 7-54.
[doi:10.1007/s00004-015-0280-6](https://doi.org/10.1007/s00004-015-0280-6)

**\[3\]** Lauwers, L. (2018). Darb-e Imam tessellations: a mistake of
250 years. *Nexus Network Journal*, 20(2), 321-329.
[doi:10.1007/s00004-018-0391-y](https://doi.org/10.1007/s00004-018-0391-y)

**\[4\]** Tennant, R. (2008). Medieval Islamic architecture,
quasicrystals, and Penrose and girih tiles: questions from the
classroom. *Bridges Leeuwarden: Mathematics, Music, Art, Architecture,
Culture*, 297-304.
