# Truchet tiles, knots, phyllotaxis and roulettes

Sébastien Truchet described in a memoir of 1704 the patterns that one
square tile, divided by its diagonal into two triangles of contrasting
colours, produces in its four orientations; in the paper in which Smith
and Boucher [\[1\]](#ref1) published an English translation of the
memoir, Smith replaced the diagonal by two quarter circles centred at
opposite corners, and the curves of these tiles close into loops whose
statistics, for random orientations, are those of the hulls of critical
percolation clusters [\[2\]](#ref2). The plaits with breaks of Celtic
knotwork [\[5\]](#ref5) are the medial graphs of the minors of a grid,
so that their number of strands is a dimension over the field with two
elements [\[6\]](#ref6), [\[7\]](#ref7), and the florets of Vogel’s
model of the sunflower head [\[9\]](#ref9), together with the roses and
trochoids catalogued by Lawrence [\[10\]](#ref10), complete a set of
ornaments that the package builds from a few integers. This article
constructs each family with
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md),
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md),
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)
and
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md),
and checks every construction against the relation that defines it: the
2-colouring of the regions of a Smith tiling and the exponent of its
curves, the count of the strands of a knot by tracing and by linear
algebra, the Fibonacci numbers of the parastichies of a spiral, and the
periods, symmetries and areas of the roulettes in closed form.

  

## 1 Smith’s quarter-circle tiles

Let the tile \\(i, j)\\, \\0 \le i \< n_1\\, \\0 \le j \< n_2\\, be the
unit square \\\[i, i + 1\] \times \[j, j + 1\]\\ of an \\n_1 \times
n_2\\ rectangle, the arguments `n` and `m` of
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
and let \\o\_{ij} \in \\0, 1\\\\ be its orientation. Orientation 0 joins
the midpoint of the south side to that of the west side by the quarter
circle of radius 1/2 centred at the corner \\(i, j)\\, and the north
side to the east side by the quarter circle centred at \\(i + 1, j +
1)\\; orientation 1 uses the corners \\(i + 1, j)\\ and \\(i, j + 1)\\.
Every interior side midpoint lies on one arc of each of the two tiles
that share the side, and a midpoint on the boundary of the rectangle
lies on one arc only, so the \\2n_1 n_2\\ arcs form disjoint closed
loops and open paths whose ends are the \\2(n_1 + n_2)\\ boundary
midpoints, which makes \\n_1 + n_2\\ open paths in every tiling. The two
arcs of a tile cut it into two caps, each a quarter disc around one
corner, and a band between the arcs that contains the other two corners;
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)
traces the curves in C++ and records, for every arc, its curve and its
position along it.

Proposition 1 (parity colouring). Split the corners \\(i, j)\\ of the
tiles by the parity of \\i + j\\, and colour every cap and every band by
the parity of the corners it contains. Then every piece contains corners
of one parity only, two pieces that meet along a side of a tile have the
same colour, and two pieces separated by an arc have different colours,
so the regions bounded by the curves are properly 2-coloured.

*Proof.* The two caps of orientation 0 surround \\(i, j)\\ and \\(i + 1,
j + 1)\\, both of the parity of \\i + j\\, and its band contains \\(i +
1, j)\\ and \\(i, j + 1)\\, of the other parity; orientation 1 exchanges
the roles of the two diagonals, so every piece contains corners of one
parity, and every arc separates a cap from the band of its tile, of the
other parity. The midpoint of a side splits it into two halves, and the
half that ends at a corner \\v\\ lies, in each of the two tiles that
share the side, in the piece that contains \\v\\: in the cap around
\\v\\ when the tile has a cap there, in the band otherwise. The pieces
on the two sides of that half therefore both contain \\v\\ and have its
colour. \\\square\\

The code below draws a tiling of \\60 \times 40\\ tiles, counts its
curves, and tests Proposition 1 on the public output of
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
with a point placed \\10^{-6}\\ inside and another \\10^{-6}\\ outside
every arc, at a random angle along it, and with 20,000 pairs of points
on the two sides of the interior vertical sides and as many on the
horizontal ones, away from their midpoints.

``` r
tt <- truchet_tiling(60, 40, seed = 7)
loops <- tt$loops
o <- tt$orientations
# Colour of a point from the orientations: the parity of the corner of the cap that contains it,
# or the parity of the band of its tile.
colour_at <- function(x, y) {
  i <- floor(x)
  j <- floor(y)
  ov <- o[cbind(i + 1, j + 1)]
  c1x <- ifelse(ov == 0, i, i + 1)
  c2x <- ifelse(ov == 0, i + 1, i)
  in1 <- (x - c1x)^2 + (y - j)^2 < 0.25
  in2 <- (x - c2x)^2 + (y - j - 1)^2 < 0.25
  band <- ifelse(ov == 0, (i + j + 1) %% 2, (i + j) %% 2)
  ifelse(in1, (c1x + j) %% 2, ifelse(in2, (c2x + j + 1) %% 2, band))
}
set.seed(11)
a <- tt$arcs
start <- ifelse(a$cy == a$j, ifelse(a$cx == a$i, 0, pi / 2), ifelse(a$cx == a$i + 1, pi, 3 * pi / 2))
phi <- start + runif(nrow(a), 0.01, pi / 2 - 0.01)
inside <- colour_at(a$cx + (0.5 - 1e-6) * cos(phi), a$cy + (0.5 - 1e-6) * sin(phi))
outside <- colour_at(a$cx + (0.5 + 1e-6) * cos(phi), a$cy + (0.5 + 1e-6) * sin(phi))
# Pairs of points on the two sides of the interior sides of the tiles, away from their midpoints.
u <- runif(20000, 0.02, 0.48) + sample(c(0, 0.5), 20000, TRUE)
kx <- sample(1:59, 20000, TRUE)
ky <- sample(0:39, 20000, TRUE)
vertical_ok <- colour_at(kx - 1e-7, ky + u) == colour_at(kx + 1e-7, ky + u)
hx <- sample(0:59, 20000, TRUE)
hy <- sample(1:39, 20000, TRUE)
horizontal_ok <- colour_at(hx + u, hy - 1e-7) == colour_at(hx + u, hy + 1e-7)
```

The 4,800 arcs lie on 324 curves, of which 224 are closed and 100 are
open, \\n_1 + n_2 = 100\\; every arc lies on one curve, since the
numbers of arcs of the curves add up to 4,800. The colours on the two
sides of an arc differ at 4,800 of the 4,800 arcs, and the colours on
the two sides of a side agree at 40,000 of the 40,000 pairs. The figure
shows the parity colouring, the curves of the same tiling coloured one
by one, and Truchet’s original half-coloured tiles.

``` r
t20 <- truchet_tiling(20, seed = 3)
f1 <- quiet_plot(t20, palette = "nazari", linewidth = 0.5) + labs(title = "Regions by parity")
f2 <- quiet_plot(t20, colour_by = "loop", palette = "embajadores", linewidth = 1) + labs(title = "Curves one by one")
f3 <- quiet_plot(truchet_tiling(20, style = "triangle", seed = 5), palette = "alicatado") +
  labs(title = "Half-coloured tiles of Truchet")
last <- (f1 | f2 | f3) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "truchet_tiling(20, seed = 3) coloured by the parity of the corners in each piece (left) and with one colour per ",
  "curve (centre); truchet_tiling(20, style = \"triangle\", seed = 5) with the four orientations of the tile ",
  "divided by its diagonal (right).")), theme = caption_theme)
```

![Smith and Truchet tilings](figure/ornaments/smith-figure-1.png)

Smith and Truchet tilings

  

## 2 Curves of random tilings and percolation hulls

The corners of parity 0 form a square lattice \\\mathcal{L}\_0\\ of
spacing \\\sqrt 2\\, rotated by 45 degrees, whose bonds are the
diagonals of the tiles that join two corners of parity 0, and the
corners of parity 1 form the dual lattice \\\mathcal{L}\_1\\; every tile
contains one bond of each lattice, and the two bonds cross at its
centre.

Proposition 2 (bond percolation). Declare a bond of \\\mathcal{L}\_0\\
or \\\mathcal{L}\_1\\ open when the band of its tile contains it. Then
every tile opens exactly one of its two bonds, so a bond of
\\\mathcal{L}\_0\\ is open exactly when the dual bond of
\\\mathcal{L}\_1\\ is closed, and the curves of the tiling are the
boundaries between the open clusters of \\\mathcal{L}\_0\\ and those of
\\\mathcal{L}\_1\\. With independent orientations equal to 1 with
probability \\p\\, the bonds of \\\mathcal{L}\_0\\ in the direction of
\\(1, 1)\\ are open with probability \\p\\, and those in the direction
of \\(1, -1)\\ with probability \\1 - p\\.

*Proof.* The band of a tile joins its two corners of one parity across
the tile and separates the other two, which lie in the two caps, so it
contains one of the two bonds of the tile and cuts the other. The tile
\\(i, j)\\ with \\i + j\\ even contains the bond of \\\mathcal{L}\_0\\
from \\(i, j)\\ to \\(i + 1, j + 1)\\, which the band contains when
\\o\_{ij} = 1\\; the tile with \\i + j\\ odd contains the bond of
\\\mathcal{L}\_0\\ from \\(i + 1, j)\\ to \\(i, j + 1)\\, which the band
contains when \\o\_{ij} = 0\\. By Proposition 1, a region of colour 0 is
a union of caps and bands of parity 0 joined through open bonds of
\\\mathcal{L}\_0\\, so it contains the corners of one open cluster of
\\\mathcal{L}\_0\\, and its boundary curves separate it from the regions
of colour 1. \\\square\\

Bond percolation on the square lattice with probabilities \\p_1\\ and
\\p_2\\ in its two directions is critical on the line \\p_1 + p_2 = 1\\,
which contains the isotropic critical point \\p_1 = p_2 = 1/2\\
[\[3\]](#ref3), and its arm exponents are those of the isotropic model
[\[4\]](#ref4); by Proposition 2, a Smith tiling with independent
orientations is therefore critical for every \\0 \< p \< 1\\, and
isotropic at \\p = 1/2\\. At the isotropic point the hull of a large
cluster is a fractal curve of dimension 7/4 [\[2\]](#ref2), so the
number \\\ell\\ of arcs of a large closed loop grows with its radius of
gyration \\R_g\\, the root mean square distance of the midpoints of its
arcs from their centroid, as \\\ell \propto R_g^{7/4}\\. The dimension
7/4 is \\2 - 1/4\\, where 1/4 is the exponent of two alternating arms,
and the universality of the arm exponents suggests the same law at every
\\p\\. The code below pools the closed loops of four tilings of \\1500
\times 1500\\ tiles at \\p = 1/2\\ and at \\p = 0.2\\ and fits the slope
of \\\log \ell\\ against \\\log R_g\\ over three windows of \\R_g\\;
[`summary()`](https://rdrr.io/r/base/summary.html) fits the same slope
on one tiling over its default window, from 4 to \\\min(n_1, n_2)/8\\.

``` r
pool <- function(p, N = 1500, seeds = 1:4) {
  do.call(rbind, lapply(seeds, function(s) {
    tt <- truchet_tiling(N, prob = p, seed = s)
    data.frame(tt$loops[tt$loops$closed, c("n_arcs", "rg")], seed = s)
  }))
}
loops_half <- pool(0.5)
loops_fifth <- pool(0.2)
fit_window <- function(L, lo, hi = 187.5) {
  sel <- L$rg >= lo & L$rg <= hi
  f <- lm(log(n_arcs) ~ log(rg), data = L[sel, ])
  ci <- confint(f)[2, ]
  data.frame(loops = sum(sel), slope = unname(coef(f)[2]), lower = unname(ci[1]), upper = unname(ci[2]))
}
hull_tab <- do.call(rbind, lapply(c(0.5, 0.2), function(p) {
  L <- if (p == 0.5) loops_half else loops_fifth
  do.call(rbind, lapply(c(4, 8, 16), function(lo) cbind(p = p, window = sprintf("%g to 187.5", lo), fit_window(L, lo))))
}))
seed_slopes <- vapply(1:4, function(s) fit_window(loops_half[loops_half$seed == s, ], 4)$slope, 0)
s1 <- summary(truchet_tiling(1500, seed = 1))
s1
#> ℹ Truchet tiling: 1500 x 1500 smith tiles
#>   Tiles by orientation 1124398, 1125602
#>   Closed loops 220,002, open paths 3,000, longest curve 211,403 arcs
#>   Hull exponent 1.757 from 2,955 closed loops (critical percolation: 7/4)
```

``` r
knitr::kable(data.frame(`Probability p` = hull_tab$p, `Window of the radius of gyration` = hull_tab$window,
                        Loops = big(hull_tab$loops), Slope = fmt(hull_tab$slope, 3),
                        `95 % interval` = sprintf("%s to %s", fmt(hull_tab$lower, 3), fmt(hull_tab$upper, 3)),
                        check.names = FALSE),
             align = "llrrr",
             caption = "Slope of the logarithm of the loop length against the logarithm of the radius of gyration")
```

| Probability p | Window of the radius of gyration |  Loops | Slope |  95 % interval |
|:--------------|:---------------------------------|-------:|------:|---------------:|
| 0.5           | 4 to 187.5                       | 11,869 | 1.757 | 1.749 to 1.765 |
| 0.5           | 8 to 187.5                       |  2,874 | 1.749 | 1.732 to 1.767 |
| 0.5           | 16 to 187.5                      |    710 | 1.748 | 1.707 to 1.789 |
| 0.2           | 4 to 187.5                       | 22,137 | 1.768 | 1.758 to 1.778 |
| 0.2           | 8 to 187.5                       |  5,223 | 1.754 | 1.732 to 1.775 |
| 0.2           | 16 to 187.5                      |  1,203 | 1.779 | 1.732 to 1.826 |

Slope of the logarithm of the loop length against the logarithm of the
radius of gyration

At \\p = 1/2\\ the pooled slope is 1.757 over the widest window and
1.749 from \\R_g = 8\\, and the four tilings fitted one by one give
slopes from 1.747 to 1.773, the first of them equal to the exponent
1.757 that [`summary()`](https://rdrr.io/r/base/summary.html) reports;
the intervals of the table are those of least squares, which ignore the
dependence among the loops of one tiling, so the spread among tilings
measures the uncertainty more faithfully. At \\p = 0.2\\, where the
loops are stretched along one diagonal, the slopes lie between 1.754 and
1.779, a little above 7/4, which may reflect corrections to scaling from
the anisotropy at these sizes; neither value of \\p\\ gives a slope that
departs from 7/4 by more than 0.029.

``` r
fitted <- loops_half[loops_half$rg >= 4 & loops_half$rg <= 187.5, ]
b0 <- mean(log(fitted$n_arcs) - 7 / 4 * log(fitted$rg))
h1 <- ggplot(loops_half[loops_half$rg >= 1, ], aes(rg, n_arcs)) +
  geom_bin2d(bins = 70) +
  geom_abline(slope = 7 / 4, intercept = b0 / log(10), colour = "#8B3A3A", linewidth = 0.7) +
  scale_x_log10() + scale_y_log10(labels = scales::label_comma()) +
  scale_fill_gradientn(colours = c("#EDE8DC", "#4A7BA7", "#0F3057"), trans = "log10", name = "Loops") +
  labs(x = "Radius of gyration", y = "Arcs per loop", title = "Loop length against radius of gyration") +
  theme_minimal(base_size = 10) +
  theme(plot.background = element_rect(fill = paper, colour = NA), legend.position = "bottom")
t150 <- truchet_tiling(150, seed = 2)
arcs150 <- t150$arcs
# Quarter circles from the centres of the arcs, at the start angle of their quadrant.
start150 <- ifelse(arcs150$cy == arcs150$j, ifelse(arcs150$cx == arcs150$i, 0, pi / 2),
                   ifelse(arcs150$cx == arcs150$i + 1, pi, 3 * pi / 2))
w <- seq(0, pi / 2, length.out = 7)
arc_df <- data.frame(arc = rep(seq_len(nrow(arcs150)), each = 7), loop = rep(arcs150$loop, each = 7),
                     x = rep(arcs150$cx, each = 7) + 0.5 * cos(rep(start150, each = 7) + w),
                     y = rep(arcs150$cy, each = 7) + 0.5 * sin(rep(start150, each = 7) + w))
top <- order(t150$loops$n_arcs, decreasing = TRUE)[1:8]
top_cols <- c("#8B3A3A", "#1E4D8C", "#C9A227", "#2D5A3D", "#6B3A5C", "#B85C38", "#1A7F8E", "#4A3C31")
arc_df$col <- ifelse(arc_df$loop %in% top, top_cols[match(arc_df$loop, top)], "#D8CFBD")
arc_df$lw <- ifelse(arc_df$loop %in% top, 0.55, 0.25)
h2 <- ggplot(arc_df[order(arc_df$loop %in% top), ], aes(x, y, group = arc, colour = I(col), linewidth = I(lw))) +
  geom_path(lineend = "round") +
  coord_equal(xlim = c(0, 150), ylim = c(0, 150), expand = FALSE) +
  labs(title = "Eight longest curves of 150 x 150 random tiles") +
  theme_void() + theme(plot.background = element_rect(fill = paper, colour = NA))
last <- (h1 | h2) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "Closed loops of four tilings truchet_tiling(1500, seed = 1:4) at p = 1/2, with the line of slope 7/4 through ",
  "their mean over the window from 4 to 187.5 (left); the eight longest curves of truchet_tiling(150, seed = 2) in ",
  "colour over the others in grey (right).")), theme = caption_theme)
```

![Percolation hulls of random Smith
tilings](figure/ornaments/hull-figure-1.png)

Percolation hulls of random Smith tilings

  

## 3 Celtic knots as medial graphs

Let \\S\\ be the grid graph with vertices \\(2i, 2j)\\, \\0 \le i \le
P\\, \\0 \le j \le Q\\, and edges between vertices at distance 2, so
that \\S\\ has \\P \times Q\\ square faces of side 2, which the package
calls the cells, and its edges have their midpoints at the integer
points \\(x, y)\\ of the rectangle with \\x + y\\ odd. The medial graph
\\M(S)\\ has one vertex at the midpoint of every edge of \\S\\ and, for
every corner of every face of \\S\\, the outer face included, one edge
that joins the midpoints of the two edges of the face that meet at that
corner; it is 4-regular, and drawn with straight crossings at its
vertices it is the plain plait of Celtic knotwork, with \\P(Q + 1) +
Q(P + 1)\\ crossings. A break at a crossing replaces it by one of its
two smoothings, so that the two strands that meet there turn off a short
wall, horizontal or vertical, through the crossing.
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
builds the knot from \\P\\, \\Q\\ and a set of breaks, given in a data
frame or drawn at random with probability `p_break` and, when
`symmetric = TRUE`, repeated in the two mirror lines of the rectangle;
[`plot()`](https://rdrr.io/r/graphics/plot.default.html) draws the
bands, the passes over and under and the gaps with
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
described in the article on interlace.

Proposition 3 (breaks as minors). Let \\\Delta\\ be the set of edges of
\\S\\ crossed by a wall and \\\Gamma\\ the set of edges along which a
wall lies. Then the knot with these breaks is the medial graph of the
minor \\H = (S \setminus \Delta)/\Gamma\\, and its passes over and under
can be chosen to alternate along every strand.

*Proof.* The faces of \\M(S)\\ are of two kinds, one around each vertex
of \\S\\ and one inside each face of \\S\\, and around the crossing at
the midpoint of an edge \\uv\\ the four faces are those around \\u\\ and
\\v\\, opposite each other, and those of \\S\\ on the two sides of
\\uv\\. A wall along \\uv\\ lets no strand cross the edge and joins the
faces around \\u\\ and \\v\\ into one, which is the medial picture of
the contraction of \\uv\\; a wall across \\uv\\ separates \\u\\ from
\\v\\ and joins the two faces on the sides of the edge, which is the
medial picture of its deletion. The faces of the medial graph of \\H\\
are again of two kinds, around a vertex and inside a face of \\H\\, and
two faces that share an edge are of different kinds, so colouring the
two kinds black and white is a checkerboard colouring of the knot, from
which the rule of Proposition 2 of the article on interlace chooses
passes that alternate along every strand. \\\square\\

Proposition 4 (plain plait). The plain plait on \\P \times Q\\ cells has
\\\gcd(P + 1, Q + 1)\\ strands.

*Proof.* Write \\a = P + 1\\ and \\b = Q + 1\\. The squares of side 2
centred at the vertices of \\S\\ tile a rectangle \\\Omega\\ of \\a
\times b\\ squares, the crossings of the plait are the midpoints of the
sides that two squares share, and each strand runs at 45 degrees from
side to side and is reflected at the boundary of \\\Omega\\ at the
midpoints of the outer sides of its squares, so it is the path of a
billiard ball in \\\Omega\\. Reflected copies of \\\Omega\\ tile the
torus of sides \\4a\\ and \\4b\\, on which every strand unfolds to a
closed line of slope 1, traversed once, that closes when its horizontal
and its vertical runs, which are equal, are multiples of \\4a\\ and of
\\4b\\, after a run of \\4\\\mathrm{lcm}(a, b)\\ and a length of
\\4\sqrt 2\\ \mathrm{lcm}(a, b)\\. Each square of \\\Omega\\ contains
four segments of the plait of length \\\sqrt 2\\, \\4\sqrt 2\\ ab\\ in
all, so the number of strands is \\ab/\mathrm{lcm}(a, b) = \gcd(a, b)\\.
\\\square\\

Hemmer [\[8\]](#ref8) proves the same count, his Theorem 3.3, by linear
algebra over the field with two elements, the route of the next section.

  

## 4 Strands and the bicycle space

Over the field \\\mathbb{F}\_2\\ with two elements, a set of edges of a
graph \\G\\ with vertex set \\V\\ and edge set \\E\\ is a vector of
\\\mathbb{F}\_2^{E}\\. The cycle space \\\mathcal{C}\\ contains the edge
sets of even degree at every vertex, the cut space
\\\mathcal{C}^{\perp}\\ contains the sets of edges between a set of
vertices and its complement, and the bicycle space \\\mathcal{B} =
\mathcal{C} \cap \mathcal{C}^{\perp}\\ contains the edge sets that are
both. With the incidence matrix \\N \in \mathbb{F}\_2^{V \times E}\\ of
\\G\\, \\\mathcal{C} = \ker N\\ and \\\mathcal{C}^{\perp} =
\operatorname{im} N^{\mathsf{T}}\\, so that \\\dim \mathcal{B} = \dim
\operatorname{im} N^{\mathsf{T}} - \dim N\bigl(\operatorname{im}
N^{\mathsf{T}}\bigr) = \operatorname{rank} N - \operatorname{rank} N
N^{\mathsf{T}},\\ where a loop of \\G\\ gives a zero column of \\N\\.

Theorem 1 (straight-ahead circuits). Let \\G\\ be a connected plane
graph whose medial graph has \\\sigma\\ straight-ahead circuits. Then
\\\sigma = 1 + \dim \mathcal{B}\\ [\[6\]](#ref6), [\[7\]](#ref7).

The strands of a Celtic knot are the straight-ahead circuits of the
medial graph of \\H\\, and
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
counts them twice: by tracing them through the crossings, and by Theorem
1 summed over the components of \\H\\, where an isolated vertex, whose
four edges have all been deleted, counts as a component surrounded by
one circle. A set of contracted edges that contains a cycle would reduce
the last of its edges to a loop before its turn to be contracted, so the
formula is applied to \\H\\ when the edges of \\\Gamma\\ form a forest,
to the dual graph, on which deletion and contraction exchange their
roles, when the duals of the edges of \\\Delta\\ form a forest, and to
neither otherwise. The code below checks Proposition 4 on the plain
plaits up to \\8 \times 6\\ cells, compares the two counts on 300 random
knots, and draws 40 of them with
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
which tests every crossing for a band above over a gap below and every
strand for alternation.

``` r
gcd <- function(a, b) if (b == 0) a else gcd(b, a %% b)
plain <- expand.grid(P = 1:8, Q = 1:6)
plain$strands <- mapply(function(P, Q) celtic_knot(P, Q)$meta$n_strands, plain$P, plain$Q)
plain$gcd <- mapply(gcd, plain$P + 1, plain$Q + 1)
set.seed(21)
random_knots <- lapply(1:300, function(s) {
  celtic_knot(sample(2:8, 1), sample(2:6, 1), p_break = runif(1, 0, 0.6), symmetric = runif(1) < 0.5, seed = s)
})
counts <- t(vapply(random_knots, function(k) c(traced = k$meta$n_strands, formula = k$meta$n_strands_formula),
                   c(traced = 0, formula = 0)))
routes <- vapply(random_knots, function(k) if (is.na(k$meta$formula_route)) "none" else k$meta$formula_route, "")
woven <- vapply(random_knots[1:40], function(k) {
  il <- interlace(k, width = 0.5, gap = 0.125)
  c(clear = all(il$crossings$clear), alternating = summary(il)$alternating,
    strands = length(unique(il$bands$strand)) == k$meta$n_strands)
}, logical(3))
```

``` r
knitr::kable(matrix(plain$strands, nrow = 8, dimnames = list(paste0("P = ", 1:8), paste0("Q = ", 1:6))),
             caption = "Strands of the plain plait on P x Q cells")
```

|       | Q = 1 | Q = 2 | Q = 3 | Q = 4 | Q = 5 | Q = 6 |
|:------|------:|------:|------:|------:|------:|------:|
| P = 1 |     2 |     1 |     2 |     1 |     2 |     1 |
| P = 2 |     1 |     3 |     1 |     1 |     3 |     1 |
| P = 3 |     2 |     1 |     4 |     1 |     2 |     1 |
| P = 4 |     1 |     1 |     1 |     5 |     1 |     1 |
| P = 5 |     2 |     3 |     2 |     1 |     6 |     1 |
| P = 6 |     1 |     1 |     1 |     1 |     1 |     7 |
| P = 7 |     2 |     1 |     4 |     1 |     2 |     1 |
| P = 8 |     1 |     3 |     1 |     1 |     3 |     1 |

Strands of the plain plait on P x Q cells

The traced count equals \\\gcd(P + 1, Q + 1)\\ at 48 of the 48 plain
plaits. Among the 300 random knots, the formula was applied to 290
through \\H\\ and to 3 through the dual graph, and it agrees with the
traced count at 293 of the 293 knots on which it was applied; the
remaining 7 have cycles of contracted edges and of dual deleted edges at
once. The knots have from 1 to 12 strands, and of the 40 drawn with
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
40 have every crossing clear, 40 alternate along every strand, and 40
have as many strands of bands as the knot.

``` r
k1 <- celtic_knot(6, 4)
k2 <- celtic_knot(7, 5, p_break = 0.22, seed = 8)
k3 <- celtic_knot(8, 5, p_break = 0.3, symmetric = FALSE, seed = 4)
strand_word <- function(k) paste(k$meta$n_strands, if (k$meta$n_strands == 1) "strand" else "strands")
g1 <- quiet_plot(k1, palette = "nazari") + labs(title = paste0("Plain plait on 6 x 4 cells, ", strand_word(k1)))
g2 <- quiet_plot(k2, palette = "embajadores") + labs(title = paste0("Symmetric breaks on 7 x 5 cells, ", strand_word(k2)))
g3 <- quiet_plot(k3, palette = "zellige") + labs(title = paste0("Random breaks on 8 x 5 cells, ", strand_word(k3)))
cr <- k2$crossings
hor <- cr$edge == "h"
edges <- data.frame(x = ifelse(hor, cr$x - 1, cr$x), y = ifelse(hor, cr$y, cr$y - 1),
                    xend = ifelse(hor, cr$x + 1, cr$x), yend = ifelse(hor, cr$y, cr$y + 1),
                    role = ifelse(cr$state == "cross", "Kept", ifelse((cr$state == "h") == hor, "Contracted", "Deleted")))
verts <- expand.grid(x = seq(0, 14, 2), y = seq(0, 10, 2))
g4 <- quiet_plot(k2, fill = "#E6DCC8", border = "#B9AE98") +
  geom_segment(data = edges[edges$role == "Deleted", ], aes(x, y, xend = xend, yend = yend),
               colour = "#8B3A3A", linewidth = 0.6, linetype = "22") +
  geom_segment(data = edges[edges$role == "Kept", ], aes(x, y, xend = xend, yend = yend),
               colour = "#0F3057", linewidth = 0.6) +
  geom_segment(data = edges[edges$role == "Contracted", ], aes(x, y, xend = xend, yend = yend),
               colour = "#C9A227", linewidth = 2.2, lineend = "round") +
  geom_point(data = verts, aes(x, y), colour = "#0F3057", size = 1.6) +
  labs(title = "Grid of the symmetric knot: kept, contracted and deleted edges")
last <- ((g1 | g2) / (g3 | g4)) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "celtic_knot(6, 4), celtic_knot(7, 5, p_break = 0.22, seed = 8) and celtic_knot(8, 5, p_break = 0.3, symmetric = ",
  "FALSE, seed = 4), drawn with bands of width 0.5 and gaps of 0.125; lower right, the grid S of the second knot with ",
  "its kept edges (blue), the edges contracted by a wall along them (gold) and those deleted by a wall across them ",
  "(dashed red).")), theme = caption_theme)
```

![Celtic knots and the graph of a
knot](figure/ornaments/knots-figure-1.png)

Celtic knots and the graph of a knot

  

## 5 Vogel’s spiral and its parastichies

Vogel’s model [\[9\]](#ref9) places floret \\k = 1, \dots, K\\ of a
capitulum, with \\K\\ the argument `n` of
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md),
at the polar coordinates \\(r_k, \theta_k) = (c\sqrt k, k\alpha)\\,
where \\c \> 0\\ sets the scale and \\\alpha\\ is the divergence angle
between consecutive florets. The florets within radius \\r\\ are those
with \\k \le r^2/c^2\\, \\\lfloor r^2/c^2 \rfloor\\ of them while
\\r^2/c^2 \le K\\, a constant density of \\1/(\pi c^2)\\ florets per
unit area, and the default angle of
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md)
is the golden angle \\\alpha_g = 360(2 - \varphi) \approx 137.5078\\
degrees, with \\\varphi = (1 + \sqrt 5)/2\\. Floret \\k + s\\ lies close
to floret \\k\\ in angle when \\s\alpha/360\\ is close to an integer,
and close in radius when \\s\\ is small compared with \\k\\, since
\\r\_{k + s} - r_k \approx cs/(2\sqrt k)\\; the nearest neighbours of
floret \\k\\ are therefore at offsets \\s\\ that balance an angular
distance \\2\pi c \sqrt k\\ \\s\alpha/360\\\\, where \\\\x\\\\ is the
distance from \\x\\ to the nearest integer, against a radial distance
\\cs/(2\sqrt k)\\, and the offsets that give the best returns in angle
move to larger \\s\\ as \\k\\ grows. The code below lists the offsets
\\s \le 20{,}000\\ at which \\\\s\alpha_g/360\\\\ reaches a new minimum,
checks the count of florets within four radii, and reads with
[`summary()`](https://rdrr.io/r/base/summary.html) the two most frequent
offsets between a floret and its four nearest neighbours in eight bins
of \\k\\, which are the numbers of the two families of spirals, the
parastichies, visible in that ring.

``` r
ph <- phyllotaxis(5000)
radii <- c(5, 12.5, 30, 60)
within <- vapply(radii, function(r) sum(ph$points$r <= r), 0L)
golden <- 360 * (2 - (1 + sqrt(5)) / 2)
j <- 1:20000
frac <- j * golden / 360
dist_int <- abs(frac - round(frac))
records <- j[dist_int < cummin(c(Inf, head(dist_int, -1)))]
fib <- c(1, 2)
while (sum(tail(fib, 2)) <= 20000) fib <- c(fib, sum(tail(fib, 2)))
sp <- summary(ph)
sp
#> ℹ Phyllotaxis: 5,000 florets, divergence angle 137.5078 degrees
#>   Florets 101 to 163: parastichies 21 and 34 (100 % of the neighbours)
#>   Florets 164 to 266: parastichies 34 and 55 (79 % of the neighbours)
#>   Florets 267 to 434: parastichies 34 and 55 (100 % of the neighbours)
#>   Florets 435 to 707: parastichies 55 and 89 (81 % of the neighbours)
#>   Florets 708 to 1153: parastichies 55 and 89 (100 % of the neighbours)
#>   Florets 1154 to 1880: parastichies 89 and 144 (82 % of the neighbours)
#>   Florets 1881 to 3066: parastichies 89 and 144 (100 % of the neighbours)
#>   Florets 3067 to 5000: parastichies 144 and 233 (79 % of the neighbours)
#> ✔ Every pair is a pair of consecutive Fibonacci numbers
```

The offsets of the record returns are 1, 2, 3, 5, 8, 13, 21, 34, …,
17,711, which are the Fibonacci numbers up to 20,000 in order. The
counts of florets within the radii 5, 12.5, 30, 60 are 25, 156, 900,
3,600, equal to \\\lfloor r^2 \rfloor\\, and in every bin of the table
the two parastichy numbers are consecutive Fibonacci numbers, rising
from 21 and 34 near the centre to 144 and 233 at the rim.

``` r
pa <- sp$parastichies
knitr::kable(data.frame(Florets = sprintf("%d to %d", pa$k_from, pa$k_to), `Mean radius` = fmt(pa$r_mid, 1),
                        `Lower number` = pa$low, `Higher number` = pa$high,
                        `Share of neighbours` = sprintf("%.0f %%", 100 * pa$share), check.names = FALSE),
             align = "lrrrr", caption = "Parastichy numbers of phyllotaxis(5000) by ring of florets")
```

| Florets      | Mean radius | Lower number | Higher number | Share of neighbours |
|:-------------|------------:|-------------:|--------------:|--------------------:|
| 101 to 163   |        11.5 |           21 |            34 |               100 % |
| 164 to 266   |        14.7 |           34 |            55 |                79 % |
| 267 to 434   |        18.7 |           34 |            55 |               100 % |
| 435 to 707   |        23.9 |           55 |            89 |                81 % |
| 708 to 1153  |        30.5 |           55 |            89 |               100 % |
| 1154 to 1880 |        38.9 |           89 |           144 |                82 % |
| 1881 to 3066 |        49.7 |           89 |           144 |               100 % |
| 3067 to 5000 |        63.5 |          144 |           233 |                79 % |

Parastichy numbers of phyllotaxis(5000) by ring of florets

``` r
pg <- phyllotaxis(1500)
q1 <- quiet_plot(pg, palette = "nazari") + labs(title = "Florets coloured by residue of the index")
q2 <- quiet_plot(pg, type = "parastichies", palette = "embajadores") + labs(title = "Parastichies of the two families")
last <- (q1 | q2) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "phyllotaxis(1500) at the golden angle: florets coloured by their index modulo the higher parastichy number of the ",
  "rim (left), and the segments joining each floret to its neighbours at the two parastichy offsets (right).")),
  theme = caption_theme)
```

![Florets and parastichies at the golden
angle](figure/ornaments/phyllo-figure-1.png)

Florets and parastichies at the golden angle

A divergence angle near a rational fraction of the full turn lines the
florets up along as many spokes as its denominator, and the packing
deteriorates. The efficiency \\\eta(\alpha) = \min\_{k \ge k_0}
\frac{\delta_k}{d\_{\mathrm{hex}}}, \qquad d\_{\mathrm{hex}} =
c\sqrt{\frac{2\pi}{\sqrt 3}},\\ where \\\delta_k\\ is the distance from
floret \\k\\ to its nearest neighbour and \\d\_{\mathrm{hex}}\\ is the
nearest-neighbour distance of the hexagonal lattice with the density
\\1/(\pi c^2)\\, compares the closest pair of florets with the spacing
of the densest arrangement; the code below computes it with the internal
nearest-neighbour kernel of the package for \\K = 3000\\ and \\k_0 =
300\\, over the angles from 135 to 140 degrees in steps of 0.01 and at
\\\alpha_g\\.

``` r
d_hex <- sqrt(2 * pi / sqrt(3))
efficiency <- function(alpha, n = 3000, k0 = 300) {
  p <- phyllotaxis(n, angle = alpha)$points
  nn <- alhamRa:::knn_cpp(p$x, p$y, 1L)[, 1]
  d <- sqrt((p$x - p$x[nn])^2 + (p$y - p$y[nn])^2)
  min(d[p$k >= k0]) / d_hex
}
angles <- sort(c(seq(135, 140, by = 0.01), golden))
eta <- vapply(angles, efficiency, 0)
best <- order(-eta)
```

Over the 502 angles, the largest value of \\\eta\\, 0.880, falls at
137.5078 degrees, the golden angle, and the next best angle of the grid,
136.87 degrees, gives 0.860; the angles \\360 \cdot 3/8 = 135\\ and
\\360 \cdot 8/21 \approx 137.14\\ degrees, ratios of Fibonacci numbers,
give 0.038 and 0.101, and an angle 0.1 degrees away from \\\alpha_g\\ on
either side already loses 24 % of the efficiency or more.

``` r
e1 <- ggplot(data.frame(angle = angles, eta = eta), aes(angle, eta)) +
  geom_line(colour = "#0F3057", linewidth = 0.45) +
  geom_vline(xintercept = golden, colour = "#C9A227", linewidth = 0.7, linetype = "22") +
  labs(x = "Divergence angle (degrees)", y = "Packing efficiency", title = "Efficiency of Vogel's spiral") +
  theme_minimal(base_size = 10) + theme(plot.background = element_rect(fill = paper, colour = NA))
spiral <- function(a, title) quiet_plot(phyllotaxis(1500, angle = a), palette = "nazari") + labs(title = title)
e2 <- spiral(137.3, "137.3 degrees")
e3 <- spiral(golden, "Golden angle, 137.5078 degrees")
e4 <- spiral(137.6, "137.6 degrees")
last <- (e1 / (e2 | e3 | e4) + plot_layout(heights = c(1, 1.25))) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "Minimum over florets 300 to 3000 of the nearest-neighbour distance divided by the hexagonal spacing, at steps of ",
  "0.01 degrees, with the golden angle dashed (top); phyllotaxis(1500) at three divergence angles (bottom).")),
  theme = caption_theme)
```

![Packing efficiency against the divergence
angle](figure/ornaments/packing-figure-1.png)

Packing efficiency against the divergence angle

The animation turns the divergence angle from 137 to 138 degrees through
the golden angle, with the florets coloured by their index modulo 34.

Vogel’s spiral with the divergence angle from 137 to 138 degrees

  

## 6 Roses and trochoids

The rose of index \\\kappa = n/d\\, with \\n\\ and \\d\\ positive
coprime integers, the arguments of
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md),
which reduces \\n/d\\ to lowest terms, is the curve of polar radius
\\\cos(\kappa\theta)\\, that is \\z(\theta) = \cos(\kappa\theta)\\
e^{i\theta}\\ in the complex plane. A trochoid is traced by a point at
distance \\h \> 0\\ from the centre of a circle of radius \\\rho\\ that
rolls without slipping on a fixed circle of radius \\R\\, inside it for
the hypotrochoid, \\\rho \< R\\, and outside it for the epitrochoid:
\\z\_{\mathrm{hypo}}(t) = (R - \rho)\\ e^{it} + h\\ e^{-i(R -
\rho)t/\rho}, \qquad z\_{\mathrm{epi}}(t) = (R + \rho)\\ e^{it} - h\\
e^{i(R + \rho)t/\rho},\\ where `trochoid(R, r, d)` takes the integer
radii \\R\\ and \\\rho\\ as `R` and `r` and the distance \\h\\ as `d`;
we write \\g = \gcd(R, \rho)\\ and \\m = R/g\\. The signed area of a
closed curve, \\A = \frac12 \oint (x\\ dy - y\\ dx)\\, counts each
region with the winding number of the curve around it, and the shoelace
formula of the sampled polygon converges to it at the rate of the square
of the sampling step.

Proposition 5 (roses). The rose of index \\n/d\\ has least period \\T =
d\pi\\ when \\nd\\ is odd and \\T = 2d\pi\\ otherwise, \\m = n\\ petals
when \\nd\\ is odd and \\m = 2n\\ otherwise, the symmetry group \\D_m\\,
and the signed area \\T/4\\.

*Proof.* Since \\z(\theta) = \frac12\bigl(e^{i(1 + \kappa)\theta} +
e^{i(1 - \kappa)\theta}\bigr)\\, a period \\\tau\\ makes \\(1 +
\kappa)\tau\\ a multiple of \\2\pi\\, and \\(1 - \kappa)\tau\\ as well
when \\\kappa \ne 1\\; their sum shows that \\\tau = \nu\pi\\ for an
integer \\\nu\\, and then \\\nu(n + d)/(2d)\\ must be an integer. As
\\\gcd(n + d, d) = \gcd(n, d) = 1\\, \\\gcd(n + d, 2d)\\ is 2 when \\n +
d\\ is even, that is when \\nd\\ is odd, and 1 otherwise, which gives
the least \\\nu\\, \\d\\ or \\2d\\; for \\\kappa = 1\\ the curve is a
circle traced once in \\T = \pi\\. The identity \\z(\theta + \pi/\kappa)
= -e^{i\pi/\kappa} z(\theta)\\ is a rotation by \\\pi(n + d)/n\\, and
these rotations form a cyclic group of order \\2n/\gcd(2n, n + d)\\,
which is \\n\\ when \\nd\\ is odd and \\2n\\ otherwise; the reflection
\\z(-\theta) = \overline{z(\theta)}\\ completes the group \\D_m\\.
Finally \\x\\ dy - y\\ dx = \cos^2(\kappa\theta)\\ d\theta\\, so \\A =
\frac12 \int_0^T \cos^2(\kappa\theta)\\ d\theta = T/4 + \sin(2\kappa
T)/(8\kappa) = T/4\\, because \\2\kappa T\\ is a multiple of \\2\pi\\.
\\\square\\

Proposition 6 (trochoids). A trochoid with integer radii has least
period \\T = 2\pi\rho/g\\, the symmetry group \\D_m\\, and the signed
areas \\A\_{\mathrm{hypo}} = \frac{\pi\rho}{g}\Bigl((R - \rho)^2 -
\frac{(R - \rho)\\ h^2}{\rho}\Bigr), \qquad A\_{\mathrm{epi}} =
\frac{\pi\rho}{g}\Bigl((R + \rho)^2 + \frac{(R + \rho)\\
h^2}{\rho}\Bigr).\\

*Proof.* Write \\z(t) = a_1 e^{it} + a_2 e^{i\omega t}\\, with \\a_1 =
R - \rho\\, \\a_2 = h\\ and \\\omega = -(R - \rho)/\rho\\ for the
hypotrochoid, and \\a_1 = R + \rho\\, \\a_2 = -h\\ and \\\omega = (R +
\rho)/\rho\\ for the epitrochoid. Since \\\omega \ne 1\\ and \\a_1, a_2
\ne 0\\, the two exponentials are linearly independent, so a period
\\\tau\\ makes both \\\tau\\ and \\\omega\tau\\ multiples of \\2\pi\\;
with \\\tau = 2\pi\nu\\, \\\omega\nu\\ is an integer exactly when
\\\rho/g\\ divides \\\nu\\, because \\(R \mp \rho)/g\\ and \\\rho/g\\
are coprime, so \\T = 2\pi\rho/g\\. The shift \\\tau = 2\pi\rho/R\\
gives \\e^{i\tau} = e^{i\omega\tau} = e^{2\pi i\rho/R}\\, so \\z(t +
\tau) = e^{2\pi i\rho/R} z(t)\\, a rotation of order \\R/g = m\\, and
\\z(-t) = \overline{z(t)}\\ is the reflection. Finally
\\\mathrm{Im}\bigl(\overline{z}\\ z'\bigr) = a_1^2 + \omega a_2^2 + a_1
a_2 (1 + \omega)\cos\bigl((\omega - 1)t\bigr)\\, whose last term
integrates to zero over \\T\\, so \\A = \frac{T}{2}(a_1^2 + \omega
a_2^2)\\, which gives the two formulas. \\\square\\

The classical cases follow: the cardioid (\\R = \rho = h = 1\\,
epitrochoid) has area \\6\pi\\, the nephroid (\\R = 2\\, \\\rho = h =
1\\) \\12\pi\\, the astroid (\\R = 4\\, \\\rho = h = 1\\, hypotrochoid)
\\6\pi = 3\pi R^2/8\\, the deltoid (\\R = 3\\, \\\rho = h = 1\\)
\\2\pi\\, and the hypotrochoid with \\R = 2\rho\\ is an ellipse of
semi-axes \\\rho + h\\ and \\\|\rho - h\|\\, of area \\\pi(\rho^2 -
h^2)\\, which is \\3\pi\\ for \\R = 4\\, \\\rho = 2\\, \\h = 1\\.
[`summary()`](https://rdrr.io/r/base/summary.html) measures on the
sampled curve the closure \\\|z(T) - z(0)\|\\, the smallest displacement
\\\max_t \|z(t + T/q) - z(t)\|\\ over the primes \\q\\ that divide \\T\\
divided by \\\pi\\ for a rose or by \\2\pi\\ for a trochoid, which is
positive when no shorter period exists, since every period is a multiple
of these, the shoelace area, and the largest distance from a point of
the curve rotated by \\2\pi/m\\, reflected in the \\x\\ axis, or rotated
by the finer angles \\\pi/m\\ and \\2\pi/(3m)\\ to the curve, in units
of the sampling step.

``` r
rose_cases <- list(c(1, 1), c(2, 1), c(3, 1), c(1, 2), c(2, 3), c(5, 3), c(7, 2), c(6, 4))
rose_rows <- do.call(rbind, lapply(rose_cases, function(nd) {
  r <- rose_curve(nd[1], nd[2], points = 12000)
  s <- summary(r)
  data.frame(curve = sprintf("%d/%d", nd[1], nd[2]), period = r$meta$period / pi, m = r$meta$symmetry,
             petals = r$meta$petals, closure = s$closure, early = s$early, area = s$area, shoelace = s$area_numeric,
             rotation = s$rotation, mirror = s$mirror, finer = s$finer)
}))
troch_cases <- list(list("Cardioid", 1, 1, 1, "epitrochoid", 6), list("Nephroid", 2, 1, 1, "epitrochoid", 12),
                    list("Astroid", 4, 1, 1, "hypotrochoid", 6), list("Deltoid", 3, 1, 1, "hypotrochoid", 2),
                    list("Ellipse", 4, 2, 1, "hypotrochoid", 3), list("Hypotrochoid", 5, 3, 5, "hypotrochoid", NA),
                    list("Hypotrochoid", 8, 3, 2, "hypotrochoid", NA), list("Hypotrochoid", 10, 4, 7, "hypotrochoid", NA),
                    list("Epitrochoid", 7, 2, 1.5, "epitrochoid", NA), list("Epitrochoid", 6, 4, 3, "epitrochoid", NA))
troch_rows <- do.call(rbind, lapply(troch_cases, function(cs) {
  tr <- trochoid(cs[[2]], cs[[3]], cs[[4]], type = cs[[5]], points = 12000)
  s <- summary(tr)
  data.frame(curve = cs[[1]], radii = sprintf("%g, %g, %g", cs[[2]], cs[[3]], cs[[4]]), period = tr$meta$period / pi,
             m = tr$meta$symmetry, closure = s$closure, early = s$early, area = s$area, shoelace = s$area_numeric,
             classical = cs[[6]] * pi, rotation = s$rotation, mirror = s$mirror, finer = s$finer)
}))
```

``` r
knitr::kable(data.frame(`Index n/d` = rose_rows$curve, `Period / pi` = rose_rows$period, `Petals m` = rose_rows$petals,
                        Closure = vapply(rose_rows$closure, sci, ""), `Shorter periods` = vapply(rose_rows$early, function(v) if (is.na(v)) "none" else fmt(v, 3), ""),
                        `Area T/4` = fmt(rose_rows$area, 6), Shoelace = fmt(rose_rows$shoelace, 6),
                        `Rotation and mirror (steps)` = sprintf("%s, %s", fmt(rose_rows$rotation, 3), fmt(rose_rows$mirror, 3)),
                        `Finer rotations (steps)` = fmt(rose_rows$finer, 1), check.names = FALSE),
             align = "lrrrrrrrr", caption = "Periods, petals, areas and symmetries of eight roses")
```

| Index n/d | Period / pi | Petals m |                 Closure | Shorter periods | Area T/4 | Shoelace | Rotation and mirror (steps) | Finer rotations (steps) |
|:----------|------------:|---------:|------------------------:|----------------:|---------:|---------:|----------------------------:|------------------------:|
| 1/1       |           1 |        1 | \\1.2 \times 10^{-16}\\ |            none | 0.785398 | 0.785398 |                0.000, 0.000 |                  3308.0 |
| 2/1       |           2 |        4 | \\2.4 \times 10^{-16}\\ |           2.000 | 1.570796 | 1.570795 |                0.000, 0.000 |                   326.6 |
| 3/1       |           1 |        3 | \\1.2 \times 10^{-16}\\ |            none | 0.785398 | 0.785398 |                0.000, 0.000 |                   636.6 |
| 1/2       |           4 |        2 | \\4.9 \times 10^{-16}\\ |           2.000 | 3.141593 | 3.141592 |                0.000, 0.000 |                   322.0 |
| 2/3       |           6 |        4 | \\7.3 \times 10^{-16}\\ |           1.732 | 4.712389 | 4.712384 |                0.000, 0.000 |                   132.4 |
| 5/3       |           3 |        5 | \\3.7 \times 10^{-16}\\ |           1.732 | 2.356194 | 2.356192 |                0.000, 0.000 |                   197.7 |
| 7/2       |           4 |       14 | \\4.9 \times 10^{-16}\\ |           2.000 | 3.141593 | 3.141571 |                0.054, 0.000 |                    31.7 |
| 6/4       |           4 |        6 | \\4.9 \times 10^{-16}\\ |           2.000 | 3.141593 | 3.141588 |                0.000, 0.000 |                   132.1 |

Periods, petals, areas and symmetries of eight roses

``` r
knitr::kable(data.frame(Curve = troch_rows$curve, `Arguments R, r, d` = troch_rows$radii, `Period / pi` = troch_rows$period,
                        m = troch_rows$m, Closure = vapply(troch_rows$closure, sci, ""),
                        `Shorter periods` = vapply(troch_rows$early, function(v) if (is.na(v)) "none" else fmt(v, 3), ""),
                        Area = fmt(troch_rows$area, 6), Shoelace = fmt(troch_rows$shoelace, 6),
                        `Classical area` = ifelse(is.na(troch_rows$classical), "", fmt(troch_rows$classical, 6)),
                        `Rotation and mirror (steps)` = sprintf("%s, %s", fmt(troch_rows$rotation, 3), fmt(troch_rows$mirror, 3)),
                        `Finer rotations (steps)` = fmt(troch_rows$finer, 1), check.names = FALSE),
             align = "llrrrrrrrrr", caption = "Periods, areas and symmetries of ten trochoids")
```

| Curve        | Arguments R, r, d | Period / pi |   m |                 Closure | Shorter periods |        Area |    Shoelace | Classical area | Rotation and mirror (steps) | Finer rotations (steps) |
|:-------------|:------------------|------------:|----:|------------------------:|----------------:|------------:|------------:|---------------:|----------------------------:|------------------------:|
| Cardioid     | 1, 1, 1           |           2 |   1 |                   \\0\\ |            none |   18.849556 |   18.849554 |      18.849556 |                0.000, 0.000 |                   827.0 |
| Nephroid     | 2, 1, 1           |           2 |   2 |                   \\0\\ |            none |   37.699112 |   37.699107 |      37.699112 |                0.000, 0.000 |                   551.3 |
| Astroid      | 4, 1, 1           |           2 |   4 |                   \\0\\ |            none |   18.849556 |   18.849559 |      18.849556 |                0.000, 0.000 |                   551.3 |
| Deltoid      | 3, 1, 1           |           2 |   3 |                   \\0\\ |            none |    6.283185 |    6.283186 |       6.283185 |                0.000, 0.000 |                   827.0 |
| Ellipse      | 4, 2, 1           |           2 |   2 | \\2.4 \times 10^{-16}\\ |            none |    9.424778 |    9.424778 |       9.424778 |                0.000, 0.000 |                  1102.7 |
| Hypotrochoid | 5, 3, 5           |           6 |   5 | \\9.8 \times 10^{-16}\\ |           8.660 | -119.380521 | -119.380508 |                |                0.000, 0.000 |                   238.7 |
| Hypotrochoid | 8, 3, 2           |           6 |   8 | \\5.9 \times 10^{-15}\\ |           3.464 |  172.787596 |  172.787571 |                |                0.000, 0.000 |                   104.5 |
| Hypotrochoid | 10, 4, 7          |           4 |   5 | \\2.2 \times 10^{-15}\\ |          14.000 | -235.619449 | -235.619300 |                |                0.000, 0.000 |                   237.5 |
| Epitrochoid  | 7, 2, 1.5         |           4 |   7 | \\1.1 \times 10^{-15}\\ |           3.000 |  572.555261 |  572.554933 |                |                0.018, 0.000 |                    90.9 |
| Epitrochoid  | 6, 4, 3           |           4 |   3 | \\1.2 \times 10^{-15}\\ |           6.000 |  769.690200 |  769.689924 |                |                0.000, 0.000 |                   163.7 |

Periods, areas and symmetries of ten trochoids

In both tables the closure is at most \\5.9 \times 10^{-15}\\, every
candidate shorter period displaces the curve by at least 1.732, and the
shoelace areas of 12,000 samples agree with Propositions 5 and 6 to a
relative error of \\6.9 \times 10^{-6}\\; the closed form gives the five
classical areas with no difference in double precision. The rotated and
reflected curves stay within 0.054 sampling steps of the curve, while
the finer rotations move it by at least 31.7 steps, so the symmetry
group is exactly \\D_m\\ in every case.

``` r
rose_panels <- unlist(lapply(1:6, function(n) lapply(1:5, function(d) {
  quiet_plot(rose_curve(n, d, points = 3000), palette = "embajadores", linewidth = 0.45) + labs(title = paste0(n, "/", d))
})), recursive = FALSE)
last <- wrap_plots(rose_panels, ncol = 5) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "rose_curve(n, d) for n = 1 to 6 (rows) and d = 1 to 5 (columns), coloured along one period; an index n/d that is ",
  "not in lowest terms repeats the rose of the reduced index.")), theme = caption_theme)
```

![Roses r = cos(n theta / d)](figure/ornaments/rose-figure-1.png)

Roses r = cos(n theta / d)

``` r
troch_panels <- lapply(troch_cases, function(cs) {
  tr <- trochoid(cs[[2]], cs[[3]], cs[[4]], type = cs[[5]], points = 6000)
  M <- 1.04 * max(Mod(complex(real = tr$curve$x, imaginary = tr$curve$y)))
  quiet_plot(tr, palette = "nazari", linewidth = 0.55) +
    coord_equal(xlim = c(-M, M), ylim = c(-M, M), expand = FALSE) +
    labs(title = sprintf("%s\n%g, %g, %g", cs[[1]], cs[[2]], cs[[3]], cs[[4]]))
})
last <- wrap_plots(troch_panels, ncol = 5) & panel_theme
last + plot_annotation(caption = wrap90(paste0(
  "trochoid(R, r, d) with the radii R, r and the distance d in each title, coloured along one period: the cardioid ",
  "and the nephroid are epicycloids, the astroid and the deltoid hypocycloids, and R = 2r gives an ellipse.")),
  theme = caption_theme)
```

![Ten trochoids](figure/ornaments/trochoid-figure-1.png)

Ten trochoids

  

## 7 Limits of the implementation

[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)
builds rectangles of tiles only, and its curves are traced through the
arcs without their geometry, so the radius of gyration of a loop is that
of the midpoints of its arcs; the exponent of
[`summary()`](https://rdrr.io/r/base/summary.html) is a least-squares
slope over a window of the radius of gyration, sensitive to corrections
to scaling at small radii and to the cut of the large loops by the
boundary, which the fit avoids by leaving the open paths out.
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
places breaks at crossings of a rectangular grid only, and the formula
of Theorem 1 is not evaluated when the contracted edges and the duals of
the deleted edges both contain cycles, 7 of the 300 random knots above,
in which case only the traced count is returned. The parastichy numbers
of
[`summary.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/summary.phyllotaxis.md)
come from the four nearest neighbours of each floret over geometric bins
of the index, and they are not defined near the centre, where a floret
has fewer neighbours at the parastichy offsets than at others.
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)
and
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md)
take integer parameters for the indices and the radii, which makes every
curve closed; their summaries test periods and symmetries on the sampled
curve, so a tolerance of a fraction of the sampling step separates a
symmetry from its absence.

  

## References

**\[1\]** Smith, C. S. and Boucher, P. (1987). The tiling patterns of
Sebastien Truchet and the topology of structural hierarchy. *Leonardo*,
20(4), 373-385. [doi:10.2307/1578535](https://doi.org/10.2307/1578535)

**\[2\]** Saleur, H. and Duplantier, B. (1987). Exact determination of
the percolation hull exponent in two dimensions. *Physical Review
Letters*, 58(22), 2325-2328.
[doi:10.1103/PhysRevLett.58.2325](https://doi.org/10.1103/PhysRevLett.58.2325)

**\[3\]** Grimmett, G. R. and Manolescu, I. (2013). Inhomogeneous bond
percolation on square, triangular and hexagonal lattices. *The Annals of
Probability*, 41(4), 2990-3025.
[doi:10.1214/11-AOP729](https://doi.org/10.1214/11-AOP729)

**\[4\]** Grimmett, G. R. and Manolescu, I. (2013). Universality for
bond percolation in two dimensions. *The Annals of Probability*, 41(5),
3261-3283. [doi:10.1214/11-AOP740](https://doi.org/10.1214/11-AOP740)

**\[5\]** Cromwell, P. R. (1993). Celtic knotwork: mathematical art.
*The Mathematical Intelligencer*, 15(1), 36-47.
[doi:10.1007/BF03025256](https://doi.org/10.1007/BF03025256)

**\[6\]** Godsil, C. and Royle, G. (2001). Knots and Eulerian cycles. In
*Algebraic Graph Theory*, chapter 17. Springer, New York.
[doi:10.1007/978-1-4613-0163-9_17](https://doi.org/10.1007/978-1-4613-0163-9_17)

**\[7\]** Lamey, K. R., Silver, D. S. and Williams, S. G. (2016).
Vertex-colored graphs, bicycle spaces and Mahler measure. *Journal of
Knot Theory and Its Ramifications*, 25(6), 1650033.
[doi:10.1142/S0218216516500334](https://doi.org/10.1142/S0218216516500334)

**\[8\]** Hemmer, D. J. (2026). Billiard orbits in Young diagrams:
medial links, bicycle spaces, and domino tilings. arXiv:2609.16533.
[doi:10.48550/arXiv.2609.16533](https://doi.org/10.48550/arXiv.2609.16533)

**\[9\]** Vogel, H. (1979). A better way to construct the sunflower
head. *Mathematical Biosciences*, 44(3-4), 179-189.
[doi:10.1016/0025-5564(79)90080-4](https://doi.org/10.1016/0025-5564(79)90080-4)

**\[10\]** Lawrence, J. D. (1972). *A Catalog of Special Plane Curves*.
Dover, New York. ISBN 978-0-486-60288-2.
