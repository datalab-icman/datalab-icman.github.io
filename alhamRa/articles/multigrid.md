# De Bruijn multigrids

  

## 1 Grids and their dual

A grid, for a unit vector \\e = (\cos\theta, \sin\theta)\\ and a shift
\\\gamma \in \mathbb{R}\\, is the family of parallel lines \\\\x \in
\mathbb{R}^2 : \langle x, e \rangle + \gamma \in \mathbb{Z}\\\\, one
unit apart and perpendicular to \\e\\. De Bruijn’s multigrid superposes
\\n\\ grids with normals \\e_0, \dots, e\_{n-1}\\ and shifts \\\gamma_0,
\dots, \gamma\_{n-1}\\;
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
takes the angles \\\theta_j = 2\pi j / n\\ for odd \\n\\, which for \\n
= 5\\ gives the pentagrid, and \\\theta_j = \pi j / n\\ for even \\n\\,
so that the \\2n\\ vectors \\\pm e_j\\ are equally spaced in both cases
[\[1\]](#ref1), [\[2\]](#ref2). The multigrid is regular when no three
of its lines meet in a point, and its dual is then a tiling by rhombs:
every crossing of a line of grid \\r\\ with a line of grid \\s\\ becomes
a rhomb spanned by \\e_r\\ and \\e_s\\, whose acute angle is the angle
between the two normals, and rhombs of crossings that are neighbours on
a line share an edge.

``` r
Rg <- 4
mg <- multigrid_tiling(5, radius = Rg)
lines5 <- multigrid_lines(5, radius = Rg)
gam <- mg$meta$gamma
k0 <- round(gam[1])
rib <- which((mg$tiles$grid_r == 1 & mg$tiles$line_r == k0) | (mg$tiles$grid_s == 1 & mg$tiles$line_s == k0))
lines5$chosen <- lines5$grid == 1 & lines5$k == k0
p_lines <- ggplot(lines5) +
  geom_segment(aes(x, y, xend = xend, yend = yend, colour = factor(grid)), linewidth = 0.55) +
  geom_segment(data = lines5[lines5$chosen, ], aes(x, y, xend = xend, yend = yend), colour = ink, linewidth = 1.3) +
  scale_colour_manual(values = grid_cols[1:5], labels = paste("Grid", 0:4), name = NULL) +
  coord_equal() + theme_void() + ggtitle("Five grids") +
  theme(plot.title = element_text(size = 11, hjust = 0.5), legend.position = "bottom")
mg$tiles$shade <- ifelse(seq_len(nrow(mg$tiles)) %in% rib, "ribbon", mg$tiles$type)
p_dual <- quiet_plot(mg, fill = "shade", colours = c(thick = "#8FB8DE", thin = "#E9DFC8", ribbon = "#7A1F1F"),
                     linewidth = 0.15, border = "grey25") +
  ggtitle("Dual rhomb tiling") + theme(plot.title = element_text(size = 11, hjust = 0.5), legend.position = "none")
patchwork::wrap_plots(p_lines, p_dual, ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90(sprintf("Left: the lines of five grids with shifts summing to %g, within distance %d of the origin; the black line is line %d of grid 0. Right: the dual tiling by multigrid_tiling(), %s rhombs, thick in pale blue and thin in ivory; the red rhombs are the duals of the crossings on the black line, a ribbon.", sum(gam), Rg, k0, big(nrow(mg$tiles)))),
    theme = caption_theme)
```

![A pentagrid and its dual rhomb tiling](figure/multigrid/dual-1.png)

A pentagrid and its dual rhomb tiling

  

## 2 Strip indices and the vertex map

A point \\x\\ that lies on no line of grid \\j\\ lies in the strip of
index

\\K_j(x) = \big\lceil \langle x, e_j \rangle + \gamma_j \big\rceil \in
\mathbb{Z},\\

and the vector \\K(x) = (K_0(x), \dots, K\_{n-1}(x))\\ is constant on
each mesh, the connected components of the complement of the lines. The
dual tiling sends each mesh to the vertex \\\sum_j K_j(x)\\ e_j\\; the
four meshes around a crossing of line \\k_r\\ of grid \\r\\ with line
\\k_s\\ of grid \\s\\ have the same indices except \\K_r \in \\k_r,
k_r + 1\\\\ and \\K_s \in \\k_s, k_s + 1\\\\, so their images are the
four corners of a rhomb spanned by \\e_r\\ and \\e_s\\. The chunk below
recomputes, for every rhomb of a pentagrid dual, the indices of the four
meshes around its crossing and the vertices that the formula assigns
them, and compares these with the vertices returned by
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md).

