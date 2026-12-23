# Interlaced strapwork

Strapwork, the *lacería* of Nasrid and Mudéjar ornament, draws the lines
of a star pattern as bands that pass alternately over and under one
another, so that a design of lines becomes a woven surface. Bonner
[\[1\]](#ref1) describes the convention and its history, and Grünbaum
and Shephard [\[2\]](#ref2) studied the interlace patterns of Islamic
and Moorish art; Kaplan [\[3\]](#ref3) constructs the star patterns of
polygons in contact on which the interlace of this article is built.
This article builds interlace with
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
on the patterns of
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
the subject of the article on star patterns, proves the existence of the
alternation and the form of the symmetry group of an interlace, and
checks both against the implementation on the eleven Archimedean
substrates, two variants of the method and a Penrose tiling.

  

## 1 Strands and crossings

A star pattern is a set of segments, and
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
joins them into strands, maximal chains of segments that continue each
other. Two segments continue each other in three situations: at the
meeting point of a path inside a tile, where the strand bends; at a
contact point shared by two tiles, where the two lines of the X are
straight, since the ray of one tile that leans toward one vertex of the
edge and the ray of the neighbour that leans toward the other vertex
make the same angle \\\theta\\ with the edge on opposite sides; and
through a crossing in the interior of a tile, where the two segments are
not split. At a node where four segment ends meet, the ends are paired
by straightness, so that each strand passes straight through the X; at a
node where two ends meet, they are joined when they belong to one path
of a tile or come from two tiles. A crossing is either such a node of
degree four or a proper intersection of two segments inside a tile.

The segments, split at their crossings, form a plane graph whose
vertices are the crossings (degree four), the meeting points and the
contact points on the boundary of the patch, where the two rays of one
tile start (degree two), and, in a two-point pattern, the start points
on the boundary of the patch, which have no partner (degree one). Its
bounded faces are the regions of
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md).

Proposition 1 (count of regions). Let the segments of a pattern, split
at their crossings, form a connected plane graph whose vertices have
degree 1, 2 or 4, with \\c\\ vertices of degree 4 and \\k\\ of degree 1.
Then the graph has \\c + 1 - k/2\\ bounded faces.

*Proof.* Let \\b\\ be the number of vertices of degree 2, so that the
graph has \\V = c + b + k\\ vertices and, counting the ends of the
edges, \\E = (4c + 2b + k)/2\\ edges. Euler’s formula \\V - E + F = 2\\
for a connected plane graph, in which \\F\\ counts the unbounded face,
gives \\F - 1 = E - V + 1 = c - k/2 + 1\\. \\\square\\

The proposition gives a count of the regions that does not depend on how
they are traced, and the table below compares it with the regions
returned by `star_regions(complete = FALSE)`, which keeps the regions
near the boundary of the patch that the default drops. The patches are
those of the Archimedean tilings with unit edge at the contact angles of
the article on star patterns, window 6, with two variants on the same
window, the two-point pattern on the hexagonal tiling with \\\delta =
0.2\\ and the collinear pairing on the square tiling at \\45^\circ\\,
which draws a grid of straight lines, and a Penrose rhomb tiling of four
generations at \\72^\circ\\.

``` r
cases <- list(
  list(label = "3.3.3.3.3.3", tiling = archimedean_tiling("3.3.3.3.3.3", window = 6), angle = 72),
  list(label = "4.4.4.4", tiling = archimedean_tiling("4.4.4.4", window = 6), angle = 67.5),
  list(label = "6.6.6", tiling = archimedean_tiling("6.6.6", window = 6), angle = 60),
  list(label = "3.3.3.3.6", tiling = archimedean_tiling("3.3.3.3.6", window = 6), angle = 60),
  list(label = "3.3.3.4.4", tiling = archimedean_tiling("3.3.3.4.4", window = 6), angle = 60),
  list(label = "3.3.4.3.4", tiling = archimedean_tiling("3.3.4.3.4", window = 6), angle = 60),
  list(label = "3.4.6.4", tiling = archimedean_tiling("3.4.6.4", window = 6), angle = 60),
  list(label = "3.6.3.6", tiling = archimedean_tiling("3.6.3.6", window = 6), angle = 60),
  list(label = "3.12.12", tiling = archimedean_tiling("3.12.12", window = 6), angle = 72),
  list(label = "4.6.12", tiling = archimedean_tiling("4.6.12", window = 6), angle = 72),
  list(label = "4.8.8", tiling = archimedean_tiling("4.8.8", window = 6), angle = 67.5),
  list(label = "6.6.6, two-point", tiling = archimedean_tiling("6.6.6", window = 6), angle = 60, delta = 0.2),
  list(label = "4.4.4.4, collinear", tiling = archimedean_tiling("4.4.4.4", window = 6), angle = 45,
       pairing = "collinear"),
  list(label = "Penrose P3", tiling = penrose_tiling("P3", generations = 4), angle = 72, width = 0.004))
graph_stats <- function(p, il, r) {
  sc <- seg_complex(p); z0 <- sc$z0; z1 <- sc$z1; ns <- length(z0)
  kk <- key7(c(z0, z1)); deg <- table(kk)
  # Deviation from a straight continuation at the nodes of degree 4.
  dev <- vapply(names(deg)[deg == 4], function(k) {
    i <- which(kk == k); sg <- ((i - 1) %% ns) + 1
    out <- ifelse(i <= ns, z1[sg] - z0[sg], z0[sg] - z1[sg]); d <- out / Mod(out)
    min(vapply(list(c(1, 2, 3, 4), c(1, 3, 2, 4), c(1, 4, 2, 3)), function(pr)
      max(Mod(d[pr[1]] + d[pr[2]]), Mod(d[pr[3]] + d[pr[4]])), 0))
  }, 0)
  mids <- interior_midpoints(p$tiling)
  cz <- complex(real = il$crossings$x, imaginary = il$crossings$y)
  at_contact <- vapply(cz, function(c) min(Mod(mids - c)) < 1e-7, logical(1))
  data.frame(crossings = length(cz), contact = sum(at_contact), interior_edges = length(mids),
             loose = sum(deg == 1), max_degree = max(deg), regions = nrow(r$tiles),
             straight = if (length(dev)) max(2 * asin(pmin(1, dev / 2))) else NA_real_)
}
alt_violations <- function(il) {
  cr <- il$crossings
  ev <- data.frame(strand = c(cr$over, cr$under), pos = c(cr$s_over, cr$s_under),
                   over = rep(c(TRUE, FALSE), each = nrow(cr)))
  bad <- 0L
  for (q in unique(ev$strand)) {
    e <- ev[ev$strand == q, ]; e <- e[order(e$pos), ]; k <- nrow(e)
    if (k > 1) bad <- bad + sum(diff(e$over) == 0)
    if (k > 1 && il$strands$closed[q] && e$over[1] == e$over[k]) bad <- bad + 1L
  }
  bad
}
sector_test <- function(p, il, cl) {
  cr <- il$crossings; cz <- complex(real = cr$x, imaginary = cr$y)
  a <- Arg(cl$dU / cl$dO) %% pi
  sec <- shade(p, cz + 1e-3 * il$meta$width * cl$dO * exp(1i * a / 2)); sec[!cl$ok] <- NA
  ev <- data.frame(strand = c(cr$over, cr$under), s = c(sec, sec)); ev <- ev[!is.na(ev$s), ]
  sum(tapply(ev$s, ev$strand, function(v) length(unique(v)) > 1))
}
gap_error <- function(il, cl) {
  cr <- il$crossings; b <- il$bands; w <- il$meta$width; g <- il$meta$gap
  err <- c()
  for (e in which(cr$over != cr$under & cl$ok)) {
    c <- complex(real = cr$x[e], imaginary = cr$y[e])
    L <- (w + 2 * g) / max(abs(sin(Arg(cl$dU[e] / cl$dO[e]))), 0.2) + w
    v <- b[b$strand == cr$under[e], ]; z <- complex(real = v$x, imaginary = v$y)
    near <- Mod(z - c) < L
    if (any(near)) err <- c(err, min(abs(Im((z[near] - c) * Conj(cl$dO[e])))) - (w / 2 + g))
  }
  err
}
core <- do.call(rbind, lapply(cases, function(cs) {
  p <- hankin(cs$tiling, angle = cs$angle, delta = if (is.null(cs$delta)) 0 else cs$delta,
              pairing = if (is.null(cs$pairing)) "shortest" else cs$pairing)
  il <- interlace(p, width = cs$width)
  cl <- crossing_lines(p, il)
  ge <- gap_error(il, cl)
  cbind(label = cs$label, graph_stats(p, il, star_regions(p, complete = FALSE)),
        consistent = il$meta$consistent, violations = alt_violations(il), lines_read = sum(cl$ok),
        sector_mixed = sector_test(p, il, cl), gap_lo = min(ge), gap_hi = max(ge),
        unclear = il$meta$unclear, self = sum(il$crossings$over == il$crossings$under),
        strands = nrow(il$strands), closed = sum(il$strands$closed))
}))
euler_ok <- with(core, regions == crossings + 1 - loose / 2)
# Two-point pattern: each crossing joins the two rays that start on one edge, at delta / 2 from its midpoint.
t2 <- cases[[12]]$tiling
p2 <- hankin(t2, angle = 60, delta = 0.2)
il2 <- interlace(p2)
sc2 <- seg_complex(p2)
co2 <- t2$coords
E2 <- do.call(rbind, lapply(split(seq_len(nrow(co2)), co2$id), function(i) {
  z <- complex(real = co2$x[i], imaginary = co2$y[i]); data.frame(a = z, b = c(z[-1], z[1])) }))
mid2 <- unique(round((E2$a + E2$b) / 2, 7))
ek2 <- ifelse(key7(E2$a) < key7(E2$b), paste(key7(E2$a), key7(E2$b)), paste(key7(E2$b), key7(E2$a)))
boundary_edges <- sum(table(ek2) == 1)
cz2 <- complex(real = il2$crossings$x, imaginary = il2$crossings$y)
one_edge <- vapply(cz2, function(c) {
  tt <- Re((c - sc2$z0) * Conj(sc2$z1 - sc2$z0)) / Mod(sc2$z1 - sc2$z0)^2
  k <- which(Mod(sc2$z0 + pmin(pmax(tt, 0), 1) * (sc2$z1 - sc2$z0) - c) < 1e-9)
  if (length(k) != 2) return(FALSE)
  m <- vapply(k, function(j) which.min(Mod(mid2 - sc2$z0[j])), 0L)
  m[1] == m[2] && all(abs(vapply(k, function(j) min(Mod(mid2 - sc2$z0[j])), 0) - 0.1) < 1e-7)
}, NA)
arch_rows <- 1:11
tp <- core[12, ]; pen <- core[14, ]
```

``` r
knitr::kable(data.frame(Pattern = core$label, Crossings = core$crossings, `At contact points` = core$contact,
                        `Interior edges` = core$interior_edges, `Loose ends` = core$loose,
                        `Predicted regions` = core$crossings + 1 - core$loose / 2, `Traced regions` = core$regions,
                        check.names = FALSE),
             caption = "Crossings, loose ends and regions of fourteen patterns")
```

| Pattern            | Crossings | At contact points | Interior edges | Loose ends | Predicted regions | Traced regions |
|:-------------------|----------:|------------------:|---------------:|-----------:|------------------:|---------------:|
| 3.3.3.3.3.3        |       535 |               535 |            535 |          0 |               536 |            536 |
| 4.4.4.4            |       364 |               364 |            364 |          0 |               365 |            365 |
| 6.6.6              |       191 |               191 |            191 |          0 |               192 |            192 |
| 3.3.3.3.6          |       386 |               386 |            386 |          0 |               387 |            387 |
| 3.3.3.4.4          |       444 |               444 |            444 |          0 |               445 |            445 |
| 3.3.4.3.4          |       419 |               419 |            419 |          0 |               420 |            420 |
| 3.4.6.4            |       304 |               304 |            304 |          0 |               305 |            305 |
| 3.6.3.6            |       280 |               280 |            280 |          0 |               281 |            281 |
| 3.12.12            |       120 |               120 |            120 |          0 |               121 |            121 |
| 4.6.12             |       164 |               164 |            164 |          0 |               165 |            165 |
| 4.8.8              |       161 |               161 |            161 |          0 |               162 |            162 |
| 6.6.6, two-point   |       450 |                 0 |            191 |        136 |               383 |            383 |
| 4.4.4.4, collinear |       364 |               364 |            364 |          0 |               365 |            365 |
| Penrose P3         |       390 |               290 |            290 |          0 |               391 |            391 |

Crossings, loose ends and regions of fourteen patterns

The two counts agree on 14 of the 14 patterns, so every graph is
connected and
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
traces every bounded face. On the eleven Archimedean patterns the
crossings are exactly the contact points of the interior edges, one X
per edge, since the greedy motif of a regular polygon at these angles is
the outline of a star and never crosses itself, and at every node of
degree four the two lines continue each other; in every pattern of the
table the deviation from a straight continuation at a node of degree
four is at most \\4.4 \times 10^{-15}\\ radians. The Penrose pattern
adds 100 crossings inside the thin rhombs to its 290 contact points. In
the two-point pattern every crossing joins the two rays that start on
one edge, at distance \\\delta/2\\ on either side of its midpoint,
inside a tile that contains the edge, so that none lies on a contact
point and the 450 crossings are twice the 191 interior edges plus the 68
boundary edges, whose 136 start points are the loose ends.

  

## 2 Alternation of over and under

An interlace assigns to every crossing its upper strand, and it
alternates when, along every strand, the crossings sorted by arc length
are passed over and under in turn.
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
builds a graph with two vertices for every crossing, one for each strand
through it, joins the two vertices of a crossing, since the two strands
take opposite states, and joins the vertices of consecutive crossings
along every strand, the last and the first of a closed strand included;
an alternating assignment is a 2-colouring of this constraint graph,
found by breadth-first search. Such a colouring exists exactly when the
graph has no odd cycle, and the existence follows from a colouring of
the faces of the pattern.

Proposition 2 (checkerboard rule). Let the lines of a patch meet only in
transversal double points, and let every vertex of their graph have even
degree, the loose ends of a two-point pattern being joined in pairs
along the boundary edges on which they lie. Then the faces of the graph
admit a colouring in two colours, shaded and plain, in which two faces
that share an edge differ, and the rule that at every crossing the
strand above is the one whose line, turned counterclockwise onto the
other line, sweeps the shaded sectors, assigns over and under
alternately along every strand. On every connected component of the
constraint graph the alternating assignment is unique up to the exchange
of over and under.

*Proof.* A finite graph whose vertices have even degree is the union of
edge-disjoint simple cycles, and a closed curve in general position
crosses each of them, a Jordan curve, an even number of times; the
parity of the number of lines crossed by a path from a fixed point to a
point \\z\\ is therefore independent of the path, and colouring \\z\\ by
this parity gives faces across an edge opposite colours. At a crossing
the two pairs of opposite sectors have opposite colours, and turning
either line counterclockwise onto the other sweeps one pair, so exactly
one of the two lines sweeps the shaded pair and the rule is well
defined. Follow a strand in one direction. Between two consecutive
crossings the face on its left keeps one colour, through the bends at
the meeting points as well, and it changes at every crossing, where the
faces on the left before and after are separated by the other line. At a
crossing \\x\\, turning the line of the strand counterclockwise onto the
other line sweeps the sector ahead and to the left and the opposite
sector behind and to the right, which have the same colour, that of the
face on the left after \\x\\; the strand is above at \\x\\ exactly when
that face is shaded, and these colours alternate from one crossing to
the next. Every edge of the constraint graph forces opposite states on
its two vertices, so on a connected component the state of one vertex
determines all the others. \\\square\\

Two consequences can be checked on any interlace. A closed strand must
contain an even number of crossings, a crossing of the strand with
itself counted twice, and a periodic strand whose interlace is invariant
under its period must contain an even number of crossings per period,
since an odd number would exchange over and under at the translate of
every crossing. The rule of the proposition is tested on the fourteen
patterns from the outputs of
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
alone: at every crossing the line above is read from the bands, as the
line along which two probes at distance \\(w/2 + g/2)/\sin\alpha\\ from
the crossing, \\w\\ the band width, \\g\\ the gap and \\\alpha\\ the
crossing angle, both lie in the band of the strand above, the shading of
the sector swept by that line is the parity of the lines crossed from a
far reference point, and the sector colour must be constant along every
strand, which holds when the assignment of
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
equals the checkerboard rule up to one exchange on each connected
component.

``` r
knitr::kable(data.frame(Pattern = core$label, Strands = core$strands, Closed = core$closed,
                        Consistent = ifelse(core$consistent, "yes", "no"), `Alternation failures` = core$violations,
                        `Lines read` = core$lines_read, `Strands with two sector colours` = core$sector_mixed,
                        check.names = FALSE),
             caption = "Alternation and the checkerboard rule on fourteen patterns")
```

| Pattern            | Strands | Closed | Consistent | Alternation failures | Lines read | Strands with two sector colours |
|:-------------------|--------:|-------:|:-----------|---------------------:|-----------:|--------------------------------:|
| 3.3.3.3.3.3        |      55 |      0 | yes        |                    0 |        535 |                               0 |
| 4.4.4.4            |      56 |      0 | yes        |                    0 |        364 |                               0 |
| 6.6.6              |      68 |      0 | yes        |                    0 |        191 |                               0 |
| 3.3.3.3.6          |      62 |      0 | yes        |                    0 |        386 |                               0 |
| 3.3.3.4.4          |      55 |      0 | yes        |                    0 |        444 |                               0 |
| 3.3.4.3.4          |      61 |      0 | yes        |                    0 |        419 |                               0 |
| 3.4.6.4            |      77 |      0 | yes        |                    0 |        304 |                               0 |
| 3.6.3.6            |     100 |     30 | yes        |                    0 |        280 |                               0 |
| 3.12.12            |      84 |      0 | yes        |                    0 |        120 |                               0 |
| 4.6.12             |      90 |      0 | yes        |                    0 |        164 |                               0 |
| 4.8.8              |      62 |      0 | yes        |                    0 |        161 |                               0 |
| 6.6.6, two-point   |     185 |    117 | yes        |                    0 |        450 |                               0 |
| 4.4.4.4, collinear |      56 |      0 | yes        |                    0 |        364 |                               0 |
| Penrose P3         |      62 |      2 | yes        |                    0 |        390 |                               0 |

Alternation and the checkerboard rule on fourteen patterns

The constraint graph is bipartite on 14 of the 14 patterns, the
alternation read again from the arc lengths of the crossings fails 0
times, the line above is read from the bands at every crossing, and 0
strands meet sectors of both colours; the assignment of
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
is the checkerboard rule. On the Penrose patch 60 crossings join a
strand to itself, and the probes separate its two passes there as well.

``` r
p8 <- hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)
il8 <- interlace(p8, width = 0.12)
r8 <- star_regions(p8, complete = FALSE)
r8_shade <- shade(p8, inner_points(r8))
cl8 <- crossing_lines(p8, il8)
crz <- complex(real = il8$crossings$x, imaginary = il8$crossings$y)
swept <- unique(shade(p8, (crz + 1e-4 * cl8$dO * exp(1i * (Arg(cl8$dU / cl8$dO) %% pi) / 2))[cl8$ok]))
```

``` r
lim8 <- c(-2.6, 2.6, -2.6, 2.6)
seg8 <- p8$segments
ticks <- data.frame(x = Re(crz - 0.16 * cl8$dO), y = Im(crz - 0.16 * cl8$dO),
                    xend = Re(crz + 0.16 * cl8$dO), yend = Im(crz + 0.16 * cl8$dO))
sh_cols <- c("0" = "#E8D9B5", "1" = "#C98F7E")
g1 <- ggplot() +
  geom_polygon(data = p8$tiling$coords, aes(x, y, group = id), fill = NA, colour = "grey70", linewidth = 0.25) +
  geom_segment(data = seg8, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.5) +
  geom_point(data = il8$crossings, aes(x, y), colour = red, size = 1) +
  frame(lim8) + art + labs(title = "Lines and crossings")
g2 <- ggplot() +
  geom_polygon(data = region_df(r8, sh_cols[as.character(r8_shade)]), aes(x, y, group = id, fill = I(col)), colour = NA) +
  geom_segment(data = seg8, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.35) +
  geom_segment(data = ticks, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 1.6) +
  frame(lim8) + art + labs(title = "Shading and lines above")
g3 <- ggplot() +
  geom_polygon(data = region_df(r8, sh_cols[as.character(r8_shade)]), aes(x, y, group = id, fill = I(col)), colour = NA) +
  band_layer(il8) + frame(lim8) + art + ground + labs(title = "Bands")
(g1 | g2 | g3) + plot_annotation(caption = wrap90(paste0(
  "hankin(angle = 67.5) on the tiling 4.8.8 with unit edge and interlace(width = 0.12). Middle: faces coloured by ",
  "the parity of the lines crossed from a far point, with a thick stroke along the line above at every crossing, ",
  "the line that sweeps the ", if (identical(swept, 1L)) "red" else if (identical(swept, 0L)) "pale" else "shaded",
  " sectors when turned counterclockwise.")), theme = caption_theme)
```

![Lines, checkerboard colouring and interlace of one
pattern](figure/interlace/checkerboard-figure-1.png)

Lines, checkerboard colouring and interlace of one pattern

  

## 3 Bands and gaps

Each strand is offset with `polyclip` to a band of width \\w\\, by
default one twelfth of the median edge of the substrate, with mitred
joins at the bends. Where a strand passes under, the strip of half-width
\\w/2 + g\\ around the line above, \\g\\ the gap, by default \\w/3\\,
and of half-length \\L = (w/2 + g +
(w/2)\|\cos\alpha\|)\\\|\cos\alpha\|/\max(\sin\alpha, 0.2) +
(w/2)\sin\alpha + w/2\\ along it, \\\alpha\\ the crossing angle, is cut
from the band below; the first two terms bound the distance along the
line above of the points of the band below that lie within \\w/2 + g\\
of that line, and the last term is a margin,, so that a gap of width
\\g\\ separates the edge of the band above from the cut ends of the band
below. Where a strand crosses itself the strip also covers its own upper
pass, which is drawn again inside the strip from the piece of the strand
within the reach of the cut. Every crossing is then tested: the band
above must contain it and the band below must not, and the column
`clear` of the crossings and the count `meta$unclear` record the result.
In the fourteen patterns the distance from the line above to the nearest
vertex of the band below within distance \\L\\ of a crossing equals
\\w/2 + g\\ to within \\2 \times 10^{-8}\\, a few steps of the grid,
\\10^{-9}\\ times the extent of the patch, to which `polyclip` rounds
the coordinates, and 0 crossings are not clear.

``` r
ild <- interlace(p8, width = 0.2)
cld <- crossing_lines(p8, ild)
crd <- ild$crossings
k0 <- which.min(Mod(complex(real = crd$x, imaginary = crd$y) - complex(real = 0.5, imaginary = 1.2)) + 99 * !cld$ok)
c0 <- complex(real = crd$x[k0], imaginary = crd$y[k0])
hw <- ild$meta$width / 2; gg <- ild$meta$gap
# Orient the line above along the side on which its band runs straight, and the normal toward the
# half of the line below that is drawn.
u0 <- cld$dO[k0]
if (!in_band(ild$bands, Re(c0 + 0.6 * u0), Im(c0 + 0.6 * u0), crd$over[k0])) u0 <- -u0
du <- cld$dU[k0]; n0 <- 1i * u0
if (Im(du * Conj(u0)) < 0) du <- -du
sa <- Im(du * Conj(u0)); ca <- Re(du * Conj(u0))
# Width across the band above, away from the crossing; gap between its edge and the cut end below,
# on the centre line of the band below.
a1 <- c0 + 0.45 * u0
xg <- (hw + gg / 2) * ca / sa
P1 <- c0 + hw * n0 + xg * u0; P2 <- c0 + (hw + gg) * n0 + xg * u0
dims <- data.frame(x = Re(c(a1 - hw * n0, P1)), y = Im(c(a1 - hw * n0, P1)),
                   xend = Re(c(a1 + hw * n0, P2)), yend = Im(c(a1 + hw * n0, P2)))
# Labels on the ground: beyond the end of the width arrow, and inside the gap above its arrow.
lab_w <- a1 - (hw + 0.06) * n0
lab_g <- (P1 + P2) / 2 + 0.09 * u0 - 0.015 * n0
labs_d <- data.frame(x = Re(c(lab_w, lab_g)), y = Im(c(lab_w, lab_g)), lab = c("italic(w)", "italic(g)"))
limd <- c(Re(c0) - 1, Re(c0) + 1, Im(c0) - 0.75, Im(c0) + 0.75)
ggplot() +
  band_layer(ild, lw = 0.4) +
  geom_segment(data = p8$segments, aes(x = x, y = y, xend = xend, yend = yend), colour = navy, linewidth = 0.2,
               linetype = "dashed") +
  geom_segment(data = dims, aes(x = x, y = y, xend = xend, yend = yend), colour = gold, linewidth = 0.7,
               arrow = arrow(ends = "both", length = unit(0.04, "inches"), type = "closed")) +
  geom_label(data = labs_d, aes(x, y, label = lab), parse = TRUE, colour = gold, fill = blue, size = 5,
             label.size = 0, label.padding = unit(0.08, "lines")) +
  frame(limd) + art + ground +
  labs(caption = wrap90(paste0("interlace(width = 0.2) on the pattern of the previous figure, gap w/3: the band above, ",
                               "of width w, and the gap g between its edge and the cut ends of the band below; dashed, ",
                               "the lines of the pattern.")))
```

![Band width and gap at one
crossing](figure/interlace/detail-figure-1.png)

Band width and gap at one crossing

  

## 4 Strands of periodic patterns

On a periodic substrate every strand of the whole pattern is closed or
infinite, and an infinite strand that contains a crossing \\x\\ and its
translate \\x + T\\ by a lattice vector \\T\\, reached with the same
continuation, is invariant under \\T\\, because the strand through a
crossing in a given direction is determined by the pattern, which is
invariant under the lattice. The table below classifies the strands that
pass within \\\|t_1\| + \|t_2\|\\ of the centre of a patch of window 10,
\\t_1, t_2\\ the lattice vectors of the tiling: a closed strand by its
length and number of crossings, an infinite strand by the first crossing
along it that is a lattice translate of the crossing nearest the centre,
with the next two crossings and the arc length to the next crossing
translated alike, which gives its period \\T\\, the arc length per
period and the crossings per period.

``` r
strand_classes <- function(t, il) {
  t1 <- t$meta$t1; t2 <- t$meta$t2
  Mi <- solve(rbind(c(Re(t1), Re(t2)), c(Im(t1), Im(t2))))
  is_lat <- function(d) { ab <- Mi %*% c(Re(d), Im(d)); all(abs(ab - round(ab)) < 1e-7) && any(abs(ab) > 0.5) }
  cr <- il$crossings
  occ <- data.frame(strand = c(cr$over, cr$under), s = c(cr$s_over, cr$s_under),
                    z = rep(complex(real = cr$x, imaginary = cr$y), 2))
  rc <- Mod(t1) + Mod(t2)
  out <- list()
  for (q in unique(occ$strand)) {
    o <- occ[occ$strand == q, ]; o <- o[order(o$s), ]; n <- nrow(o)
    if (min(Mod(o$z)) > rc) next
    if (il$strands$closed[q]) {
      out[[length(out) + 1]] <- data.frame(kind = "closed", length = il$strands$length[q], period = NA_real_, crossings = n)
      next
    }
    i0 <- which.min(Mod(o$z))
    if (i0 + 2 > n - 2) next
    for (k in (i0 + 1):(n - 2)) {
      d <- o$z[k] - o$z[i0]
      if (is_lat(d) && Mod(o$z[k + 1] - o$z[i0 + 1] - d) < 1e-7 && Mod(o$z[k + 2] - o$z[i0 + 2] - d) < 1e-7 &&
          abs((o$s[k + 1] - o$s[k]) - (o$s[i0 + 1] - o$s[i0])) < 1e-7) {
        out[[length(out) + 1]] <- data.frame(kind = "infinite", length = o$s[k] - o$s[i0], period = Mod(d), crossings = k - i0)
        break
      }
    }
  }
  o <- do.call(rbind, out)
  o[!duplicated(data.frame(o$kind, round(o$length, 6), round(o$period, 6), o$crossings)), ]
}
arch <- data.frame(config = sapply(cases[arch_rows], `[[`, "label"), angle = sapply(cases[arch_rows], `[[`, "angle"))
periods <- do.call(rbind, lapply(seq_len(nrow(arch)), function(i) {
  t <- archimedean_tiling(arch$config[i], window = 10)
  cbind(config = arch$config[i], angle = arch$angle[i], strand_classes(t, interlace(hankin(t, angle = arch$angle[i]))))
}))
# Ray length l(theta) of a regular n-gon with unit edge.
ell <- function(n, th) { R <- 1 / (2 * sin(pi / n)); R * sin(pi / n) * cos(pi / n) / cos(th * pi / 180 - pi / n) }
reg <- data.frame(config = c("3.3.3.3.3.3", "4.4.4.4", "6.6.6"), n = c(3, 4, 6), angle = c(72, 67.5, 60),
                  period = c(1, sqrt(2), sqrt(3)))
reg$predicted <- 4 * ell(reg$n, reg$angle)
reg_err <- max(abs(periods$length[match(reg$config, periods$config)] - reg$predicted))
per_err <- max(abs(periods$period[match(reg$config, periods$config)] - reg$period))
```

``` r
knitr::kable(data.frame(Substrate = periods$config, `Angle (degrees)` = periods$angle, Strand = periods$kind,
                        `Length per period` = round(periods$length, 4), `Period |T|` = round(periods$period, 4),
                        `Crossings per period` = periods$crossings, check.names = FALSE),
             caption = "Classes of strands of the star patterns on the Archimedean tilings")
```

| Substrate   | Angle (degrees) | Strand   | Length per period | Period \|T\| | Crossings per period |
|:------------|----------------:|:---------|------------------:|-------------:|---------------------:|
| 3.3.3.3.3.3 |            72.0 | infinite |            1.0223 |       1.0000 |                    2 |
| 4.4.4.4     |            67.5 | infinite |            1.5307 |       1.4142 |                    2 |
| 6.6.6       |            60.0 | infinite |            2.0000 |       1.7321 |                    2 |
| 3.3.3.3.6   |            60.0 | infinite |            6.0000 |       5.2915 |                   10 |
| 3.3.3.4.4   |            60.0 | infinite |            2.4641 |       2.3942 |                    4 |
| 3.3.3.4.4   |            60.0 | infinite |            1.0000 |       1.0000 |                    2 |
| 3.3.4.3.4   |            60.0 | infinite |            5.9282 |       5.4641 |                   10 |
| 3.4.6.4     |            60.0 | infinite |            2.9641 |       2.7321 |                    4 |
| 3.6.3.6     |            60.0 | closed   |            9.0000 |           NA |                   12 |
| 3.12.12     |            72.0 | infinite |            8.1164 |       3.7321 |                    6 |
| 4.6.12      |            72.0 | infinite |            7.4649 |       4.7321 |                    6 |
| 4.8.8       |            67.5 | infinite |            6.7570 |       4.8284 |                    6 |

Classes of strands of the star patterns on the Archimedean tilings

Every class has an even number of crossings per period or per loop, as
the alternation of an interlace invariant under its translations
requires. On the three regular tilings a period of a strand consists of
four segments, two in each of two neighbouring tiles, so its length is
\\4\ell(\theta)\\, with \\\ell(\theta) =
R\sin(\pi/n)\cos(\pi/n)/\cos(\theta - \pi/n)\\ the ray length of a
regular \\n\\-gon with circumradius \\R\\, and the period is the edge 1,
the diagonal \\\sqrt 2\\ and the distance \\\sqrt 3\\ between hexagon
centres; the table matches these values to \\1.3 \times 10^{-15}\\. The
trihexagonal tiling \\3.6.3.6\\ at \\60^\circ\\ is the only substrate of
the table whose strands close, in loops of length 9 with 12 crossings,
and the tiling \\3.3.3.4.4\\ has two classes of infinite strands,
straight lines of period 1 along the rows of triangles and squares and
zigzags across them.

``` r
strand_cols <- c("#C9A227", "#C98F7E", "#7FA38A", "#A9BFD8", "#B9A6C9", "#D9B38C", "#8FB3B0", "#E8D9B5")
colour_strands <- function(il) {
  cr <- il$crossings
  occ <- data.frame(strand = c(cr$over, cr$under), s = c(cr$s_over, cr$s_under), z = rep(complex(real = cr$x, imaginary = cr$y), 2))
  fam <- vapply(seq_len(nrow(il$strands)), function(q) {
    o <- occ[occ$strand == q, ]
    if (il$strands$closed[q]) return(paste0("loop ", q))
    if (nrow(o) < 2) return("short")
    o <- o[order(o$s), ]
    a <- Arg(o$z[nrow(o)] - o$z[1]) %% pi
    straight <- all(abs(Im((o$z - o$z[1]) * Conj(exp(1i * a)))) < 1e-7)
    paste(if (straight) "line" else "zigzag", round(a / (pi / 12)) %% 12)
  }, "")
  lev <- unique(fam)
  il$bands$col <- strand_cols[(match(fam, lev)[il$bands$strand] - 1) %% length(strand_cols) + 1]
  il
}
panel <- function(cfg, th, lim, ttl) {
  p <- hankin(archimedean_tiling(cfg, window = 5), angle = th)
  ggplot() + band_layer(colour_strands(interlace(p, width = 0.14))) + frame(lim) + art + ground + labs(title = ttl)
}
(panel("3.6.3.6", 60, c(-3, 3, -3, 3), "3.6.3.6 at 60 degrees") |
   panel("3.3.3.4.4", 60, c(-3, 3, -3, 3), "3.3.3.4.4 at 60 degrees") |
   panel("4.8.8", 67.5, c(-3, 3, -3, 3), "4.8.8 at 67.5 degrees")) +
  plot_annotation(caption = wrap90(paste0(
    "interlace(width = 0.14) on hankin() of three Archimedean tilings with unit edge; closed strands in distinct ",
    "colours, open strands coloured by straightness and by the direction from their first to their last crossing.")),
    theme = caption_theme)
```

![Strands of three patterns](figure/interlace/strands-figure-1.png)

Strands of three patterns

  

## 5 Symmetry of an interlace

A symmetry of a star pattern maps its lines to lines and its crossings
to crossings, but it need not map the strand above at a crossing to the
strand above at the image. Let \\G\\ be the symmetry group of the
pattern and \\H \le G\\ the group of the interlace, the symmetries that
also preserve over and under.

Proposition 3 (group of an interlace). Let an alternating interlace have
a connected constraint graph, and let \\g \in G\\. Then \\g \in H\\ if
and only if \\g\\ preserves orientation and maps shaded faces to shaded
faces, or \\g\\ reverses orientation and exchanges the two colours.

*Proof.* By Proposition 2 the interlace is the checkerboard rule or its
exchange, and the exchange has the same symmetries, so it suffices to
treat the rule. Let \\x\\ be a crossing and \\A\\ the strand above at
\\x\\, whose line, turned counterclockwise onto the other line, sweeps
two shaded sectors. The map \\g\\ takes these sectors to the sectors
swept at \\g(x)\\ by the line of \\g(A)\\ turned counterclockwise when
\\g\\ preserves orientation, and turned clockwise, which sweeps the
other two sectors, when \\g\\ reverses it. In the first case \\g(A)\\ is
above at \\g(x)\\ exactly when \\g\\ preserves the shading, and in the
second exactly when \\g\\ exchanges the colours. \\\square\\

If every symmetry of the pattern preserves the shading, \\H\\ is the
orientation-preserving subgroup of \\G\\, of index 2 when \\G\\ contains
orientation-reversing elements. The table below identifies, with
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
the group \\G\\ of the regions, the index of the group of the regions
coloured by the shading in \\G\\, and the group \\H\\ of the regions
together with a thin rectangle along the line above at every crossing,
an object whose symmetries are those of the interlace; it then tests
Proposition 3 on every element of \\G\\ modulo the lattice and on the
two lattice generators, comparing the preservation of the rectangles
with the prediction from the shading.

``` r
interlace_symmetry <- function(p, il) {
  r <- star_regions(p); cl <- crossing_lines(p, il)
  cr <- il$crossings; cz <- complex(real = cr$x, imaginary = cr$y)
  co <- r$coords
  polys <- lapply(r$tiles$id, function(f) { w <- co[co$id == f, ]; complex(real = w$x, imaginary = w$y) })
  inner <- inner_points(r)
  colr <- shade(p, inner)
  G <- identify_symmetry(r)
  Kt <- r; Kt$tiles$colour <- colr
  K <- identify_symmetry(Kt, colour = TRUE)
  ok <- which(cl$ok)
  rects <- lapply(ok, function(e) { u <- cl$dO[e]; v <- 1i * u
    z <- cz[e] + c(-0.12 * u - 0.025 * v, 0.12 * u - 0.025 * v, 0.12 * u + 0.025 * v, -0.12 * u + 0.025 * v)
    cbind(Re(z), Im(z)) })
  H <- identify_symmetry(tiling(c(lapply(polys, function(z) cbind(Re(z), Im(z))), rects),
                                type = c(r$tiles$type, rep("over", length(rects)))))
  els <- G$elements
  if (!is.null(G$lattice)) els <- c(els, lapply(G$lattice, function(t) list(a = 1 + 0i, b = t, rev = FALSE)))
  app <- function(g, z) if (g$rev) g$a * Conj(z) + g$b else g$a * z + g$b
  cen <- mean(complex(real = co$x, imaginary = co$y)); Rs <- 0.45 * min(diff(range(co$x)), diff(range(co$y)))
  region_of <- function(pt) {
    for (i in seq_along(polys)) if (inside_poly(Re(pt), Im(pt), Re(polys[[i]]), Im(polys[[i]]))) return(i)
    NA
  }
  agree <- 0L; tested <- 0L
  for (g in els) {
    keep_i <- c()
    for (e in ok[Mod(cz[ok] - cen) < Rs]) {
      w <- app(g, cz[e]); j <- which.min(Mod(cz - w))
      if (Mod(cz[j] - w) > 1e-6 || !cl$ok[j]) next
      dd <- if (g$rev) g$a * Conj(cl$dO[e]) else g$a * cl$dO[e]
      keep_i <- c(keep_i, abs(Im(dd * Conj(cl$dO[j]))) < 1e-6)
    }
    keep_c <- c()
    for (i in utils::head(which(Mod(inner - cen) < Rs), 30)) {
      k <- region_of(app(g, inner[i])); if (!is.na(k)) keep_c <- c(keep_c, colr[k] == colr[i])
    }
    if (!length(keep_i) || !length(keep_c) || !(all(keep_i) || !any(keep_i)) || !(all(keep_c) || !any(keep_c))) next
    tested <- tested + 1L
    agree <- agree + ((if (g$rev) !all(keep_c) else all(keep_c)) == all(keep_i))
  }
  # Region types of a single colour, stars and triangles against the other polygons.
  mono <- all(tapply(colr, r$tiles$type, function(v) length(unique(v)) == 1))
  starry <- grepl("star|triangle", r$tiles$type)
  split <- length(unique(colr[starry])) == 1 && length(unique(colr[!starry])) == 1 && colr[starry][1] != colr[!starry][1]
  data.frame(G = G$group, index = K$index, H = H$group, agree = agree, tested = tested, mono = mono, split = split)
}
sym_cases <- list(list("3.3.3.3.3.3", 72, 7), list("4.4.4.4", 67.5, 7), list("6.6.6", 60, 7), list("3.3.3.3.6", 60, 7),
                  list("3.3.3.4.4", 60, 7), list("3.3.4.3.4", 60, 7), list("3.4.6.4", 60, 7), list("3.6.3.6", 60, 7),
                  list("3.12.12", 72, 9), list("4.6.12", 72, 11), list("4.8.8", 67.5, 11))
sym <- do.call(rbind, lapply(sym_cases, function(cs) {
  p <- hankin(archimedean_tiling(cs[[1]], window = cs[[3]]), angle = cs[[2]])
  cbind(pattern = paste0(cs[[1]], " at ", cs[[2]], " degrees"), interlace_symmetry(p, interlace(p)))
}))
pw <- hankin(archimedean_tiling("4.4.4.4", window = 7), angle = 45, pairing = "collinear")
sym <- rbind(sym, cbind(pattern = "4.4.4.4 at 45 degrees, collinear", interlace_symmetry(pw, interlace(pw))))
```

``` r
knitr::kable(data.frame(Pattern = sym$pattern, `Group of the pattern` = sym$G, `Index of the shading` = sym$index,
                        `Group of the interlace` = sym$H, `Elements agreeing with Proposition 3` =
                          paste(sym$agree, "of", sym$tested), check.names = FALSE),
             caption = "Symmetry groups of the patterns and of their interlaces")
```

| Pattern                          | Group of the pattern | Index of the shading | Group of the interlace | Elements agreeing with Proposition 3 |
|:---------------------------------|:---------------------|---------------------:|:-----------------------|:-------------------------------------|
| 3.3.3.3.3.3 at 72 degrees        | p6m                  |                    1 | p6                     | 14 of 14                             |
| 4.4.4.4 at 67.5 degrees          | p4m                  |                    1 | p4                     | 10 of 10                             |
| 6.6.6 at 60 degrees              | p6m                  |                    1 | p6                     | 14 of 14                             |
| 3.3.3.3.6 at 60 degrees          | p6                   |                    1 | p6                     | 8 of 8                               |
| 3.3.3.4.4 at 60 degrees          | cmm                  |                    1 | p2                     | 6 of 6                               |
| 3.3.4.3.4 at 60 degrees          | p4g                  |                    1 | p4                     | 10 of 10                             |
| 3.4.6.4 at 60 degrees            | p6m                  |                    1 | p6                     | 13 of 13                             |
| 3.6.3.6 at 60 degrees            | p6m                  |                    1 | p6                     | 14 of 14                             |
| 3.12.12 at 72 degrees            | p6m                  |                    1 | p6                     | 14 of 14                             |
| 4.6.12 at 72 degrees             | p6m                  |                    1 | p6                     | 13 of 13                             |
| 4.8.8 at 67.5 degrees            | p4m                  |                    1 | p4                     | 10 of 10                             |
| 4.4.4.4 at 45 degrees, collinear | p4m                  |                    2 | p4g                    | 10 of 10                             |

Symmetry groups of the patterns and of their interlaces

Every element tested agrees with the proposition, 136 of 136. On each of
the eleven Archimedean patterns every type of region takes a single
colour, the stars and the triangles one and the other polygons the
other, and an isometry of the pattern maps every region to a congruent
region of the same type, so no symmetry exchanges the colours, the
shading has index 1, and each interlace keeps only the rotations of its
pattern: \\p6m\\ becomes \\p6\\, \\p4m\\ and \\p4g\\ become \\p4\\,
\\cmm\\ becomes \\p2\\, and the chiral pattern on \\3.3.3.3.6\\ keeps
\\p6\\. The grid of straight lines drawn by the collinear rule on the
square tiling at \\45^\circ\\ is coloured like a chessboard, with index
2, and its interlace, the plain weave of textiles [\[4\]](#ref4), keeps
the orientation-reversing symmetries that exchange the colours, with the
group p4g.

``` r
r8f <- star_regions(p8, complete = FALSE)
type_cols <- c("8-pointed star" = "#1E4D8C", "4-pointed star" = "#C9A227", "hexagon" = "#8B3A3A")
w1 <- ggplot() +
  geom_polygon(data = region_df(r8f, ifelse(is.na(type_cols[r8f$tiles$type]), "#7FA38A", type_cols[r8f$tiles$type])),
               aes(x, y, group = id, fill = I(col)), colour = NA) +
  band_layer(il8, lw = 0.35) + frame(lim8) + art + ground + labs(title = paste0("4.8.8 at 67.5 degrees, group ", sym$H[11]))
ilw <- interlace(hankin(archimedean_tiling("4.4.4.4", window = 4), angle = 45, pairing = "collinear"), width = 0.18)
w2 <- ggplot() + band_layer(ilw, lw = 0.35) + frame(c(-2.6, 2.6, -2.6, 2.6)) + art + ground +
  labs(title = paste0("Square grid of lines, group ", sym$H[nrow(sym)]))
(w1 | w2) + plot_annotation(caption = wrap90(paste0(
  "Left: interlace(width = 0.12) on hankin(angle = 67.5) of the tiling 4.8.8, regions coloured by type. Right: ",
  "interlace(width = 0.18) on hankin(angle = 45, pairing = \"collinear\") of the square tiling, the plain weave.")),
  theme = caption_theme)
```

![Interlace of a star pattern and plain
weave](figure/interlace/weave-figure-1.png)

Interlace of a star pattern and plain weave

  

## 6 Aperiodic substrate

``` r
edge_median <- function(t) with(t$coords, {
  nx <- ave(seq_along(id), id, FUN = function(i) c(i[-1], i[1]))
  stats::median(sqrt((x[nx] - x)^2 + (y[nx] - y)^2))
})
pp4 <- hankin(penrose_tiling("P3", generations = 4), angle = 72)
pp5 <- hankin(penrose_tiling("P3", generations = 5), angle = 72)
s4 <- edge_median(pp4$tiling); s5 <- edge_median(pp5$tiling)
ratios <- c(7, 8, 8.05, 8.1, 9, 12, 16)
unclear4 <- vapply(ratios, function(k) suppressWarnings(interlace(pp4, width = s4 / k))$meta$unclear, 0L)
unclear5 <- vapply(ratios, function(k) suppressWarnings(interlace(pp5, width = s5 / k))$meta$unclear, 0L)
# Crossings that are not clear at the width s/7, and the other crossing of the same two strands.
il4def <- interlace(pp4)
il4d <- suppressWarnings(interlace(pp4, width = s4 / 7))
cr4 <- il4d$crossings
cz4 <- complex(real = cr4$x, imaginary = cr4$y)
bad4 <- which(!cr4$clear)
partner <- vapply(bad4, function(e) {
  nb <- which(seq_along(cz4) != e & ((cr4$over == cr4$over[e] & cr4$under == cr4$under[e]) |
                                       (cr4$over == cr4$under[e] & cr4$under == cr4$over[e])))
  nb[which.min(Mod(cz4[nb] - cz4[e]))]
}, 0L)
pd <- Mod(cz4[bad4] - cz4[partner]) / s4
w4 <- il4d$meta$width
pos <- function(q, e) ifelse(cr4$over[e] == q, cr4$s_over[e], cr4$s_under[e])
cut_coef <- function(a, gw = 1 / 3) {
  ca <- abs(cos(a)); sa <- sin(a)
  (0.5 + gw + 0.5 * ca) * ca / max(sa, 0.2) + 0.5 * sa + 0.5
}
cut_half <- function(e2) w4 * cut_coef(cr4$angle[e2] * pi / 180)
sc4 <- seg_complex(pp4)
lines_at <- function(c) {
  tt <- Re((c - sc4$z0) * Conj(sc4$z1 - sc4$z0)) / Mod(sc4$z1 - sc4$z0)^2
  d <- Mod(sc4$z0 + pmin(pmax(tt, 0), 1) * (sc4$z1 - sc4$z0) - c)
  Arg((sc4$z1 - sc4$z0)[d < 1e-9])
}
# Partner: the strand below at the unclear crossing runs straight to the partner, where it passes over.
by_partner <- vapply(seq_along(bad4), function(i) {
  e <- bad4[i]; p <- partner[i]; A <- cr4$under[e]
  cr4$over[p] == A && abs(abs(pos(A, e) - pos(A, p)) - Mod(cz4[e] - cz4[p])) < 1e-9 &&
    Mod(cz4[e] - cz4[p]) <= cut_half(p)
}, NA)
# Any crossing at which the upper strand B of the unclear crossing passes under, with the unclear crossing
# on its other line within the half-length of its cut; the distances of these cuts.
cut_dist <- vapply(bad4, function(e) {
  B <- cr4$over[e]; best <- Inf
  for (c2 in which(cr4$under == B & seq_along(cz4) != e)) {
    v <- cz4[e] - cz4[c2]
    if (Mod(v) > cut_half(c2) + 1e-12 || !any(abs(sin(Arg(v) - lines_at(cz4[c2]))) < 1e-9)) next
    if (abs(abs(pos(B, e) - pos(B, c2)) - Mod(v)) < 1e-9) next
    best <- min(best, Mod(v))
  }
  best
}, 0) / s4
k36 <- cut_coef(pi / 5)
il5 <- interlace(pp5, width = s5 / 14)
r5 <- star_regions(pp5, complete = FALSE)
G5 <- identify_symmetry(r5)
```

The construction needs no lattice, and on the rhombs of a Penrose tiling
at \\72^\circ\\ the pattern has crossings of two kinds: the X of the 290
contact points, where the lines cross at \\\min(2\theta, 180^\circ -
2\theta) = 36^\circ\\, and 100 crossings inside the thin rhombs, at
\\72^\circ\\. At the default width \\w = s/12\\, \\s\\ the median edge,
every crossing of the patch of four generations is clear, and at \\w =
s/7\\
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
reports 100 of the 390 crossings as not clear, all of them X at
\\36^\circ\\. At each of them the same two strands cross again at
distance 0.309017 \\s\\, equal to \\s\sin 18^\circ\\ to \\1 \times
10^{-15}\\, and every one of them lies on the straight continuation of
the line above at an X where its upper strand passes under, at distance
0.309017 \\s\\; in 90 cases that X is the other crossing of the same two
strands, and the strand below at the unclear crossing runs straight to
it. At the default gap \\g = w/3\\ the cut of an X has half-length \\L =
c\\w\\ with \\c = (5/6 + \cos 36^\circ/2)\cot 36^\circ + (1 + \sin
36^\circ)/2 \approx\\ 2.498, so it reaches the crossing at distance
\\s\sin 18^\circ\\ along its line above when \\L \ge s\sin 18^\circ\\
and removes there the upper pass of the strand that it cuts. The cut
stops short of that crossing when \\w \< s\sin 18^\circ/c = s/8.08\\,
and the table confirms the threshold on the patches of four and five
generations, whose median edges are 0.1459 and 0.09017.

``` r
knitr::kable(data.frame(`Width w/s` = paste0("1/", ratios), `Four generations` = unclear4,
                        `Five generations` = unclear5, check.names = FALSE),
             caption = "Crossings not drawn as a band over a gap on two Penrose patches, by band width")
```

| Width w/s | Four generations | Five generations |
|:----------|-----------------:|-----------------:|
| 1/7       |              100 |              280 |
| 1/8       |              100 |              280 |
| 1/8.05    |              100 |              280 |
| 1/8.1     |                0 |                0 |
| 1/9       |                0 |                0 |
| 1/12      |                0 |                0 |
| 1/16      |                0 |                0 |

Crossings not drawn as a band over a gap on two Penrose patches, by band
width

The figure shows the centre of the patch of five generations at \\w =
s/14\\, with 0 crossings that are not clear in the whole patch;
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
reads its regions with the rosette group D5.

``` r
pen_cols <- c("#1E4D8C", "#C9A227", "#2D5A3D", "#8B3A3A", "#B9A6C9", "#D9B38C")
rt <- sort(unique(r5$tiles$type))
ggplot() +
  geom_polygon(data = region_df(r5, pen_cols[match(r5$tiles$type, rt)]), aes(x, y, group = id, fill = I(col)), colour = NA) +
  band_layer(il5, lw = 0.25) + frame(c(-0.42, 0.42, -0.42, 0.42)) + art +
  labs(caption = wrap90(paste0("Centre of interlace(width = s/14) on hankin(angle = 72) of penrose_tiling(\"P3\", ",
                               "generations = 5), s the median edge; regions coloured by shape. The whole patch has ",
                               fmt(nrow(il5$crossings)), " crossings on ", nrow(il5$strands), " strands.")))
```

![Interlace on a Penrose rhomb
tiling](figure/interlace/penrose-figure-1.png)

Interlace on a Penrose rhomb tiling

  

## 7 Limits of the implementation

[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
assumes that the lines of the pattern meet only in transversal double
points; three lines through one point produce three crossings at one
location whose order along the strands is arbitrary, and the alternation
may fail there, which the function reports with a warning and
`meta$consistent = FALSE`. A node at which three segment ends meet, left
by an unpaired ray, ends the strands that reach it. The cut of a
crossing is a straight strip along the line above, so a strand that
bends within the reach \\L\\ of a crossing is cut along the straight
continuation of its segment, and bands wider than the spacing of the
crossings allows are reported through `clear` and `meta$unclear` and are
not narrowed automatically. The bands are flat polygons without shading
or relief, and the interlace of a finite patch is the restriction of the
interlace of the whole pattern only up to the exchange of over and under
on each connected component of its constraint graph, by the uniqueness
in Proposition 2.

  

## References

**\[1\]** Bonner, J. (2017). *Islamic Geometric Patterns: Their
Historical Development and Traditional Methods of Construction*.
Springer, New York.
[doi:10.1007/978-1-4419-0217-7](https://doi.org/10.1007/978-1-4419-0217-7)

**\[2\]** Grünbaum, B. and Shephard, G. C. (1992). Interlace patterns in
Islamic and Moorish art. *Leonardo*, 25(3/4), 331.
[doi:10.2307/1575859](https://doi.org/10.2307/1575859)

**\[3\]** Kaplan, C. S. (2005). Islamic star patterns from polygons in
contact. *Proceedings of Graphics Interface 2005*, 177-185.

**\[4\]** Grünbaum, B. and Shephard, G. C. (1980). Satins and twills: an
introduction to the geometry of fabrics. *Mathematics Magazine*, 53(3),
139-161.
[doi:10.1080/0025570X.1980.11976845](https://doi.org/10.1080/0025570X.1980.11976845)
