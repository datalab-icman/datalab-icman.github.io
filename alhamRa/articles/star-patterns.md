# Islamic star patterns by Hankin's method

Hankin described in 1925 how the geometric patterns of Islamic art could
be drawn from a network of polygons in contact: at the midpoint of every
side of the network two lines cross at a chosen angle, and each line is
prolonged until it meets a line from another side, after which the
network is erased and the lines form the pattern [\[1\]](#ref1). Kaplan
[\[2\]](#ref2) turned the description into an algorithm, with a contact
angle that may vary across the plane and a rule that pairs the lines
inside each polygon, and Bonner [\[4\]](#ref4) describes the two-point
patterns, in which the lines cross each side at two points; Kaplan and
Salesin [\[3\]](#ref3) fill the regular polygons of a tiling with
parameterised motifs and infer the geometry of the irregular polygons
that remain. This article implements the method of polygons in contact
with
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
and
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
on the substrates built by
[`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
[`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md)
and
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
derives the motif of a regular polygon in closed form, and checks the
closed forms, the pairing rules and the symmetry of the patterns against
the implementation.

  

## 1 Archimedean and Laves substrates

A tiling of the plane by regular polygons, edge to edge, has at each
vertex a cyclic list \\n_1.n_2.\cdots.n_k\\ of the numbers of sides of
the polygons around it, its vertex configuration. Since the interior
angle of a regular \\n\\-gon is \\(1 - 2/n)\pi\\, the angles around a
vertex close when \\ \sum\_{i=1}^{k} \left(1 - \frac{2}{n_i}\right) = 2,
\qquad \text{that is,} \qquad \sum\_{i=1}^{k} \frac{1}{n_i} =
\frac{k}{2} - 1, \\ an equation with finitely many solutions in integers
\\n_i \ge 3\\, since \\k \le 6\\; the eleven Archimedean tilings are
those in which every vertex has the same configuration [\[5\]](#ref5).
The Laves tiling of an Archimedean tiling is its dual: its vertices are
the centres of the regular polygons, its tiles, one for each vertex of
the Archimedean tiling, are congruent, and the tile of a vertex
\\n_1.n_2.\cdots.n_k\\ has \\k\\ corners with angles \\2\pi/n_1, \ldots,
2\pi/n_k\\ [\[6\]](#ref6). Both families serve as substrates for star
patterns, and the check below enumerates the configurations, builds a
patch of every tiling, and tests the area of its translational unit, the
configuration at every interior vertex and the angles of the dual tiles.

``` r
# Vertex configurations: cyclic sequences with angle sum 2 pi, up to rotation and reflection.
canon <- function(v) {
  k <- length(v); vv <- c(v, v)
  min(c(vapply(seq_len(k), function(r) paste(vv[r:(r + k - 1)], collapse = "."), ""),
        vapply(seq_len(k), function(r) paste(rev(vv[r:(r + k - 1)]), collapse = "."), "")))
}
sols <- list()
grow <- function(v, s) {
  if (length(v) >= 3 && abs(s - 2) < 1e-12) { sols[[length(sols) + 1]] <<- v; return(invisible()) }
  if (s > 2 - 1e-12 || length(v) >= 6) return(invisible())
  for (n in 3:42) grow(c(v, n), s + 1 - 2 / n)
}
grow(integer(0), 0)
n_cyclic <- length(unique(vapply(sols, canon, "")))
n_sets <- length(unique(vapply(sols, function(v) paste(sort(v), collapse = "."), "")))

tb <- archimedean_tilings()
corner <- function(z) {
  n <- length(z)
  abs(Arg((z[c(n, seq_len(n - 1L))] - z) / (z[c(2:n, 1L)] - z)))
}
check_substrate <- function(cf) {
  t <- archimedean_tiling(cf, window = 7)
  z <- split(complex(real = t$coords$x, imaginary = t$coords$y), t$coords$id)
  area <- vapply(z, function(w) { v <- c(w[-1], w[1]); abs(sum(Re(w) * Im(v) - Re(v) * Im(w))) / 2 }, 0)
  unit <- t$tiles$i == 0 & t$tiles$j == 0
  cell <- abs(Im(Conj(t$meta$t1) * t$meta$t2))
  # Interior vertices: the corner angles around them sum to 2 pi.
  zz <- unlist(z); id <- rep(seq_along(z), lengths(z)); ang <- unlist(lapply(z, corner))
  key <- paste(round(Re(zz), 6), round(Im(zz), 6))
  cen <- vapply(z, mean, 0i)
  target <- canon(as.integer(strsplit(cf, ".", fixed = TRUE)[[1]]))
  ok <- vapply(split(seq_along(zz), key), function(ix) {
    if (abs(sum(ang[ix]) - 2 * pi) > 1e-9) return(NA)
    o <- order(Arg(cen[id[ix]] - zz[ix[1]]))
    canon(lengths(z)[id[ix]][o]) == target
  }, logical(1))
  # Laves tiles: corner angles 2 pi / n_i.
  L <- laves_tiling(cf, window = 5)
  zl <- split(complex(real = L$coords$x, imaginary = L$coords$y), L$coords$id)
  want <- sort(2 * pi / as.integer(strsplit(cf, ".", fixed = TRUE)[[1]]))
  lav <- max(vapply(zl, function(w) max(abs(sort(corner(w)) - want)), 0))
  c(area_err = abs(sum(area[unit]) - cell) / cell, interior = sum(!is.na(ok)),
    config_ok = all(ok, na.rm = TRUE), laves_err = lav)
}
sub_chk <- t(vapply(tb$config, check_substrate, numeric(4)))
```

``` r
knitr::kable(data.frame(Configuration = tb$config, Tiling = tb$name, Dual = tb$dual, Group = tb$symmetry,
                        `Polygons per unit` = tb$polygons,
                        `Interior vertices checked` = as.integer(sub_chk[, "interior"]),
                        check.names = FALSE),
             caption = "Archimedean tilings, their Laves duals and their wallpaper groups", align = "llllrr")
```

| Configuration | Tiling                 | Dual                   | Group | Polygons per unit | Interior vertices checked |
|:--------------|:-----------------------|:-----------------------|:------|------------------:|--------------------------:|
| 3.3.3.3.3.3   | Triangular             | Hexagonal              | p6m   |                 2 |                       245 |
| 4.4.4.4       | Square                 | Square                 | p4m   |                 1 |                       225 |
| 6.6.6         | Hexagonal              | Triangular             | p6m   |                 1 |                       170 |
| 3.3.3.3.6     | Snub hexagonal         | Floret pentagonal      | p6    |                 9 |                       211 |
| 3.3.3.4.4     | Elongated triangular   | Prismatic pentagonal   | cmm   |                 3 |                       217 |
| 3.3.4.3.4     | Snub square            | Cairo pentagonal       | p4g   |                 6 |                       212 |
| 3.4.6.4       | Rhombitrihexagonal     | Deltoidal trihexagonal | p6m   |                 6 |                       175 |
| 3.6.3.6       | Trihexagonal           | Rhombille              | p6m   |                 3 |                       191 |
| 3.12.12       | Truncated hexagonal    | Triakis triangular     | p6m   |                 3 |                       120 |
| 4.6.12        | Truncated trihexagonal | Kisrhombille           | p6m   |                 6 |                       128 |
| 4.8.8         | Truncated square       | Tetrakis square        | p4m   |                 2 |                       145 |

Archimedean tilings, their Laves duals and their wallpaper groups

The equation has 17 solutions as sets of polygons and 21 as cyclic
sequences up to rotation and reflection; of the 21, six (\\3.7.42\\,
\\3.8.24\\, \\3.9.18\\, \\3.10.15\\, \\4.5.20\\ and \\5.5.10\\) fit
around a single vertex but occur in no edge-to-edge tiling by regular
polygons, and four more occur only in tilings with vertices of more than
one kind [\[5\]](#ref5). Over the 11 tilings, the area of the
translational unit equals the area \\\|t_1 \times t_2\|\\ of the cell
spanned by the lattice vectors \\t_1, t_2\\ to a relative error of \\2.7
\times 10^{-16}\\, every interior vertex of every patch has the
configuration of its tiling, and the corner angles of the Laves tiles
equal \\2\pi/n_i\\ to \\3.1 \times 10^{-15}\\. The snub hexagonal tiling
\\3^4.6\\ exists in two mirror-image forms, which the argument
`chirality` selects, and its group p6 has no reflections; the other ten
tilings, and their duals, are achiral.

  

## 2 Polygons in contact

Let \\e\\ be an edge of a tile, from the vertex \\v_0\\ to the vertex
\\v_1\\, with unit direction \\u\\, length \\s\\ and midpoint \\m\\, let
\\\theta \in (0^\circ, 90^\circ)\\ be the contact angle, and let
\\\delta \in \[0, s)\\ be the separation of the contact points. Two rays
enter the tile from the edge: the ray leaning toward \\v_1\\ starts at
\\m - (\delta/2)u\\ and makes the angle \\\theta\\ with \\u\\, and the
ray leaning toward \\v_0\\ starts at \\m + (\delta/2)u\\ and makes the
angle \\\theta\\ with \\-u\\, both turned toward the interior of the
tile. With \\\delta = 0\\ the four rays of the two tiles that share an
edge leave the midpoint along two straight lines, so that the pattern
crosses every edge in an X whose arms meet at the angles \\2\theta\\ and
\\180^\circ - 2\theta\\; this is the contact of Hankin’s polygons
[\[1\]](#ref1). Inside each tile,
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
stores every pair of rays from different edges that meet, with the cost
\\t_1 + t_2\\ given by the lengths of the two rays from their origins to
the meeting point, sorts the pairs by cost, and accepts them in order
when neither ray is already used; this greedy rule is Kaplan’s
[\[2\]](#ref2), and its result does not depend on the order in which
pairs of equal cost are examined as long as no two such pairs share a
ray. With `inside = TRUE`, the default, a pair is admitted only when its
meeting point lies inside the tile and its two segments do not cross the
boundary of the tile.

``` r
oct <- regular_tile(8)
oct_angles <- c(15, 22.5, 60)
oct_pat <- lapply(oct_angles, function(th) hankin(oct, angle = th))
oct_reg <- lapply(oct_pat, star_regions)
oct_type <- vapply(oct_reg, function(r) {
  co <- r$coords
  hit <- which(vapply(seq_len(nrow(r$tiles)), function(k) inside_poly(0, 0, co$x[co$id == k], co$y[co$id == k]),
                      logical(1)))
  r$tiles$type[hit]
}, "")
```

``` r
oct_panel <- function(k) {
  p <- oct_pat[[k]]
  r <- oct_reg[[k]]
  co <- r$coords
  co$type <- r$tiles$type[co$id]
  mid <- with(oct$coords, data.frame(x = (x + x[c(2:8, 1)]) / 2, y = (y + y[c(2:8, 1)]) / 2))
  ggplot() +
    geom_polygon(data = oct$coords, aes(x, y), fill = NA, colour = "grey55", linewidth = 0.4) +
    geom_polygon(data = co, aes(x, y, group = id), fill = "#E3C77A", colour = NA) +
    geom_segment(data = p$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.8) +
    geom_point(data = mid, aes(x, y), colour = red, size = 1.6) +
    coord_equal() + art + labs(title = paste0("Contact angle ", oct_angles[k], " degrees"))
}
wrap_plots(lapply(seq_along(oct_angles), oct_panel), nrow = 1) +
  plot_annotation(caption = wrap90(paste0(
    "hankin() on the regular octagon with unit edge, contact points in red; the gold region contains the centre. ",
    "Below 180/8 = 22.5 degrees it is a convex 16-gon, at 22.5 degrees the octagon of the midpoints, above it an ",
    "eight-pointed star.")), theme = caption_theme)
```

![Motif of the regular octagon at three contact
angles](figure/star-patterns/construction-figure-1.png)

Motif of the regular octagon at three contact angles

The three motifs of the octagon are, as found by
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md),
the 16-gon, the octagon and the 8-pointed star that contain the centre,
at \\15^\circ\\, \\22.5^\circ\\ and \\60^\circ\\; the next section
explains the threshold at \\180^\circ/8\\.

  

## 3 Motif of a regular polygon

Let the tile be a regular \\n\\-gon with edge \\s\\, circumradius \\R =
s/(2\sin(\pi/n))\\ and apothem \\a = R\cos(\pi/n)\\, and let \\\delta =
0\\. Its edges are tangent to the incircle at the midpoints \\M_1,
\ldots, M_n\\, and the rays of two consecutive edges that lean toward
their common vertex \\V\\ are mirror images in the bisector of \\V\\, so
that they meet on it. In the triangle with corners \\V\\, \\M_k\\ and
the meeting point \\P_k\\, the angle at \\V\\ is half the interior
angle, \\\pi/2 - \pi/n\\, the angle at \\M_k\\ is \\\theta\\, and the
side \\VM_k\\ has length \\s/2\\; the law of sines gives the length of
each ray and the distance of \\P_k\\ from the centre, \\ \ell(\theta) =
\frac{R\sin(\pi/n)\cos(\pi/n)}{\cos(\theta - \pi/n)}, \qquad
\rho(\theta) = R - \frac{R\sin(\pi/n)\sin\theta}{\cos(\theta - \pi/n)},
\\ and since \\\cos\theta\cos(\pi/n) \> 0\\ for \\\theta \< 90^\circ\\,
\\\rho(\theta) \> 0\\: the meeting points move from the vertices at
\\\theta \to 0\\, where \\\ell \to s/2\\, to the centre at \\\theta \to
90^\circ\\, where \\\ell \to a\\. The region that contains the centre is
the \\2n\\-gon with corners \\M_k\\ at distance \\a\\ and \\P_k\\ at
distance \\\rho\\, alternating at angular steps of \\\pi/n\\, so its
area is \\ A(\theta) = n\\ a\\ \rho(\theta) \sin(\pi/n). \\ Its corner
at \\M_k\\, between the two rays of the edge, measures \\\pi -
2\theta\\, and its corner at \\P_k\\ measures \\\pi + 2\theta -
2\pi/n\\. The second is reflex exactly when \\\theta \> \pi/n\\, and
then the motif is an \\n\\-pointed star with its points at the contact
points; at \\\theta = \pi/n\\ the rays toward \\V\\ are collinear with
the segment \\M_k M\_{k+1}\\, because the base angles of the isosceles
triangle \\V M_k M\_{k+1}\\ equal \\\pi/n\\, and the motif is the
polygon of the midpoints, with \\n\\ segments of length \\2\ell(\pi/n) =
s\cos(\pi/n)\\; for \\\theta \< \pi/n\\ it is a convex \\2n\\-gon. The
threshold \\\pi/n\\ is \\60^\circ\\ for the triangle, \\45^\circ\\ for
the square, \\30^\circ\\ for the hexagon and \\22.5^\circ\\ for the
octagon, so a contact angle that draws stars in the large polygons of a
tiling may draw convex polygons in its triangles.

``` r
motif_grid <- expand.grid(n = c(3, 4, 5, 6, 8, 10, 12), theta = c(30, 45, 60, 72))
poly_name <- function(k) c("triangle", "quadrilateral", "pentagon", "hexagon", "heptagon", "octagon", "nonagon",
                           "decagon", "hendecagon", "dodecagon")[k - 2]
gon <- function(k) if (k <= 12) poly_name(k) else paste0(k, "-gon")
motif <- do.call(rbind, lapply(seq_len(nrow(motif_grid)), function(i) {
  n <- motif_grid$n[i]; th <- motif_grid$theta[i]
  R <- 1 / (2 * sin(pi / n)); a <- R * cos(pi / n)
  l <- R * sin(pi / n) * cos(pi / n) / cos(th * d2r - pi / n)
  rho <- R - R * sin(pi / n) * sin(th * d2r) / cos(th * d2r - pi / n)
  p <- hankin(regular_tile(n), angle = th)
  L <- seg_len(p$segments)
  edge_case <- abs(th - 180 / n) < 1e-9
  len_err <- if (edge_case) max(abs(L - 2 * l)) else max(abs(L - l))
  r <- star_regions(p)
  k <- which(vapply(seq_len(nrow(r$tiles)), function(j) inside_poly(0, 0, r$coords$x[r$coords$id == j],
                                                                   r$coords$y[r$coords$id == j]), logical(1)))
  predicted <- if (edge_case) gon(n) else if (th > 180 / n) paste0(n, "-pointed star") else gon(2 * n)
  data.frame(n = n, theta = th, found = r$tiles$type[k], predicted = predicted, len_err = len_err,
             area_err = abs(r$tiles$area[k] - n * a * rho * sin(pi / n)), unmatched = p$meta$unmatched,
             stringsAsFactors = FALSE)
}))
motif_wide <- reshape(motif[, c("n", "theta", "found")], idvar = "n", timevar = "theta", direction = "wide")
```

``` r
knitr::kable(data.frame(n = motif_wide$n, Threshold = round(180 / motif_wide$n, 2),
                        motif_wide[, paste0("found.", c(30, 45, 60, 72))], check.names = FALSE),
             col.names = c("n", "180/n (degrees)", "30 degrees", "45 degrees", "60 degrees", "72 degrees"),
             caption = "Region containing the centre of a regular n-gon, by contact angle", align = "rrllll")
```

|   n | 180/n (degrees) | 30 degrees      | 45 degrees      | 60 degrees      | 72 degrees      |
|----:|----------------:|:----------------|:----------------|:----------------|:----------------|
|   3 |            60.0 | hexagon         | hexagon         | triangle        | 3-pointed star  |
|   4 |            45.0 | octagon         | quadrilateral   | 4-pointed star  | 4-pointed star  |
|   5 |            36.0 | decagon         | 5-pointed star  | 5-pointed star  | 5-pointed star  |
|   6 |            30.0 | hexagon         | 6-pointed star  | 6-pointed star  | 6-pointed star  |
|   8 |            22.5 | 8-pointed star  | 8-pointed star  | 8-pointed star  | 8-pointed star  |
|  10 |            18.0 | 10-pointed star | 10-pointed star | 10-pointed star | 10-pointed star |
|  12 |            15.0 | 12-pointed star | 12-pointed star | 12-pointed star | 12-pointed star |

Region containing the centre of a regular n-gon, by contact angle

Over the 28 cases of the table, the region found by star_regions() is in
every case the one predicted by the comparison of the contact angle with
\\180^\circ/n\\, the segment lengths agree with \\\ell(\theta)\\, or
with \\2\ell(\theta)\\ at the threshold, to \\8.9 \times 10^{-16}\\, the
areas agree with \\A(\theta)\\ to \\1.8 \times 10^{-15}\\, and no ray is
left unpaired. For \\\delta \> 0\\ the same triangle, with the side
\\VM_k\\ lengthened to \\(s + \delta)/2\\ because the ray leaning toward
\\V\\ starts on the far side of the midpoint, gives rays of length
\\(1 + \delta/s)\\\ell(\theta)\\.

  

## 4 Pairing of rays

The greedy rule is not the only pairing that the description of Hankin
admits, and the argument `pairing = "collinear"` of
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
first accepts the pairs of rays that lie on one line and point at each
other, joined by a straight segment from origin to origin, and then
applies the greedy rule to the rays that remain. On a regular polygon
the collinear pairs occur at isolated angles. Since every edge is
tangent to the incircle at its midpoint, the angle between the edge
\\k\\ and the chord \\M_k M\_{k+j}\\ equals, by the tangent-chord
theorem, half the central angle \\2\pi j/n\\ subtended by the chord; the
ray of \\M_k\\ leaning toward \\M\_{k+j}\\ lies on that chord exactly
when \\\theta = \pi j/n\\, and the ray of \\M\_{k+j}\\ leaning back then
lies on it too. For \\2 \le j \< n/2\\, the collinear rule therefore
draws at \\\theta = 180^\circ j/n\\ the \\n\\ chords \\M_k M\_{k+j}\\,
which form the star polygon \\\\n/j\\\\ through the midpoints (a
compound of polygons when \\n\\ and \\j\\ have a common divisor),
whereas the greedy rule, for which the cost \\2\ell(\theta)\\ of two
rays that meet near a vertex is smaller than the length \\2a\sin(\pi
j/n)\\ of a chord, draws the \\n\\-pointed star of the previous section.
The two drawings are related: every segment of the greedy star lies on a
chord of \\\\n/j\\\\ and ends at its first crossing with another chord,
so that the greedy star at \\180^\circ j/n\\ is the outline of the star
polygon.

``` r
chord_chk <- do.call(rbind, lapply(5:16, function(n) do.call(rbind, lapply(2:(ceiling(n / 2) - 1), function(j) {
  if (2 * j >= n) return(NULL)
  t <- regular_tile(n)
  co <- t$coords
  M <- complex(real = (co$x + co$x[c(2:n, 1)]) / 2, imaginary = (co$y + co$y[c(2:n, 1)]) / 2)
  q <- hankin(t, angle = 180 * j / n, pairing = "collinear")$segments
  a <- complex(real = q$x, imaginary = q$y); b <- complex(real = q$xend, imaginary = q$yend)
  ia <- vapply(a, function(z) which.min(Mod(M - z)), 1L); ib <- vapply(b, function(z) which.min(Mod(M - z)), 1L)
  step <- (ib - ia) %% n
  g <- hankin(t, angle = 180 * j / n)$segments
  gz <- c(complex(real = g$x, imaginary = g$y), complex(real = g$xend, imaginary = g$yend))
  on_chord <- max(vapply(gz, function(z) min(abs(Im((z - a) * Conj(b - a))) / Mod(b - a)), 0))
  # Distance from the start of each chord to its first proper crossing with another chord.
  first <- vapply(seq_along(a), function(i) {
    d <- b[i] - a[i]
    hits <- vapply(seq_along(a)[-i], function(k) {
      e <- b[k] - a[k]; den <- Im(Conj(d) * e)
      if (abs(den) < 1e-12) return(Inf)
      t <- Im(Conj(a[k] - a[i]) * e) / den; u <- Im(Conj(a[k] - a[i]) * d) / den
      if (t > 1e-9 && t < 1 - 1e-9 && u > 1e-9 && u < 1 - 1e-9) t * Mod(d) else Inf
    }, 0)
    min(hits)
  }, 0)
  ell <- (1 / (2 * sin(pi / n))) * sin(pi / n) * cos(pi / n) / cos(pi * j / n - pi / n)
  data.frame(n = n, j = j, chords = nrow(q), steps_ok = all(pmin(step, n - step) == j),
             len_err = max(abs(Mod(b - a) - 2 / (2 * tan(pi / n)) * sin(j * pi / n))),
             end_err = max(Mod(M[ia] - a), Mod(M[ib] - b)), greedy = nrow(g), on_chord = on_chord,
             first_err = max(abs(first - ell)))
}))))
dec <- regular_tile(10)
dec_greedy <- hankin(dec, angle = 54)
dec_coll <- hankin(dec, angle = 54, pairing = "collinear")
dec_girih <- girih_pattern(girih_tiles("decagon"))
dec_coll_reg <- star_regions(dec_coll)
hex_t <- archimedean_tiling("6.6.6", window = 6)
hex_coll <- hankin(hex_t, angle = 60, pairing = "collinear")
hex_coll_reg <- star_regions(hex_coll)
hex_edges <- with(hex_coll_reg$coords, {
  nx <- ave(seq_along(id), id, FUN = function(i) c(i[-1], i[1]))
  sqrt((x[nx] - x)^2 + (y[nx] - y)^2)
})
hex_corner <- unlist(lapply(split(complex(real = hex_coll_reg$coords$x, imaginary = hex_coll_reg$coords$y),
                                  hex_coll_reg$coords$id), corner)) / d2r
```

``` r
seg_panel <- function(p, ttl, tile = NULL, lim = NULL) {
  g <- ggplot()
  if (!is.null(tile)) g <- g + geom_polygon(data = tile$coords, aes(x, y, group = id), fill = "#E3C77A",
                                            colour = "grey55", linewidth = 0.3)
  g <- g + geom_segment(data = p$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy,
                        linewidth = 0.7, lineend = "round") + art + labs(title = ttl)
  if (is.null(lim)) g + coord_equal() else g + coord_equal(xlim = lim[1:2], ylim = lim[3:4], expand = FALSE)
}
hex_lim <- c(-3.2, 3.2, -2.6, 2.6)
top <- seg_panel(dec_greedy, "Greedy rule", dec) | seg_panel(dec_coll, "Collinear rule", dec) |
  seg_panel(dec_girih, "Girih decagon", dec_girih$tiling)
bottom <- seg_panel(hankin(hex_t, angle = 60), "Greedy rule on 6.6.6", hex_t, hex_lim) |
  seg_panel(hex_coll, "Collinear rule on 6.6.6", hex_t, hex_lim)
(top / bottom) + plot_annotation(caption = wrap90(paste0(
  "Top: hankin() on the regular decagon at 54 = 180 x 3/10 degrees with both pairings, and girih_pattern(), whose ",
  "lines are the chords of {10/3} stopped at their second crossings. Bottom: at 60 degrees on the hexagonal tiling the ",
  "collinear rule joins the chords of {6/2} of adjacent hexagons into straight lines across the patch.")),
  theme = caption_theme)
```

![Greedy, collinear and girih readings of the decagon at 54 degrees, and
the collinear rule on the hexagonal
tiling](figure/star-patterns/pairing-figure-1.png)

Greedy, collinear and girih readings of the decagon at 54 degrees, and
the collinear rule on the hexagonal tiling

The check runs over every \\n\\ from 5 to 16 and every \\j\\ with \\2
\le j \< n/2\\, 42 cases: the collinear rule gives \\n\\ segments
joining \\M_k\\ to \\M\_{k \pm j}\\ in every case, their endpoints
coincide with the midpoints to \\0\\ and their lengths with \\2a\sin(\pi
j/n)\\ to \\2.2 \times 10^{-15}\\, the greedy rule gives \\2n\\ segments
in every case, the endpoints of the greedy segments lie on the chords to
\\5.5 \times 10^{-16}\\, and the first crossing of every chord lies at
the distance \\\ell(\pi j/n)\\ from its start to \\1.6 \times
10^{-15}\\. On the decagon at \\54^\circ\\, the case \\n = 10\\, \\j =
3\\, the greedy rule draws 20 segments of length 0.587785, the collinear
rule 10 chords of length 2.489898, which divide the decagon into 1
decagon, 10 quadrilaterals and 10 triangles, and the girih decagon of
the article on girih tiles keeps from each chord the two outer pieces,
up to the second crossing. On the hexagonal tiling at \\60^\circ\\ the
chords of adjacent hexagons meet at the contact points in straight
lines, since with \\\delta = 0\\ the rays of the two tiles at a contact
point continue each other, and the lines cut the patch into 192 hexagons
and 450 triangles whose edges all have length 0.5 (spread \\3.1 \times
10^{-15}\\) and whose corners measure 60 or 120 degrees to \\2.4 \times
10^{-13}\\: the trihexagonal tiling \\3.6.3.6\\ at half the scale of the
substrate.

  

## 5 Contact angle across a pattern

The contact angle is the single parameter of the classical method, and
over a regular substrate it moves the meeting points along the bisectors
of the vertices, changing the shapes of the regions and, where it
crosses the threshold \\180^\circ/n\\ of a polygon, their kinds. The
figure below shows the truncated square tiling \\4.8^2\\ at five contact
angles. At \\45^\circ\\ the threshold of the square is reached, and the
squares hold the polygons of their midpoints; at \\67.5^\circ =
180^\circ \times 3/8\\ the octagon holds the outline of \\\\8/3\\\\. The
argument `angle` of
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
also accepts a named vector with one angle per type of tile, so that the
polygons of a tiling can be given different angles, and a function of
the coordinates of the edge midpoints, which varies the angle across the
plane; Kaplan [\[2\]](#ref2) used the second device to draw Islamic
designs in the manner of Huff’s parquet deformations, in which a pattern
changes gradually from one end of a strip to the other.

``` r
tsq <- archimedean_tiling("4.8.8", window = 5)
sweep_angles <- c(33.75, 45, 56.25, 67.5, 78.75)
sweep_reg <- lapply(sweep_angles, function(th) star_regions(hankin(tsq, angle = th)))
strip <- archimedean_tiling("4.8.8", window = c(-15, 15, -3.5, 3.5))
ramp <- function(x, y) 22 + 60 * (x + 15) / 30
deformed <- hankin(strip, angle = ramp)
bad_tiles <- which(deformed$meta$unmatched_by_tile > 0)
bad_x <- vapply(bad_tiles, function(k) mean(strip$coords$x[strip$coords$id == k]), 0)
bad_range <- unlist(lapply(bad_tiles, function(k) {
  w <- strip$coords[strip$coords$id == k, ]
  ramp((w$x + w$x[c(2:nrow(w), 1)]) / 2, 0)
}))
named <- hankin(tsq, angle = c(octagon = 67.5, square = 60))
```

``` r
lim <- c(-2.5, 2.5, -2.5, 2.5)
wrap_plots(lapply(seq_along(sweep_angles), function(k)
  region_plot(sweep_reg[[k]], paste0(sweep_angles[k], " degrees"), lim)), nrow = 1) +
  plot_annotation(caption = wrap90(paste0(
    "star_regions() of hankin() on the tiling 4.8.8 with unit edge, coloured by type of region; the angles are ",
    "multiples of 180/16 = 11.25 degrees.")), theme = caption_theme)
```

![Regions of the truncated square tiling at five contact
angles](figure/star-patterns/sweep-figure-1.png)

Regions of the truncated square tiling at five contact angles

``` r
ggplot() +
  geom_segment(data = deformed$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy,
               linewidth = 0.45, lineend = "round") +
  coord_equal(xlim = c(-14, 14), ylim = c(-3, 3), expand = FALSE) + art +
  labs(caption = wrap90(paste0(
    "hankin() on a strip of the tiling 4.8.8 with the contact angle 22 + 60 (x + 15)/30 degrees at the edge midpoint ",
    "(x, y), from 24 degrees at the left edge of the frame to 80 degrees at the right; the ",
    deformed$meta$unmatched, " unpaired rays lie in the ", length(bad_tiles), " octagons cut by the left edge of the frame."))) +
  caption_theme
```

![A contact angle that grows from left to
right](figure/star-patterns/deformation-figure-1.png)

A contact angle that grows from left to right

In the strip, every edge midpoint receives the angle that the function
gives at its coordinates, so that the two tiles on the sides of an edge
use the same angle and the lines still cross at the contact points in an
X; 12 rays of the strip are left unpaired, all in 3 octagons centred at
\\x = -14.86\\, at the left end of the strip, whose edges receive angles
from 19.9 to 24.7 degrees, on both sides of the threshold of the
octagon, and the tiling with \\67.5^\circ\\ in the octagons and
\\60^\circ\\ in the squares leaves 0 unpaired. A tile whose edges
receive different angles is no longer symmetric under the rotations of
its polygon, so the closed forms of the previous section hold only where
the angle is constant.

  

## 6 Two-point patterns

When \\\delta \> 0\\ the two rays of an edge start at the two points \\m
\mp (\delta/2)u\\, each leaning toward the far vertex, so that they
cross just inside the tile, at the height \\(\delta/2)\tan\theta\\ above
the midpoint, and run on. They are never paired with each other: with
\\\delta = 0\\ they leave the same point and diverge, and with \\\delta
\> 0\\ their crossing would cost only \\\delta/\cos\theta\\ and would
replace every motif by small triangles on the edges, so
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
pairs only rays from different edges. Across an edge, the ray of one
tile and the ray of its neighbour that start at the same contact point
form a V whose arms make the angle \\2\theta\\ with each other, so that
the X of the classical pattern opens into two chevrons a distance
\\\delta\\ apart; these are the two-point patterns of Bonner
[\[4\]](#ref4).

``` r
hex_small <- archimedean_tiling("6.6.6", window = 4)
deltas <- c(0, 0.15, 0.3)
tp <- lapply(deltas, function(d) hankin(hex_small, angle = 60, delta = d))
tp_reg <- lapply(tp, star_regions)
tp_group <- vapply(deltas, function(d)
  identify_symmetry(star_regions(hankin(archimedean_tiling("6.6.6", window = 8), angle = 60, delta = d)))$group, "")
# Segment lengths of the motif of a hexagon with unit edge.
l60 <- (1 / (2 * sin(pi / 6))) * sin(pi / 6) * cos(pi / 6) / cos(60 * d2r - pi / 6)
tp_len <- vapply(seq_along(deltas), function(k) {
  s <- tp[[k]]$segments
  max(abs(seg_len(s) - (1 + deltas[k]) * l60))
}, 0)
tp_start <- vapply(tp[-1], function(p) max(table(paste(round(p$segments$x, 7), round(p$segments$y, 7)))), 0)
# Sides of the quadrilaterals between the two chevrons of an edge.
rh_sides <- with(tp_reg[[2]], {
  q <- tiles$id[tiles$type == "quadrilateral"]
  unlist(lapply(q, function(k) { z <- complex(real = coords$x[coords$id == k], imaginary = coords$y[coords$id == k])
                                 Mod(c(z[-1], z[1]) - z) }))
})
rh_expect <- (deltas[2] / 2) / cos(60 * d2r)
```

``` r
lim <- c(-2.6, 2.6, -2.2, 2.2)
wrap_plots(lapply(seq_along(deltas), function(k)
  region_plot(tp_reg[[k]], paste0("Separation ", deltas[k]), lim)), nrow = 1) +
  plot_annotation(caption = wrap90(paste0(
    "star_regions() of hankin(angle = 60, delta) on the hexagonal tiling with unit edge; with delta > 0 every ",
    "contact point is the corner of a V, and the two chevrons of an edge enclose a small rhombus.")),
    theme = caption_theme)
```

![Two-point patterns on the hexagonal tiling at 60
degrees](figure/star-patterns/two-point-figure-1.png)

Two-point patterns on the hexagonal tiling at 60 degrees

The segments of the three patterns have the length \\(1 +
\delta)\\\ell(60^\circ)\\ of a hexagon with unit edge to \\1.4 \times
10^{-15}\\; with \\\delta \> 0\\ at most 2 segments start at any contact
point, one in each of the two tiles that share it, and the regions of a
larger patch are read as p6m for each of the three separations, as is
the substrate. The regions of the two-point pattern with \\\delta =
0.15\\ are 6-pointed stars, concave dodecagons and quadrilaterals, and
the quadrilaterals between the two chevrons of an edge are rhombi whose
sides equal \\(\delta/2)/\cos\theta\\ to \\1.1 \times 10^{-15}\\.

  

## 7 Regions and their symmetry

The segments of a pattern, split at their crossings, form a planar
graph, and
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
traces its bounded faces by half-edges, sorting the outgoing half-edges
at every node by angle and following from each half-edge the next one
clockwise at its end [\[7\]](#ref7); a face with \\2k\\ corners that
alternate between convex and reflex is named a \\k\\-pointed star. A
region that touches the boundary of the patch at a contact point would
be cut differently by the rays of the missing neighbour, and with
`complete = TRUE` it is dropped.

The construction commutes with the isometries of the substrate. An
isometry \\g\\ that maps the tiling onto itself maps edges to edges and
midpoints to midpoints, and since the two rays of an edge are mirror
images in its perpendicular bisector it maps the set of rays of a tile
onto the set of rays of the image tile, with the same costs and the same
answers to the test of inclusion; if no two pairs of equal cost share a
ray, the greedy pairing is a function of the costs alone, so \\g\\ maps
the pattern onto itself, and the symmetry group of the pattern contains
the group of the substrate. It may be larger, and the table below
compares the two groups, identified with
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
on patches of window 11, for the eleven Archimedean tilings at the
angles listed in the table.

``` r
std_angle <- c("3.3.3.3.3.3" = 72, "4.4.4.4" = 67.5, "6.6.6" = 60, "3.3.3.3.6" = 60, "3.3.3.4.4" = 60,
               "3.3.4.3.4" = 60, "3.4.6.4" = 60, "3.6.3.6" = 60, "3.12.12" = 72, "4.6.12" = 72, "4.8.8" = 67.5)
census <- do.call(rbind, lapply(names(std_angle), function(cf) {
  t <- archimedean_tiling(cf, window = 11)
  h <- hankin(t, angle = std_angle[[cf]])
  r <- star_regions(h)
  data.frame(config = cf, angle = std_angle[[cf]], unmatched = h$meta$unmatched,
             types = paste(names(sort(table(r$tiles$type), decreasing = TRUE)), collapse = ", "),
             pattern = identify_symmetry(r)$group, substrate = identify_symmetry(t)$group,
             stringsAsFactors = FALSE)
}))
census_pat <- lapply(names(std_angle), function(cf)
  hankin(archimedean_tiling(cf, window = 3.4), angle = std_angle[[cf]]))
```

``` r
knitr::kable(census[, c("config", "angle", "types", "pattern", "substrate")],
             col.names = c("Substrate", "Angle (degrees)", "Regions", "Group of the regions", "Group of the substrate"),
             caption = "Regions of the star patterns on the Archimedean tilings and their symmetry groups",
             align = "lrlll")
```

| Substrate   | Angle (degrees) | Regions                                                  | Group of the regions | Group of the substrate |
|:------------|----------------:|:---------------------------------------------------------|:---------------------|:-----------------------|
| 3.3.3.3.3.3 |            72.0 | 3-pointed star, dodecagon                                | p6m                  | p6m                    |
| 4.4.4.4     |            67.5 | 4-pointed star, octagon                                  | p4m                  | p4m                    |
| 6.6.6       |            60.0 | hexagon, 6-pointed star                                  | p6m                  | p6m                    |
| 3.3.3.3.6   |            60.0 | triangle, hexagon, 6-pointed star                        | p6                   | p6                     |
| 3.3.3.4.4   |            60.0 | triangle, heptagon, 4-pointed star                       | cmm                  | cmm                    |
| 3.3.4.3.4   |            60.0 | triangle, heptagon, 4-pointed star                       | p4g                  | p4g                    |
| 3.4.6.4     |            60.0 | heptagon, 4-pointed star, triangle, 6-pointed star       | p6m                  | p6m                    |
| 3.6.3.6     |            60.0 | hexagon, triangle, 6-pointed star                        | p6m                  | p6m                    |
| 3.12.12     |            72.0 | hexagon, 3-pointed star, 12-pointed star                 | p6m                  | p6m                    |
| 4.6.12      |            72.0 | hexagon, 4-pointed star, 6-pointed star, 12-pointed star | p6m                  | p6m                    |
| 4.8.8       |            67.5 | hexagon, 4-pointed star, 8-pointed star                  | p4m                  | p4m                    |

Regions of the star patterns on the Archimedean tilings and their
symmetry groups

``` r
cols <- c(triangle = "#C98F7E", square = "#A9BFD8", hexagon = "#E3C77A", octagon = "#7FA38A", dodecagon = "#B9A6C9")
lim <- c(-2.6, 2.6, -2.6, 2.6)
panels <- lapply(seq_along(census_pat), function(k) {
  p <- census_pat[[k]]
  co <- p$tiling$coords
  co$type <- p$tiling$tiles$type[co$id]
  ggplot() +
    geom_polygon(data = co, aes(x, y, group = id, fill = type), colour = "white", linewidth = 0.3, alpha = 0.55) +
    geom_segment(data = p$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.55,
                 lineend = "round") +
    scale_fill_manual(values = cols) +
    coord_equal(xlim = lim[1:2], ylim = lim[3:4], expand = FALSE) + art +
    labs(title = paste0(names(std_angle)[k], ", ", std_angle[[k]], " degrees"))
})
wrap_plots(panels, ncol = 4) + plot_annotation(caption = wrap90(paste0(
  "hankin() on the Archimedean tilings with unit edge at the contact angles of the table; tiles coloured by ",
  "number of sides.")), theme = caption_theme)
```

![Star patterns on the eleven Archimedean
tilings](figure/star-patterns/substrates-figure-1.png)

Star patterns on the eleven Archimedean tilings

In all eleven cases the regions have the group of their substrate, and
no ray is left unpaired. The size of the patch matters for the
identification and not for the pattern: on the truncated trihexagonal
tiling \\4.6.12\\, whose cell has a side of \\3 + \sqrt{3}\\, patches of
window 7 and 9 are read as the finite or trivial groups that the article
on symmetry detection describes for patches below the size threshold,
both for the substrate and for the regions, whereas window 11 gives
\\p6m\\ for both.

  

## 8 Irregular and aperiodic substrates

On tiles that are not regular the rays toward a common vertex no longer
meet on its bisector, and when the edges of a tile differ in length, or
a corner is obtuse, the meeting point of the cheapest pair may lie
outside the tile; with `inside = TRUE` such a pair is rejected, and if
no admissible partner remains the ray is left unpaired, which
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
reports in `meta$unmatched` and, tile by tile, in
`meta$unmatched_by_tile`. The table below measures the effect on the
Laves tilings.

``` r
lav_angles <- c(30, 45, 60, 72)
lav <- do.call(rbind, lapply(tb$config, function(cf) {
  t <- laves_tiling(cf, window = 5)
  nr <- 2 * nrow(t$coords)
  share <- vapply(lav_angles, function(th) 100 * hankin(t, angle = th)$meta$unmatched / nr, 0)
  free <- vapply(lav_angles, function(th) hankin(t, angle = th, inside = FALSE)$meta$unmatched, 0)
  data.frame(dual = tb$dual[tb$config == cf], t(round(share, 1)), free = sum(free))
}))
cairo <- hankin(laves_tiling("3.3.4.3.4", window = 4), angle = 60)
tetra <- laves_tiling("4.8.8", window = 3)
tetra_45 <- hankin(tetra, angle = 45)
tetra_45_free <- hankin(tetra, angle = 45, inside = FALSE)
tetra_in <- hankin(tetra, angle = 60)
tetra_out <- hankin(tetra, angle = 60, inside = FALSE)
# Meeting points of the free pairing that lie outside their own tile.
outside <- with(tetra_out$segments, vapply(seq_along(tile), function(i) {
  w <- tetra$coords[tetra$coords$id == tile[i], ]
  !inside_poly(xend[i], yend[i], w$x, w$y)
}, logical(1)))
per_tile_45 <- table(tetra_45$meta$unmatched_by_tile)
```

``` r
knitr::kable(lav, col.names = c("Laves tiling", paste0(lav_angles, " degrees"), "Unpaired rays with inside = FALSE, four angles"),
             caption = "Percentage of rays left unpaired on the Laves tilings, by contact angle", align = "lrrrrr")
```

| Laves tiling           | 30 degrees | 45 degrees | 60 degrees | 72 degrees | Unpaired rays with inside = FALSE, four angles |
|:-----------------------|-----------:|-----------:|-----------:|-----------:|-----------------------------------------------:|
| Hexagonal              |        0.0 |        0.0 |        0.0 |        0.0 |                                              0 |
| Square                 |        0.0 |        0.0 |        0.0 |        0.0 |                                              0 |
| Triangular             |        0.0 |        0.0 |        0.0 |        0.0 |                                              0 |
| Floret pentagonal      |       40.0 |        0.0 |        0.0 |        0.0 |                                            520 |
| Prismatic pentagonal   |       40.0 |       40.0 |        0.0 |        0.0 |                                            504 |
| Cairo pentagonal       |        0.0 |        0.0 |        0.0 |        0.0 |                                              0 |
| Deltoidal trihexagonal |       50.0 |       50.0 |       25.0 |        0.0 |                                            936 |
| Rhombille              |        0.0 |        0.0 |        0.0 |        0.0 |                                              0 |
| Triakis triangular     |       66.7 |       33.3 |      100.0 |      100.0 |                                            876 |
| Kisrhombille           |       66.7 |       12.0 |       66.7 |       33.3 |                                            250 |
| Tetrakis square        |        0.0 |       66.7 |       33.3 |       33.3 |                                            392 |

Percentage of rays left unpaired on the Laves tilings, by contact angle

``` r
flag_panel <- function(p, ttl, lim) {
  co <- p$tiling$coords
  co$bad <- p$meta$unmatched_by_tile[co$id] > 0
  ggplot() +
    geom_polygon(data = co, aes(x, y, group = id, fill = bad), colour = "grey60", linewidth = 0.25) +
    scale_fill_manual(values = c(`FALSE` = "#E8D9B5", `TRUE` = "#C98F7E")) +
    geom_segment(data = p$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.55,
                 lineend = "round") +
    coord_equal(xlim = lim[1:2], ylim = lim[3:4], expand = FALSE) + art + labs(title = ttl)
}
lim <- c(-2.4, 2.4, -2.4, 2.4)
(flag_panel(cairo, "Cairo pentagonal, 60 degrees", lim) |
   flag_panel(tetra_in, "Tetrakis square, 60 degrees", lim) |
   flag_panel(tetra_out, "Tetrakis square, 60 degrees, inside = FALSE", lim)) +
  plot_annotation(caption = wrap90(paste0(
    "hankin() on two Laves tilings; tiles with unpaired rays in red. Without the test of inclusion every ray of the ",
    "tetrakis square tiling at 60 degrees is paired, and ", sum(outside), " of the ", length(outside), " segments ",
    "end outside their own tile.")), theme = caption_theme)
```

![Star patterns on two Laves
tilings](figure/star-patterns/laves-figure-1.png)

Star patterns on two Laves tilings

Of the eleven duals, the hexagonal, square, triangular, Cairo pentagonal
and rhombille tilings pair every ray at the four angles of the table,
and the triakis triangular tiling, whose tiles are obtuse triangles,
leaves at least 33.3 per cent of its rays unpaired at every angle. The
tiles of the tetrakis square tiling are right isosceles triangles, and
at \\45^\circ\\ the failure is geometric: the two rays that lean toward
the right angle lie on the midline parallel to the hypotenuse and pair
as collinear rays, whereas the ray from the hypotenuse that leans toward
an acute corner runs perpendicular to the leg onto its contact point,
and the ray from the leg that leans toward the same corner leaves the
triangle through the hypotenuse, so that every triangle of the patch
keeps four of its six rays unpaired, 200 in all, and 200 without the
test of inclusion. At \\60^\circ\\ the failure comes from the test
itself: 100 of the 300 rays stay unpaired with `inside = TRUE`, and 0
with `inside = FALSE`, at the price of 100 segments that end outside
their own tile. Kaplan and Salesin [\[3\]](#ref3) treat the irregular
polygons of a tiling by inferring their motifs from the rays that enter
them, a construction that
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
does not implement.

The method needs no lattice, and on the rhombs of a Penrose tiling it
gives patterns with the local rules of the substrate and no period. The
tiling below, five generations of deflation from the default seed of
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
ten thin half-rhombs around a point, has the dihedral group \\D_5\\ of
order 10, and so do the regions of its star pattern.

``` r
pen <- penrose_tiling("P3", generations = 5)
pen_pat <- hankin(pen, angle = 72)
pen_reg <- star_regions(pen_pat)
pen_group <- c(identify_symmetry(pen)$group, identify_symmetry(pen_reg)$group)
```

``` r
ext <- max(abs(range(pen$coords$x)), abs(range(pen$coords$y)))
region_plot(pen_reg, NULL, line = navy) +
  labs(caption = wrap90(paste0(
    "star_regions() of hankin(angle = 72) on penrose_tiling(\"P3\", generations = 5): ",
    format(nrow(pen_pat$segments), big.mark = ","), " segments, ", format(nrow(pen_reg$tiles), big.mark = ","),
    " complete regions, ", pen_pat$meta$unmatched, " unpaired rays; the tiling and the regions are read as ",
    pen_group[1], " and ", pen_group[2], ".")))
```

![Star pattern on a Penrose rhomb tiling at 72
degrees](figure/star-patterns/penrose-figure-1.png)

Star pattern on a Penrose rhomb tiling at 72 degrees

The pattern has 3,040 segments and 0 unpaired rays, and
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
reads the tiling as D5 and its regions as D5; the regions take 6 shapes,
concave quadrilateral, triangle, octagon, decagon, concave 18-gon,
concave 14-gon.

  

## 9 Limits of the implementation

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
implements the classical construction with straight rays, one contact
angle per edge midpoint, the greedy pairing of Kaplan and the collinear
variant. Rays that find no admissible partner are reported and not
extended, so the inference of motifs in irregular polygons of Kaplan and
Salesin [\[3\]](#ref3) and the hand adjustments of historical designs
are outside its scope, and the region traced by
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
near the boundary of a patch is dropped when the missing neighbour could
cut it. The equality of the groups in the table is checked for the
eleven Archimedean tilings at the stated angles; the argument of the
previous section guarantees only the inclusion of the group of the
substrate, and only when no two pairs of equal cost share a ray. The
decorations of the girih tiles, which extend the decagon lines beyond
their first crossing, are produced by
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md),
and the over and under crossings of the strands by
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
the subjects of two other articles.

``` r
t <- archimedean_tiling("4.8.8", window = 5)               # A substrate; laves_tiling() for the duals.
p <- hankin(t, angle = 67.5)                               # The star pattern, a star_pattern.
summary(p)
plot(p, mode = "math", fill = "type", palette = "zellige")
r <- star_regions(p)                                       # Its regions, a tiling.
identify_symmetry(r)
hankin(t, angle = c(octagon = 67.5, square = 60))          # One angle per type of tile.
hankin(t, angle = function(x, y) 40 + 3 * x)               # An angle that varies across the plane.
hankin(t, angle = 45, delta = 0.3)                         # A two-point pattern.
hankin(t, angle = 67.5, pairing = "collinear")             # Collinear rays paired first.
```

  

## References

**\[1\]** Hankin, E. H. (1925). *The Drawing of Geometric Patterns in
Saracenic Art*. Memoirs of the Archaeological Survey of India, 15.
Government of India Central Publication Branch, Calcutta.

**\[2\]** Kaplan, C. S. (2005). Islamic star patterns from polygons in
contact. *Proceedings of Graphics Interface 2005*, 177-185.

**\[3\]** Kaplan, C. S. and Salesin, D. H. (2004). Islamic star patterns
in absolute geometry. *ACM Transactions on Graphics*, 23(2), 97-119.
[doi:10.1145/990002.990003](https://doi.org/10.1145/990002.990003)

**\[4\]** Bonner, J. (2017). *Islamic Geometric Patterns: Their
Historical Development and Traditional Methods of Construction*.
Springer, New York.
[doi:10.1007/978-1-4419-0217-7](https://doi.org/10.1007/978-1-4419-0217-7)

**\[5\]** Grünbaum, B. and Shephard, G. C. (1977). Tilings by regular
polygons. *Mathematics Magazine*, 50(5), 227-247.
[doi:10.1080/0025570X.1977.11976655](https://doi.org/10.1080/0025570X.1977.11976655)

**\[6\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[7\]** de Berg, M., Cheong, O., van Kreveld, M. and Overmars, M.
(2008). *Computational Geometry: Algorithms and Applications*, 3rd
edition. Springer, Berlin.
[doi:10.1007/978-3-540-77974-2](https://doi.org/10.1007/978-3-540-77974-2)