``` r
mesh_vertices <- function(t) {
  E <- cbind(cos(t$meta$theta), sin(t$meta$theta))
  P <- cbind(t$tiles$px, t$tiles$py)
  K <- ceiling(P %*% t(E) + matrix(t$meta$gamma, nrow(P), nrow(E), byrow = TRUE))
  out <- vector("list", 4)
  m <- 0
  for (dr in 0:1) for (ds in 0:1) {
    KK <- K
    KK[cbind(seq_len(nrow(P)), t$tiles$grid_r)] <- t$tiles$line_r + dr
    KK[cbind(seq_len(nrow(P)), t$tiles$grid_s)] <- t$tiles$line_s + ds
    m <- m + 1
    out[[m]] <- data.frame(id = t$tiles$id, x = KK %*% E[, 1], y = KK %*% E[, 2], index = rowSums(KK))
  }
  do.call(rbind, out)
}
mv <- mesh_vertices(mg)
co <- split(mg$coords, mg$coords$id)
vm_err <- max(vapply(split(mv, mv$id), function(v) {
  P <- co[[as.character(v$id[1])]]
  max(vapply(seq_len(nrow(v)), function(i) min(sqrt((P$x - v$x[i])^2 + (P$y - v$y[i])^2)), 0))
}, 0))
```

Every vertex returned by
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
for the 391 rhombs lies within \\2 \times 10^{-15}\\ of the vertex that
the formula gives, the error of floating-point arithmetic.

  

## 3 Densities of the rhombs

The lines of a grid are one unit apart, so the crossings of grids \\r\\
and \\s\\ form a lattice whose cell is a rhombus of area \\1 /
\|\sin(\theta_r - \theta_s)\|\\, and they occur with density
\\\|\sin(\theta_r - \theta_s)\|\\ per unit area of the plane of the
grids. The dual rhomb of each such crossing has unit edges and area
\\\|\sin(\theta_r - \theta_s)\|\\, so the tiling covers, per unit area
of the grids, an area

\\\sum\_{r \< s} \sin^2(\theta_r - \theta_s) =
\frac{1}{2}\Big(\binom{n}{2} - \sum\_{r \< s} \cos 2(\theta_r -
\theta_s)\Big) = \frac{n^2}{4},\\

because the angles \\2\theta_j\\ are, for both choices of \\\theta_j\\,
the \\n\\ angles \\2\pi j / n\\ taken in some order, so that \\\sum\_{r,
s} \cos 2(\theta_r - \theta_s) = \|\sum_j e^{2i\theta_j}\|^2 = 0\\ and
the sum over \\r \< s\\ equals \\-n/2\\. A disc of radius \\R\\ in the
plane of the grids therefore becomes a region of radius about \\nR/2\\
in the tiling. The same densities give the frequencies of the rhomb
shapes: a shape with acute angle \\\alpha\\ occurs in proportion to
\\\sin\alpha\\ times the number of pairs of grids at that angle, which
is \\n\\ for every angle except the right angle of even \\n\\, which has
\\n/2\\ pairs. For the pentagrid the five pairs of adjacent grids, at
\\72^\circ\\, give thick rhombs and the five pairs at \\144^\circ\\ give
thin ones, in the ratio \\\sin 72^\circ / \sin 36^\circ = 2 \cos
36^\circ = \varphi\\.

``` r
dens_num <- do.call(rbind, lapply(c(10, 20, 40), function(R) {
  t <- multigrid_tiling(5, radius = R)
  g <- tile_geometry(t)
  data.frame(R = R, m = nrow(t$tiles), area = sum(g$area) / (pi * R^2),
             ratio = sum(t$tiles$type == "thick") / sum(t$tiles$type == "thin"))
}))
dens <- data.frame(`Grid radius` = dens_num$R, Rhombs = big(dens_num$m), `Tiling area / grid area` = sprintf("%.5f", dens_num$area),
                   `Thick / thin` = sprintf("%.5f", dens_num$ratio), check.names = FALSE)
knitr::kable(dens, align = "rrrr", caption = "Area and composition of pentagrid duals against the limits 25/4 and the golden ratio")
```

| Grid radius | Rhombs | Tiling area / grid area | Thick / thin |
|------------:|-------:|------------------------:|-------------:|
|          10 |  2,432 |                 6.29165 |      1.62635 |
|          20 |  9,668 |                 6.24913 |      1.61722 |
|          40 | 38,695 |                 6.25327 |      1.61824 |

Area and composition of pentagrid duals against the limits 25/4 and the
golden ratio

The ratio of the area of the tiling to the area of the disc in the plane
of the grids differs from \\n^2/4 = 6.25\\ by 0.042 at radius 10 and by
at most 0.0033 at radii 20 and 40, and the ratio of thick to thin rhombs
differs from \\\varphi = 1.61803\\ by 0.0083, 0.0008 and 0.0002;
differences of this size are compatible with the crossings near the rim
of the disc, a fraction of order \\1/R\\ of all crossings.

  

## 4 Sum of the shifts

For odd \\n\\ the normals sum to zero, so \\\sum_j (\langle x, e_j
\rangle + \gamma_j) = \sum_j \gamma_j\\ for every \\x\\, and since each
\\K_j(x)\\ exceeds \\\langle x, e_j \rangle + \gamma_j\\ by a number in
\\(0, 1)\\ inside a mesh, the index \\\sum_j K_j(x)\\ of a vertex lies
in the open interval \\(\sum_j \gamma_j, \sum_j \gamma_j + n)\\. When
\\\sum_j \gamma_j\\ is an integer the index takes the \\n - 1\\ values
\\\sum_j \gamma_j + 1, \dots, \sum_j \gamma_j + n - 1\\; otherwise it
takes \\n\\ values. For the pentagrid, de Bruijn proved that the dual of
a regular pentagrid with integer \\\sum_j \gamma_j\\ is a Penrose rhomb
tiling, and that every Penrose rhomb tiling is obtained in this way or,
for singular pentagrids, as a limit of such duals [\[1\]](#ref1),
[\[2\]](#ref2); for other sums the dual is a generalised Penrose tiling,
which is not a Penrose tiling. The four values of the index in the
Penrose case are the four levels at which the windows of the
cut-and-project construction lie, and the cut-and-project article
compares the vertices of the dual with the points of the model set one
by one [\[3\]](#ref3).

``` r
p3_stars <- vertex_atlas(penrose_tiling("P3", 8))$atlas$star
shift_cases <- list(`Default shifts` = mg$meta$gamma, `Sum 1.5` = c(0.1, 0.27, 0.43, 0.61, 0.09),
                    `Sum 0.25` = c(0.05, 0.31, -0.22, 0.47, -0.36))
ss <- do.call(rbind, lapply(names(shift_cases), function(nm) {
  t <- multigrid_tiling(5, gamma = shift_cases[[nm]], radius = 8)
  a <- vertex_atlas(t)$atlas
  idx <- sort(unique(mesh_vertices(t)$index))
  data.frame(Shifts = nm, `Sum of shifts` = sum(shift_cases[[nm]]), Indices = paste(idx, collapse = ", "),
             `Vertex stars` = nrow(a), `Stars outside P3` = sum(!a$star %in% p3_stars),
             `Share of vertices` = sprintf("%.4f", sum(a$frequency[!a$star %in% p3_stars])), check.names = FALSE)
}))
knitr::kable(ss, align = "lrlrrr", caption = "Vertex indices and vertex stars of pentagrid duals for three sums of the shifts")
```

| Shifts         | Sum of shifts | Indices       | Vertex stars | Stars outside P3 | Share of vertices |
|:---------------|--------------:|:--------------|-------------:|-----------------:|------------------:|
| Default shifts |          3.00 | 4, 5, 6, 7    |            7 |                0 |            0.0000 |
| Sum 1.5        |          1.50 | 2, 3, 4, 5, 6 |           13 |                8 |            0.3825 |
| Sum 0.25       |          0.25 | 1, 2, 3, 4, 5 |           13 |                6 |            0.3167 |

Vertex indices and vertex stars of pentagrid duals for three sums of the
shifts

With the default shifts, whose sum is an integer, the indices take four
values and the vertex stars are exactly the seven of the Penrose rhomb
tiling, compared here with a substitution patch after eight steps. With
sums 1.5 and 0.25 the indices take five values, and the duals contain 8
and 6 vertex stars outside that atlas, at 0.3825 and 0.3167 of their
interior vertices.

``` r
star_dots <- function(t) {
  top <- tiling_topology(t)
  v <- top$vertices[!top$vertices$boundary, ]
  v$star <- vapply(strsplit(v$star, "|", fixed = TRUE), alhamRa:::.canonical_word, "")
  v$forbidden <- !v$star %in% p3_stars
  v
}
panel_shift <- function(gm, title) {
  t <- multigrid_tiling(5, gamma = gm, radius = 4)
  v <- star_dots(t)
  quiet_plot(t, colours = c(thick = "#8FB8DE", thin = "#E9DFC8"), linewidth = 0.15, border = "grey30") +
    geom_point(data = v[v$forbidden, ], aes(x, y), inherit.aes = FALSE, colour = "#7A1F1F", size = 2.6) +
    ggtitle(title) + theme(plot.title = element_text(size = 11, hjust = 0.5), legend.position = "none")
}
patchwork::wrap_plots(panel_shift(shift_cases[[1]], "Integer sum of the shifts"),
                      panel_shift(shift_cases[[2]], "Sum of the shifts 1.5"), ncol = 2) +
  patchwork::plot_annotation(
    caption = wrap90("Duals of two pentagrids within distance 4 of the origin, thick rhombs in pale blue and thin rhombs in ivory; red dots mark the interior vertices whose star does not occur in any Penrose rhomb tiling. Left: shifts with an integer sum, a Penrose tiling. Right: shifts with sum 1.5, a generalised Penrose tiling."),
    theme = caption_theme)
```

![Penrose and generalised Penrose
duals](figure/multigrid/shift-plot-1.png)

Penrose and generalised Penrose duals

  

## 5 Phason shifts

Moving the shifts along a direction \\v\\ with \\\sum_j v_j = 0\\ keeps
their sum, and hence keeps the dual a Penrose tiling, but moves the
lines of the grids relative to one another. A line that crosses the
intersection point of two others makes the multigrid singular for an
instant, and the three rhombs dual to the three crossings, which form a
hexagon, are replaced by the three rhombs of the other filling of the
same hexagon; between such events the tiling does not change. The chunk
below moves the shifts of the default pentagrid by \\t\\(1, -1, 0, 0,
0)\\ for increasing \\t\\ and counts the vertices within distance 15 of
the origin that are no longer vertices of the tiling; the patch is built
from the crossings within distance 8 of the origin in the plane of the
grids.

``` r
vkey <- function(t, r) {
  k <- unique(round(cbind(t$coords$x, t$coords$y), 6))
  k <- k[rowSums(k^2) < r^2, , drop = FALSE]
  paste(k[, 1] + 0, k[, 2] + 0)
}
g0 <- mg$meta$gamma
v_dir <- c(1, -1, 0, 0, 0)
R_ph <- 8
base_tiling <- multigrid_tiling(5, gamma = g0, radius = R_ph)
base_keys <- vkey(base_tiling, 15)
bv <- tiling_topology(base_tiling)$vertices
rim_ph <- min(sqrt(bv$x[bv$boundary]^2 + bv$y[bv$boundary]^2))
ts <- c(0.005, 0.01, 0.02, 0.05, 0.1, 0.2)
ph <- do.call(rbind, lapply(ts, function(tt) {
  t <- multigrid_tiling(5, gamma = g0 + tt * v_dir, radius = R_ph)
  k <- vkey(t, 15)
  a <- vertex_atlas(t)$atlas
  data.frame(t = tt, Vertices = big(length(base_keys)), Moved = sum(!base_keys %in% k),
             `Moved fraction` = sprintf("%.4f", mean(!base_keys %in% k)),
             `Stars outside P3` = sum(!a$star %in% p3_stars), check.names = FALSE)
}))
knitr::kable(ph, align = "rrrrr", caption = "Vertices within distance 15 that change under a phason shift of the default pentagrid")
```

|     t | Vertices | Moved | Moved fraction | Stars outside P3 |
|------:|---------:|------:|---------------:|-----------------:|
| 0.005 |      868 |    18 |         0.0207 |                0 |
| 0.010 |      868 |    18 |         0.0207 |                0 |
| 0.020 |      868 |    33 |         0.0380 |                0 |
| 0.050 |      868 |    42 |         0.0484 |                0 |
| 0.100 |      868 |    99 |         0.1141 |                0 |
| 0.200 |      868 |   171 |         0.1970 |                0 |

Vertices within distance 15 that change under a phason shift of the
default pentagrid

The nearest boundary vertex of the patch lies at distance 18.6 from the
origin, so rhombs entering or leaving the patch at its rim do not enter
the count. The fraction of moved vertices increases in steps with \\t\\,
as the flips occur at isolated values of \\t\\, from 0.0207 at \\t =
0.005\\ to 0.1970 at \\t = 0.2\\, and at every \\t\\ the dual keeps the
seven vertex stars of the Penrose rhomb tiling and no other.

``` r
t_show <- 0.05
r_show <- 9
# The patches are built larger than the region shown, so that rhombs entering
# or leaving the disc of the grids at its rim are not counted as changes.
ta <- multigrid_tiling(5, gamma = g0, radius = 6)
tb <- multigrid_tiling(5, gamma = g0 + t_show * v_dir, radius = 6)
ckey <- function(t) {
  g <- tile_geometry(t)
  paste(round(g$cx, 6) + 0, round(g$cy, 6) + 0, t$tiles$type)
}
tb$tiles$state <- ifelse(ckey(tb) %in% ckey(ta), tb$tiles$type, paste("new", tb$tiles$type))
gone <- subset_tiling(ta, which(!ckey(ta) %in% ckey(tb)))
tb <- clip_tiling(tb, r_show, method = "centroid")
gone <- clip_tiling(gone, r_show, method = "centroid")
quiet_plot(tb, fill = "state", linewidth = 0.15, border = "grey30",
           colours = c(thick = "#E9DFC8", thin = "#CDBF9F", `new thick` = "#1F4E79", `new thin` = "#C9A227")) +
  geom_polygon(data = gone$coords, aes(x, y, group = id), inherit.aes = FALSE, fill = NA, colour = "#7A1F1F",
               linewidth = 0.6, linetype = "22") +
  labs(caption = wrap90(sprintf("Dual of the default pentagrid after the phason shift t = %.2f along (1, -1, 0, 0, 0), rhombs with centre within distance %d of the origin: %d rhombs (thick in lapis, thin in gold) replace %d rhombs of the original tiling, whose outlines are dashed in red; every other rhomb is unchanged.", t_show, r_show, sum(grepl("new", tb$tiles$state)), nrow(gone$tiles)))) +
  theme(legend.position = "none") + caption_theme
```

![Rhombs changed by a phason shift](figure/multigrid/phason-plot-1.png)

Rhombs changed by a phason shift

  

## 6 Ribbons

The rhombs dual to the crossings on one line of grid \\r\\ form a
ribbon: consecutive crossings on the line are separated by a single
mesh, the two rhombs share the edge that is the image of that mesh’s
side, a translate of \\e_r\\, and the ribbon runs across the whole
tiling without branching, since the line does. Every rhomb lies on
exactly two ribbons, those of its two lines, and two ribbons of
different grids cross in exactly one rhomb. Along a line of grid \\r\\
the crossings with grid \\s\\ occur with density \\\|\sin(\theta_s -
\theta_r)\|\\ per unit length, so in a pentagrid ribbon the thick
rhombs, from the two adjacent grids, and the thin rhombs, from the other
two, stand in the ratio \\\varphi\\.

``` r
big_mg <- multigrid_tiling(5, radius = 60)
kk <- round(big_mg$meta$gamma[1])
sel <- which((big_mg$tiles$grid_r == 1 & big_mg$tiles$line_r == kk) | (big_mg$tiles$grid_s == 1 & big_mg$tiles$line_s == kk))
rb <- big_mg$tiles[sel, ]
tdir <- c(-sin(big_mg$meta$theta[1]), cos(big_mg$meta$theta[1]))
rb <- rb[order(rb$px * tdir[1] + rb$py * tdir[2]), ]
rco <- split(big_mg$coords, big_mg$coords$id)
shared <- vapply(seq_len(nrow(rb) - 1), function(i) {
  a <- rco[[as.character(rb$id[i])]]; b <- rco[[as.character(rb$id[i + 1])]]
  ka <- paste(round(a$x, 6) + 0, round(a$y, 6) + 0); kb <- paste(round(b$x, 6) + 0, round(b$y, 6) + 0)
  sum(ka %in% kb)
}, 0)
edge_dir <- vapply(seq_len(nrow(rb) - 1), function(i) {
  a <- rco[[as.character(rb$id[i])]]; b <- rco[[as.character(rb$id[i + 1])]]
  ka <- paste(round(a$x, 6) + 0, round(a$y, 6) + 0); kb <- paste(round(b$x, 6) + 0, round(b$y, 6) + 0)
  s <- which(ka %in% kb)
  d <- c(diff(a$x[s]), diff(a$y[s]))
  abs(abs(d[1] * cos(big_mg$meta$theta[1]) + d[2] * sin(big_mg$meta$theta[1])) - 1)
}, 0)
rib_ratio <- sum(rb$type == "thick") / sum(rb$type == "thin")
```

A ribbon of the pentagrid dual with grid radius 60 holds 369 rhombs;
each of its 368 consecutive pairs shares exactly two vertices (all
pairs), the shared edge is parallel to \\e_0\\ to within \\2 \times
10^{-15}\\, and the ratio of thick to thin rhombs is 1.61702 against
\\\varphi = 1.61803\\.

  

## 7 Other numbers of grids

For odd \\n\\ the angles between normals are \\2\pi k/n\\ with \\k = 1,
\dots, (n-1)/2\\, which give \\(n-1)/2\\ rhomb shapes, and for even
\\n\\ they are \\\pi k / n\\ with \\k = 1, \dots, n/2\\, which give
\\n/2\\ shapes, the last a square. With \\n = 4\\ the dual is an
Ammann-Beenker tiling of \\45^\circ\\ rhombs and squares [\[4\]](#ref4),
and its six vertex stars are those of the substitution patch of
[`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md);
with \\n = 6\\ it is a twelvefold tiling of \\30^\circ\\ and
\\60^\circ\\ rhombs and squares; and with \\n = 7\\ a sevenfold tiling
of three rhombs, at angles \\180^\circ/7\\, \\360^\circ/7\\ and
\\540^\circ/7\\.

``` r
other <- list(list(n = 4, title = "Four grids"), list(n = 6, title = "Six grids"), list(n = 7, title = "Seven grids"))
shape_tab <- list()
panels <- lapply(other, function(o) {
  R <- 22 / o$n
  t <- multigrid_tiling(o$n, radius = R)
  tc <- clip_tiling(t, 0.85 * o$n * R / 2, method = "inside", centre = c(0, 0))
  shapes <- sort(unique(t$tiles$type))
  cols <- stats::setNames(c("#1F4E79", "#C9A227", "#7A1F1F", "#8FB8DE")[seq_along(shapes)], shapes)
  quiet_plot(tc, colours = cols, linewidth = 0.12, border = "grey25") + ggtitle(o$title) +
    theme(plot.title = element_text(size = 11, hjust = 0.5), legend.position = "none")
})
patchwork::wrap_plots(panels, ncol = 3) +
  patchwork::plot_annotation(
    caption = wrap90("Duals of multigrids with n = 4, 6 and 7, cut to discs with clip_tiling(). Left: Ammann-Beenker rhombs (lapis) and squares (gold). Centre: 30 degree rhombs (lapis), 60 degree rhombs (gold) and squares (red). Right: rhombs with acute angles 180/7 (lapis), 360/7 (gold) and 540/7 degrees (red)."),
    theme = caption_theme)
```

![Duals of multigrids with four, six and seven
directions](figure/multigrid/other-n-1.png)

Duals of multigrids with four, six and seven directions

``` r
ab_grid <- vertex_atlas(multigrid_tiling(4, radius = 10))$atlas
ab_subst <- vertex_atlas(ammann_beenker_tiling(4))$atlas
ab_same <- setequal(ab_grid$star, ab_subst$star)
ab_tab <- merge(ab_grid[, c("description", "star", "frequency")], ab_subst[, c("star", "frequency")], by = "star",
                all = TRUE, suffixes = c(" (multigrid)", " (substitution)"))
ab_tab <- ab_tab[order(-ab_tab[["frequency (substitution)"]]), ]
knitr::kable(data.frame(`Vertex star` = ab_tab$description,
                        `Tetragrid dual` = sprintf("%.4f", ab_tab[["frequency (multigrid)"]]),
                        `Substitution patch` = sprintf("%.4f", ab_tab[["frequency (substitution)"]]), check.names = FALSE),
             align = "lrr", row.names = FALSE,
             caption = "Vertex stars of a tetragrid dual and of an Ammann-Beenker substitution patch after four steps")
```

| Vertex star                                                                                     | Tetragrid dual | Substitution patch |
|:------------------------------------------------------------------------------------------------|---------------:|-------------------:|
| 3 tiles: Rhomb 135°, Rhomb 135°, Square 90°                                                     |         0.4246 |             0.4244 |
| 4 tiles: Rhomb 135°, Square 90°, Rhomb 45°, Square 90°                                          |         0.3416 |             0.3376 |
| 5 tiles: Rhomb 45°, Square 90°, Rhomb 45°, Square 90°, Square 90°                               |         0.1383 |             0.1393 |
| 6 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Square 90°, Rhomb 45°, Square 90°                     |         0.0560 |             0.0622 |
| 8 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45° |         0.0277 |             0.0259 |
| 7 tiles: Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Rhomb 45°, Square 90°           |         0.0118 |             0.0107 |

Vertex stars of a tetragrid dual and of an Ammann-Beenker substitution
patch after four steps

``` r
shape_freq <- do.call(rbind, lapply(c(4, 5, 6, 7), function(n) {
  t <- multigrid_tiling(n, radius = 120 / n)
  th <- t$meta$theta
  pr <- expand.grid(r = seq_len(n), s = seq_len(n))
  pr <- pr[pr$r < pr$s, ]
  d <- abs(th[pr$s] - th[pr$r]) %% pi
  acute <- round(pmin(d, pi - d) * 180 / pi, 6)
  pred <- tapply(sin(acute * pi / 180), acute, sum)
  pred <- pred / sum(pred)
  dth <- abs(th[t$tiles$grid_s] - th[t$tiles$grid_r]) %% pi
  obs_acute <- round(pmin(dth, pi - dth) * 180 / pi, 6)
  obs <- table(factor(obs_acute, levels = names(pred))) / nrow(t$tiles)
  data.frame(n = n, Rhombs = big(nrow(t$tiles)), Shapes = length(pred),
             `Acute angles (degrees)` = paste(format(as.numeric(names(pred)), digits = 4), collapse = ", "),
             `Predicted frequencies` = paste(sprintf("%.4f", pred), collapse = ", "),
             `Largest difference` = sprintf("%.4f", max(abs(as.numeric(obs) - pred))), check.names = FALSE)
}))
knitr::kable(shape_freq, align = "rrrlll", caption = "Rhomb shapes of multigrid duals and their frequencies against the densities of the crossings")
```

|   n | Rhombs | Shapes | Acute angles (degrees) | Predicted frequencies  | Largest difference |
|----:|-------:|-------:|:-----------------------|:-----------------------|:-------------------|
|   4 | 13,684 |      2 | 45, 90                 | 0.5858, 0.4142         | 0.0001             |
|   5 | 13,933 |      2 | 36, 72                 | 0.3820, 0.6180         | 0.0002             |
|   6 | 14,071 |      3 | 30, 60, 90             | 0.2679, 0.4641, 0.2679 | 0.0007             |
|   7 | 14,150 |      3 | 25.71, 51.43, 77.14    | 0.1981, 0.3569, 0.4450 | 0.0005             |

Rhomb shapes of multigrid duals and their frequencies against the
densities of the crossings

The counted frequencies of the shapes agree with the predicted ones to
within 0.0007 for every \\n\\ from 4 to 7, in patches of 13,684 to
14,150 rhombs.

  

## 8 Validation of the duals

A regular multigrid gives a tiling, and the test of that claim is the
same as for the substitution patches: every point of a shifted square
grid of 200 by 200 points, inside the largest disc around the origin
that contains no boundary vertex, must lie in exactly one rhomb, no edge
may lie in more than two rhombs, and every rhomb must have unit edges
and area \\\sin\alpha\\. A negative control takes all shifts equal to
zero, so that the five lines of index 0 meet at the origin;
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
then warns that the multigrid is singular, and its rhombs overlap. The
overlaps leave edges of multiplicity one near the origin, so the control
is sampled in the disc of the regular pentagrid with the default shifts.

``` r
coverage <- function(t, n = 200, r0 = NULL) {
  top <- tiling_topology(t)
  vtx <- top$vertices
  if (is.null(r0)) r0 <- 0.95 * min(sqrt(vtx$x[vtx$boundary]^2 + vtx$y[vtx$boundary]^2))
  g <- expand.grid(x = seq(-r0, r0, length.out = n) + 0.01234, y = seq(-r0, r0, length.out = n) + 0.02345)
  g <- g[g$x^2 + g$y^2 < r0^2, ]
  hits <- integer(nrow(g))
  for (P in split(t$coords, t$coords$id)) {
    sel <- which(g$x >= min(P$x) & g$x <= max(P$x) & g$y >= min(P$y) & g$y <= max(P$y))
    if (length(sel)) hits[sel] <- hits[sel] + alhamRa:::.points_in_polygon(g$x[sel], g$y[sel], cbind(P$x, P$y))
  }
  c(points = nrow(g), uncovered = sum(hits == 0), multiple = sum(hits > 1), max_mult = max(top$edges$multiplicity),
    max_edge_err = max(abs(top$edges$length - 1)), radius = r0)
}
val_row <- function(label, n, gamma = NULL, r0 = NULL) {
  warned <- FALSE
  t <- withCallingHandlers(multigrid_tiling(n, gamma = gamma, radius = 5),
                           warning = function(w) { warned <<- TRUE; invokeRestart("muffleWarning") })
  cv <- coverage(t, r0 = r0)
  g <- tile_geometry(t)
  dth <- abs(t$meta$theta[t$tiles$grid_s] - t$meta$theta[t$tiles$grid_r]) %% pi
  data.frame(Multigrid = label, Rhombs = big(nrow(t$tiles)), `Singular crossings` = t$meta$singular,
             Warning = if (warned) "Yes" else "No", `Sample points` = big(cv[["points"]]), Uncovered = big(cv[["uncovered"]]),
             `In two or more rhombs` = big(cv[["multiple"]]), `Largest edge multiplicity` = cv[["max_mult"]],
             `Edge length error` = fmt_e(cv[["max_edge_err"]]),
             `Area error` = fmt_e(max(abs(g$area - sin(pmin(dth, pi - dth))))), check.names = FALSE)
}
val <- rbind(val_row("n = 4", 4), val_row("n = 5", 5), val_row("n = 6", 6), val_row("n = 7", 7),
             val_row("n = 5, sum 1.5", 5, c(0.1, 0.27, 0.43, 0.61, 0.09)),
             val_row("n = 5, all shifts 0", 5, rep(0, 5), r0 = coverage(multigrid_tiling(5, radius = 5))[["radius"]]))
knitr::kable(val, align = "lrrcrrrrrr", row.names = FALSE,
             caption = "Covering, edge and shape tests of multigrid duals with grid radius 5, and a singular control")
```

| Multigrid           | Rhombs | Singular crossings | Warning | Sample points | Uncovered | In two or more rhombs | Largest edge multiplicity | Edge length error | Area error |
|:--------------------|-------:|-------------------:|:-------:|--------------:|----------:|----------------------:|--------------------------:|------------------:|-----------:|
| n = 4               |    388 |                  0 |   No    |        31,101 |         0 |                     0 |                         2 |           1.8e-15 |    7.1e-15 |
| n = 5               |    613 |                  0 |   No    |        31,103 |         0 |                     0 |                         2 |           2.9e-15 |    1.4e-14 |
| n = 6               |    889 |                  0 |   No    |        31,104 |         0 |                     0 |                         2 |           3.6e-15 |    2.1e-14 |
| n = 7               |  1,205 |                  0 |   No    |        31,098 |         0 |                     0 |                         2 |           3.1e-15 |    3.1e-14 |
| n = 5, sum 1.5      |    605 |                  0 |   No    |        31,104 |         0 |                     0 |                         2 |           2.2e-15 |    1.1e-14 |
| n = 5, all shifts 0 |    560 |                210 |   Yes   |        31,103 |     1,650 |                 1,700 |                         4 |           2.3e-15 |    1.1e-14 |

Covering, edge and shape tests of multigrid duals with grid radius 5,
and a singular control

The five regular multigrids give tilings in which every sample point
lies in exactly one rhomb, no edge lies in more than two rhombs, every
edge has unit length to within \\4 \times 10^{-15}\\ and every rhomb has
area \\\sin\alpha\\ to within \\3 \times 10^{-14}\\. The singular
control reports 210 crossings that lie on a third line, raises the
warning, has edges shared by up to 4 rhombs, and leaves 1,650 sample
points uncovered and 1,700 in two or more rhombs.

  

## 9 Limits of the construction

The duals are built from the crossings within a disc of radius \\R\\ in
the plane of the grids, so their outline is a ragged disc of radius
about \\nR/2\\ and
[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md)
is needed for a clean edge. A multigrid with three lines through one
point is singular, and its dual then has overlapping rhombs; generic
shifts avoid this with probability one,
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
detects it with a tolerance of \\10^{-9}\\, and the remedy is to perturb
the shifts. The phason flips are observed here as changes of the vertex
set, not tracked as individual hexagon flips. For \\n = 5\\ the duals
with integer sum of the shifts are Penrose rhomb tilings without their
arrow decorations, and for other \\n\\ the matching rules that would
force the tilings are not considered. Finally, the equivalence of the
multigrid and the cut-and-project constructions [\[3\]](#ref3) is tested
in the cut-and-project article, by the equality of the two vertex sets
for \\n = 4\\, 5 and 7, and is not repeated here.

``` r
# A pentagrid, its lines and its dual.
t <- multigrid_tiling(5, radius = 6)
summary(t)
plot(t)
l <- multigrid_lines(5, radius = 6)

# A generalised Penrose tiling and its vertex stars.
g <- multigrid_tiling(5, gamma = c(0.1, 0.27, 0.43, 0.61, 0.09), radius = 6)
vertex_atlas(g)
```

  

## References

**\[1\]** de Bruijn, N. G. (1981). Algebraic theory of Penrose’s
non-periodic tilings of the plane. I. *Indagationes Mathematicae
(Proceedings)*, 84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258(81)90016-0)

**\[2\]** de Bruijn, N. G. (1981). Algebraic theory of Penrose’s
non-periodic tilings of the plane. II. *Indagationes Mathematicae
(Proceedings)*, 84(1), 53-66.
[doi:10.1016/1385-7258(81)90017-2](https://doi.org/10.1016/1385-7258(81)90017-2)

**\[3\]** Gähler, F. and Rhyner, J. (1986). Equivalence of the
generalised grid and projection methods for the construction of
quasiperiodic tilings. *Journal of Physics A: Mathematical and General*,
19(2), 267-277.
[doi:10.1088/0305-4470/19/2/020](https://doi.org/10.1088/0305-4470/19/2/020)

**\[4\]** Baake, M. and Grimm, U. (2013). *Aperiodic Order. Volume 1: A
Mathematical Invitation*. Cambridge University Press.
[doi:10.1017/CBO9781139025256](https://doi.org/10.1017/CBO9781139025256)
