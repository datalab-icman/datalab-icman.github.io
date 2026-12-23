# Single-tile Nasrid mosaics

  

## 1 Nasrid polygons

The tile makers of the Nasrid palaces covered walls and floors with
tilings in which a single tile, repeated by the symmetries of the
pattern, fills the plane. In the Spanish teaching tradition these tiles
are called *polígonos nazaríes*, and their construction is described as
the conservation of area at the expense of shape: a piece cut from one
side of a regular polygon is attached to another side, so that the area
of the polygon is kept while its outline changes (Mercado Hurtado and
Custodio Espinar [\[1\]](#ref1)). The best known of them, the hueso
(bone) of the Salón de Comares and the pajarita (little bird) of the
baths and of the Patio de los Arrayanes, have been reconstructed from
the panels (Ortega [\[2\]](#ref2)) and classified by their symmetry
(Grünbaum, Grünbaum and Shephard [\[8\]](#ref8); Montesinos
[\[11\]](#ref11)), but no published enumeration of the class as a whole
was found during the preparation of this article. This article gives
one, computes the wallpaper group of every member, and then returns to
the named tiles and to the colours in which they were laid.

The object is the following. A tiling \\\mathcal{T}\\ of the Euclidean
plane by congruent copies of a closed topological disc \\T\\ is
*isohedral* when its symmetry group \\G\\, the group of isometries of
the plane that map \\\mathcal{T}\\ onto itself, acts transitively on the
tiles, so that every tile is the image of \\T\\ under some element of
\\G\\. The points at which three or more tiles meet are the *tiling
vertices*, and the arcs of the boundary of \\T\\ between consecutive
tiling vertices are its *edges*. Grünbaum and Shephard [\[3\]](#ref3),
[\[4\]](#ref4) classified isohedral tilings into 93 types, written IH1
to IH93, of which 81 apply to unmarked tiles; a type fixes the number
\\n\\ of tiling vertices of \\T\\, the way in which \\G\\ relates the
edges of \\T\\, and, for a tile in general position, the group \\G\\
itself. The subgroup \\G_T \subset G\\ of the elements that map \\T\\
onto itself is the *stabiliser* of the tile, and its order \\\|G_T\|\\
counts the symmetries of the tiling that fix one tile.

A *Nasrid polygon* is here the tile of an isohedral tiling whose \\n\\
tiling vertices are the vertices of a regular polygon with \\n = 3\\,
\\4\\ or \\6\\ sides, the three regular polygons that tile the plane
edge to edge; a *single-tile Nasrid mosaic* is the tiling itself. The
definition formalises the conservation of area: when the tiling vertices
of \\T\\ are those of a regular polygon \\P\\, every edge of \\T\\ joins
two vertices of \\P\\, the pieces that an edge removes from \\P\\ are
added to \\P\\ by the edge that \\G\\ pairs with it, which may be the
same edge, and the area of \\T\\ equals the area of \\P\\. The
enumeration therefore runs over isohedral types, and for each type it
asks whether the tiling vertices can be placed at the vertices of a
regular polygon.

  

## 2 Symmetry identification

The identification of the group of a tiling is the step on which the
enumeration rests, so its construction is stated here. For an isohedral
prototile, the software forms the aspects, the elements of \\G\\ that
place the tiles of one translational unit, a cell of the lattice
\\\Lambda\\ of translations of the tiling. The candidate symmetries of
the tile are the rotations of order 2, 3, 4 and 6 about its area
centroid and the reflections in lines through the centroid whose
directions are those of short vectors of \\\Lambda\\ or their normals. A
mirror of a periodic tiling is always parallel or perpendicular to a
lattice vector, so this choice loses no mirror and admits no direction
known only to rounding. A candidate is kept when it maps the outline of
the tile onto itself within \\10^{-3}\\ of the square root of the tile
area, and then maps every tile of the 3 by 3 patch of translational
units around the prototile onto a tile of the tiling within \\5 \times
10^{-3}\\ of the same length. The kept elements and the aspects generate
the group modulo \\\Lambda\\, and the translations found among their
products refine \\\Lambda\\ when the cell of the prototile is not
primitive.

The group is then classified by the invariants of Schattschneider’s
recognition chart [\[7\]](#ref7): the largest order \\r\\ of a rotation
in \\G\\; whether \\G\\ contains reflections or glide reflections; the
number of directions of its mirrors; whether a glide axis that is not a
mirror runs parallel to the mirrors, which separates \\cm\\ from \\pm\\;
and whether the centres of rotation of order \\r\\ lie on mirrors, which
separates \\pmm\\ from \\cmm\\ (centres on mirrors of two directions),
\\p3m1\\ from \\p31m\\ and \\p4m\\ from \\p4g\\. The axes and the
centres are enumerated over a window of lattice translations built from
a basis \\(t_1, t_2)\\ of \\\Lambda\\, and the basis is reduced by the
Lagrange-Gauss algorithm before the classification; a pattern with group
\\pmm\\ described by a basis that was not reduced was classified as
\\cmm\\ before this reduction was added. The test suite of the package
checks the classifier on the 17 wallpaper groups placed at random
positions, orientations and scales and described by unimodular changes
of lattice basis, and on the five isohedral types with group \\p31m\\;
the section on edge classes applies the same classifier to the 56 Nasrid
types and compares its output with the published table of isohedral
types.

  

## 3 Regular base polygons

The software follows the parametrisation of the isohedral types in
Kaplan’s Tactile library [\[5\]](#ref5), in which the tiling vertices
\\v_1, \dots, v_n \in \mathbb{C}\\ of the prototile are affine functions
of a parameter vector \\p \in \mathbb{R}^m\\, with \\m\\ between 0 and 6
depending on the type. The vertices form a regular polygon, traversed in
the order of the boundary, if and only if every edge vector is the
previous one turned by the exterior angle \\2\pi/n\\, that is, \\
v\_{k+1} - v_k = \omega \\ (v_k - v\_{k-1}), \qquad k = 1, \dots, n,
\qquad \omega = e^{\pm 2\pi i / n}, \\ where the indices are read modulo
\\n\\ and the sign of the exponent fixes the orientation. For each sign
the \\n\\ complex equations are linear in \\p\\; one real equation fixes
the scale by the projection of the first side on the side of the default
tile, and the system is solved in the least-squares sense with the
Moore-Penrose pseudoinverse. A type is accepted when the residual of the
solution is below \\10^{-9}\\, so that the solution is a regular polygon
up to rounding and not an approximate one. The search runs over every
unmarked type whose tile has three, four or six tiling vertices.

``` r
types <- isohedral_types()
cand <- types$type[types$n_vertices %in% c(3, 4, 6)]
reg <- lapply(cand, alhamRa:::.nasrid_regular)
names(reg) <- cand
found <- cand[!vapply(reg, is.null, logical(1))]
# Regularity of each solution: dispersion of the side lengths and largest
# error of the exterior angles, in radians.
regularity <- vapply(reg[as.character(found)], function(r) {
  e <- diff(c(r$vertices, r$vertices[1]))
  c(side = sd(Mod(e)) / mean(Mod(e)),
    angle = max(abs(abs(Arg(c(e[-1], e[1]) / e)) - 2 * pi / length(e))))
}, numeric(2))
polygon_of <- vapply(reg[as.character(found)], function(r) r$polygon, "")
stopifnot(all(found %in% c(1:20, 41:76, 83:93)))
c(candidates = length(cand), regular = length(found),
  max_side_dispersion = max(regularity["side", ]), max_angle_error = max(regularity["angle", ]))
#>          candidates             regular max_side_dispersion     max_angle_error 
#>        7.200000e+01        5.700000e+01        2.376863e-12        2.609024e-12
table(polygon_of)[c("triangle", "square", "hexagon")]
#> polygon_of
#> triangle   square  hexagon 
#>        8       30       19
```

Of the 72 candidate types, 57 admit a regular base polygon, and over
these solutions the largest relative dispersion of the side lengths is
\\2.4 \times 10^{-12}\\ and the largest error of the exterior angles is
\\2.6 \times 10^{-12}\\ radians, both at the level of the rounding of
the least-squares solution. Every solution lies on one of the three
regular topologies, the types IH1 to IH20 whose tiles are hexagons with
three tiles at each vertex, the types IH41 to IH76 whose tiles are
quadrilaterals with four tiles at each vertex and the types IH83 to IH93
whose tiles are triangles with six tiles at each vertex. No candidate of
another topology, such as the rhombi of the topology \[3.6.3.6\], whose
tiles have vertices of valences 3, 6, 3 and 6, admits a solution. The 57
solutions are all the unmarked types of the three regular topologies, 19
on the hexagon, 30 on the square and 8 on the triangle, so every
unmarked type of these topologies admits a regular base polygon.

One of the 57 solutions is not a new tiling. The type IH72 is the tiling
by rectangles with mirror edges, whose group in general position is
\\pmm\\; at the square its tile acquires the four-fold rotations of the
square lattice, and the tiling coincides with the square tiling IH76.

``` r
g72 <- identify_symmetry(isohedral_prototile(72, params = reg[["72"]]$params))
g76 <- identify_symmetry(isohedral_prototile(76))
c(IH72_at_square = g72$group, IH76 = g76$group)
#> IH72_at_square           IH76 
#>          "p4m"          "p4m"
```

The type IH72 is therefore excluded, and the catalogue returned by
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
holds the remaining 56 types: 8 on the triangle, 29 on the square and 19
on the hexagon. Three of them (IH20, IH76 and IH93) have only straight
edges lying on mirrors, and they are the regular tilings themselves; the
other 53 have at least one class of edges that can be deformed, and each
of these types is an infinite family of tile shapes, so that 53 counts
families of tiles and not tiles.

``` r
tb <- nasrid_types()
counts <- addmargins(table(tb$group, factor(tb$polygon, c("triangle", "square", "hexagon"))))
counts <- cbind(Group = rownames(counts), as.data.frame.matrix(counts))
counts$Group[counts$Group == "Sum"] <- "Total"
knitr::kable(counts, row.names = FALSE, col.names = c("Group", "Triangle", "Square", "Hexagon", "Total"),
             caption = "Single-tile Nasrid types by wallpaper group and base polygon")
```

| Group | Triangle | Square | Hexagon | Total |
|:------|---------:|-------:|--------:|------:|
| cm    |        1 |      2 |       2 |     5 |
| cmm   |        1 |      3 |       1 |     5 |
| p1    |        0 |      1 |       1 |     2 |
| p2    |        1 |      3 |       2 |     6 |
| p3    |        0 |      0 |       2 |     2 |
| p31m  |        0 |      0 |       2 |     2 |
| p4    |        0 |      3 |       0 |     3 |
| p4g   |        0 |      3 |       0 |     3 |
| p4m   |        0 |      1 |       0 |     1 |
| p6    |        2 |      0 |       1 |     3 |
| p6m   |        1 |      0 |       1 |     2 |
| pg    |        0 |      2 |       2 |     4 |
| pgg   |        1 |      4 |       3 |     8 |
| pm    |        0 |      2 |       0 |     2 |
| pmg   |        1 |      5 |       2 |     8 |
| Total |        8 |     29 |      19 |    56 |

Single-tile Nasrid types by wallpaper group and base polygon

  

## 4 Edge classes and cuts

The edges of an isohedral prototile fall into classes under \\G\\, and
the class determines the freedom of the edge shape (Grünbaum and
Shephard [\[4\]](#ref4); Kaplan [\[5\]](#ref5)). An edge of shape I lies
on a mirror of \\G\\ and must be straight; an edge of shape U is mapped
onto itself by the reflection in its perpendicular bisector, so its
shape must be symmetric under that reflection; an edge of shape S is
mapped onto itself by the half-turn about its midpoint, so its shape
must be point-symmetric about the midpoint; and an edge of shape J is
related only to another edge, so its shape is free. In the frame in
which an edge runs from 0 to 1 on the real axis, a U shape \\f\\
satisfies \\f(t) = 1 - \overline{f(1 - t)}\\ and an S shape satisfies
\\f(t) = 1 - f(1 - t)\\, for \\0 \le t \le 1\\.

[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
cuts every deformable class with one of four styles (a trapezoidal
notch, a zigzag, right-angled steps or a smooth arc) and gives each
class of a type its own position, depth and bend. The distinction
matters for the group: two classes that \\G\\ does not relate but that
receive the same cut may be related by an isometry of the cut tile that
is not in \\G\\, and the mosaic then has a larger group than its type,
as the straight-edged polygon itself does. The depth is a fraction of
the side, 0.14 on the triangle, 0.25 on the square and 0.22 on the
hexagon by default, and it is multiplied by 0.85 until the outline turns
by at most 165 degrees at every corner and keeps a clearance of 0.04 of
the side between non-adjacent edges, so that no cut produces a spike or
a near contact. The group of the straight-edged regular polygon and the
group of the cut tile can then be compared for every type.

``` r
ks <- data.frame(
  type = c(12, 14, 45, 68, 83, 17, 54, 67, 74, 91, 1, 41, 4, 8, 46, 47, 57, 84, 7, 10, 16, 18, 55, 61, 62,
           56, 71, 73, 76, 11, 88, 90, 20, 93, 2, 3, 43, 44, 5, 6, 9, 51, 52, 53, 59, 86, 42, 64,
           13, 15, 49, 50, 58, 66, 69, 85),
  published = rep(c("cm", "cmm", "p1", "p2", "p3", "p31m", "p4", "p4g", "p4m", "p6", "p6m", "pg", "pgg",
                    "pm", "pmg"), c(5, 5, 2, 6, 2, 2, 3, 3, 1, 3, 2, 4, 8, 2, 8)))
cmp <- do.call(rbind, lapply(tb$type, function(k) {
  plain <- identify_symmetry(isohedral_prototile(k, params = reg[[as.character(k)]]$params))
  cut <- identify_symmetry(nasrid_mosaic(k, cut = "notch"))
  data.frame(type = k, plain = plain$group, cut = cut$group, stabilizer = cut$stabilizer)
}))
cmp$published <- ks$published[match(cmp$type, ks$type)]
c(types = nrow(cmp), cut_equals_published = sum(cmp$cut == cmp$published),
  plain_equals_published = sum(cmp$plain == cmp$published))
#>                  types   cut_equals_published plain_equals_published 
#>                     56                     56                      3
table(Plain = cmp$plain, Polygon = tb$polygon[match(cmp$type, tb$type)])
#>      Polygon
#> Plain hexagon square triangle
#>   p4m       0     29        0
#>   p6m      19      0        8
```

For all 56 types, the group that
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
computes for the mosaic with notch cuts equals the group of the type in
the table of Grünbaum and Shephard [\[4\]](#ref4), as tabulated by
Kaplan and Schattschneider [\[6\]](#ref6). The straight-edged polygon,
by contrast, has the group \\p6m\\ on the triangle and the hexagon and
\\p4m\\ on the square for every type, and agrees with the table only for
the 3 types that are the regular tilings. The cuts are therefore what
realises the group of each type; without them every Nasrid polygon is
the regular polygon. The stabilisers of the cut tiles take the values 1,
2, 3, 4, 6, 8, 12, from the asymmetric tiles of the types with group
\\p1\\ to the stabiliser of order 12 of the honeycomb.

  

## 5 Groups realised

The 56 types realise 15 of the 17 wallpaper groups, and the 53
deformable types realise 13. The absent groups fall into three cases
with distinct causes. The groups \\p4m\\ and \\p6m\\ appear only with
the regular tilings: among the 56 types, the only ones with these groups
are IH20, IH76 and IH93, in which every edge lies on a mirror and is
therefore straight, so a Nasrid polygon with a cut edge has neither
group. The group \\pmm\\ has a single isohedral type with a tile of four
tiling vertices, IH72, whose rectangle becomes the square of IH76 when
it is made regular. The group \\p3m1\\ has three isohedral types, IH19,
IH35 and IH87, and all three require marked tiles (Kaplan and
Schattschneider [\[6\]](#ref6)), so that no unmarked tile, cut or not,
tiles the plane isohedrally with group \\p3m1\\; in a single-tile mosaic
this group can arise only through colour or decoration.

``` r
atlases <- lapply(c(triangle = "triangle", square = "square", hexagon = "hexagon"), nasrid_atlas)
vapply(atlases, function(a) c(types = nrow(a$table), groups = length(unique(a$table$group))), numeric(2))
#>        triangle square hexagon
#> types         8     29      19
#> groups        7     11      11
```

``` r
plot(atlases$square, ncol = 6)
```

![Single-tile Nasrid mosaics on the square with notch
cuts](figure/nasrid-mosaics/atlas-square-1.png)

Single-tile Nasrid mosaics on the square with notch cuts

``` r
plot(atlases$hexagon, ncol = 5)
```

![Single-tile Nasrid mosaics on the regular hexagon with notch
cuts](figure/nasrid-mosaics/atlas-hexagon-1.png)

Single-tile Nasrid mosaics on the regular hexagon with notch cuts

``` r
plot(atlases$triangle, ncol = 4)
```

![Single-tile Nasrid mosaics on the equilateral triangle with notch
cuts](figure/nasrid-mosaics/atlas-triangle-1.png)

Single-tile Nasrid mosaics on the equilateral triangle with notch cuts

The groups present in the Alhambra have been discussed for decades.
Grünbaum, Grünbaum and Shephard [\[8\]](#ref8) reported 13 of the 17
groups after a survey of the monument, with \\p2\\, \\pg\\, \\pgg\\ and
\\p3m1\\ missing. Pérez-Gómez [\[9\]](#ref9) announced an ornament for
each of the four, among them a black and white interlace tile of the
Museo de la Alhambra for \\p2\\ and the floors of the Hall of the
Aljimeces for \\pgg\\, and concluded that all 17 groups occur. The count
has continued to depend on whether colour is respected, whether a museum
fragment or a restoration counts, and whether a carving too small to
repeat counts (Grünbaum [\[10\]](#ref10); Ortega [\[2\]](#ref2)). The
enumeration does not settle which ornaments exist in the monument, but
it constrains which groups a single-tile mosaic can show in its
outlines. Tile shapes on the three regular polygons exist for \\p2\\ (6
types), \\pg\\ (4 types) and \\pgg\\ (8 types), whereas no Nasrid
polygon has the outline group \\p3m1\\; the examples offered for
\\p3m1\\ are small plaster patterns of the entrance arch of the Sala de
los Abencerrajes and a chair of the Museo de la Alhambra, and not
tilings by one tile (Pérez-Gómez [\[9\]](#ref9); Montesinos
[\[11\]](#ref11)).

  

## 6 Named tiles

Four tiles of the class have names. The constructions below are written
in the frame of one edge, running from 0 to 1, and they are the
reconstructions validated in this article from the drawings in the
sources; the proportions of the panels in situ were not measured.

The *hueso* of the Salón de Comares is the type IH73 on the square, with
group \\p4g\\ (Grünbaum, Grünbaum and Shephard [\[8\]](#ref8); Ortega
[\[2\]](#ref2)). Every edge is cut by the trapezoid through \\ 0, \qquad
\tfrac{1}{4} + \tfrac{i}{4}, \qquad \tfrac{3}{4} + \tfrac{i}{4}, \qquad
1, \\ a notch of depth one quarter of the side with legs at 45 degrees,
removed from two opposite sides and added to the other two by the
four-fold rotations about the tiling vertices; the tile has 12 vertices
and a bounding box of 6 by 4 in units of one quarter of the side.

The *avión* is the tile of the black and white panel in the tacas of the
passage between the Sala de la Barca and the Salón de Comares, which
Pérez Gómez analyses [\[12\]](#ref12) and later names Día y noche
[\[13\]](#ref13). Ortega constructs it from a regular octagon
[\[2\]](#ref2); the construction gives the type IH71 on the square, with
group \\p4g\\, in which every edge is cut by the right triangle whose
hypotenuse is the edge and whose right angle is at \\ c = 1 -
\cos\left(\tfrac{3\pi}{8}\right) e^{3\pi i / 8}, \\ so that its angles
at the ends of the edge are 22.5 and 67.5 degrees and its legs have
lengths \\\sin(\pi/8)\\ and \\\cos(\pi/8)\\.

The *pajarita* is the type IH90 on the equilateral triangle, with group
\\p6\\. One half of each edge is a circular arc of radius \\R =
1/(2\sqrt{3})\\ and central angle 120 degrees that bulges into the tile
with sagitta \\R/2\\, and the other half is its image under the
half-turn about the midpoint of the edge, which bulges outwards, so that
every edge has shape S and the tile keeps the area \\\sqrt{3}/4\\ of the
triangle.

The *pétalo* appears in teaching material with the other named tiles,
constructed from a rhombus by moving two circular segments to the
parallel sides (Arredondo Carrasco et al. [\[15\]](#ref15)), but no
scholarly source located a pétalo tiling in the Alhambra. It is the type
IH68 on the rhombus formed by two equilateral triangles, with group
\\cm\\: two adjacent sides bulge outwards in circular arcs and their
translates on the parallel sides bulge inwards. The sources leave the
radius free; the radius equal to the side, used here, makes the two
inward arcs tangent at one vertex, where the tile has a cusp of interior
angle zero. The rhombus is not a regular polygon, so the pétalo lies
outside the definition of the first section, and
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
fits its tiling vertices to the rhombus by the same linear system with
the target polygon replaced.

The outlines that
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
builds are compared with independent constructions of the four tiles,
after the similarity that takes the tiling vertices of each construction
onto those of the prototile, by the Hausdorff distance between the two
outlines in units of the side.

``` r
named <- c("hueso", "avion", "pajarita", "petalo")
mosaics <- lapply(setNames(named, named), nasrid_mosaic, window = 9, colouring = "historical")
# Hausdorff distance after the similarity that takes the reference tiling
# vertices onto those of the prototile, over every labelling.
aligned <- function(o, vO, ref, vR) {
  best <- Inf; n <- length(vO)
  for (refl in c(FALSE, TRUE)) for (sh in 0:(n - 1)) for (rv in c(FALSE, TRUE)) {
    r <- if (refl) Conj(ref) else ref
    vr <- if (refl) Conj(vR) else vR
    vr <- vr[(seq_len(n) + sh - 1) %% n + 1]
    if (rv) vr <- rev(vr)
    ab <- qr.solve(cbind(vr, 1), vO)
    rr <- ab[1] * r + ab[2]
    best <- min(best, max(alhamRa:::.dist_to_polyline(rr, o), alhamRa:::.dist_to_polyline(o, rr)))
  }
  best
}
# Shorter circular arc about ctr from one point to another at equal distance.
arc <- function(ctr, from, to, n = 2000) {
  a0 <- Arg(from - ctr); d <- (Arg(to - ctr) - a0 + pi) %% (2 * pi) - pi
  ctr + Mod(from - ctr) * exp(1i * seq(a0, a0 + d, length.out = n))
}
s <- 1 / 4
hueso <- complex(real = c(0, s, 3 * s, 1, 5 * s, 5 * s, 1, 3 * s, s, 0, -s, -s),
                 imaginary = c(0, s, s, 0, s, 3 * s, 1, 3 * s, 3 * s, 1, 3 * s, s))
cc <- 1 - 1 / sqrt(2); a <- sqrt(2) - 1
avion <- complex(real = c(0, cc, cc, 1, 1 / 2, 1 - cc, 1 / 2, 0),
                 imaginary = c(0, 0, cc, cc, 1 - a / 2, 1, 1 + a / 2, 1 - cc))
P <- exp(1i * (pi / 2 + 2 * pi * (0:2) / 3)) / sqrt(3)
half_arc <- function(p, q) {
  m <- (p + q) / 2; u <- (q - p) / Mod(q - p); R <- Mod(q - p) / (2 * sqrt(3))
  # Arc on the half from p to m, centred R/2 outside the chord.
  # The tile lies to the left of p -> q, so the outer side is -i u.
  h1 <- arc((p + m) / 2 - 1i * u * R / 2, p, m)
  c(h1, rev(2 * m - h1))
}
pajarita <- unlist(lapply(1:3, function(k) half_arc(P[k], P[k %% 3 + 1])))
L <- -0.5 + 0i; Tt <- 1i * sqrt(3) / 2; R <- 0.5 + 0i; B <- -1i * sqrt(3) / 2
petalo <- c(arc(R, L, Tt), arc(L, Tt, R), rev(arc(R, L, Tt) + (B - L)), rev(arc(L, Tt, R) + (L - Tt)))
refs <- list(hueso = list(hueso, hueso[c(1, 4, 7, 10)]), avion = list(avion, avion[c(2, 4, 6, 8)]),
             pajarita = list(pajarita, P), petalo = list(petalo, c(L, Tt, R, B)))
named_tab <- do.call(rbind, lapply(named, function(k) {
  m <- mosaics[[k]]; p <- m$meta$prototile
  side <- Mod(p$vertices[2] - p$vertices[1])
  g <- identify_symmetry(m)
  data.frame(tile = k, type = paste0("IH", p$type),
             hausdorff = signif(aligned(p$outline, p$vertices, refs[[k]][[1]], refs[[k]][[2]]) / side, 2),
             area_ratio = p$area / abs(alhamRa:::.signed_area(p$vertices)), group = g$group, stabilizer = g$stabilizer)
}))
shown <- transform(named_tab, tile = tile_label[tile], hausdorff = formatC(hausdorff, format = "e", digits = 1),
                   area_ratio = formatC(area_ratio, format = "f", digits = 12))
knitr::kable(shown, row.names = FALSE,
             col.names = c("Tile", "Type", "Hausdorff distance", "Area ratio", "Group", "Stabiliser order"),
             caption = "Named tiles against their constructions")
```

| Tile     | Type | Hausdorff distance | Area ratio     | Group | Stabiliser order |
|:---------|:-----|:-------------------|:---------------|:------|-----------------:|
| Hueso    | IH73 | 3.9e-13            | 1.000000000000 | p4g   |                4 |
| Avión    | IH71 | 5.9e-13            | 1.000000000000 | p4g   |                2 |
| Pajarita | IH90 | 1.0e-04            | 1.000000000000 | p6    |                3 |
| Pétalo   | IH68 | 8.6e-05            | 1.000000000000 | cm    |                2 |

Named tiles against their constructions

The hueso and the avión, whose edges are polygonal, agree with their
constructions to \\4 \times 10^{-13}\\ and \\6 \times 10^{-13}\\ of the
side, the rounding of the computation; the pajarita and the pétalo,
whose edges are circular arcs sampled at about 40 points per arc, agree
to \\1 \times 10^{-4}\\ and \\8.6 \times 10^{-5}\\ of the side, the
order of the sagitta of that sampling. In every case the area of the
tile equals the area of the polygon of its tiling vertices, which is the
conservation of area of the first section, and the groups and
stabilisers are those of the types.

  

## 7 Historical colourings

The panels were not laid in one colour, and the colours reduce their
symmetry. Let a colouring assign one of \\k\\ colours to each tile. Its
*coloured group* \\H\\ is the subgroup of \\G\\ of the isometries that
map every tile onto a tile of the same colour, and its *index* \\\[G :
H\]\\ is the number of cosets of \\H\\ in \\G\\, computed as the ratio
of the areas of the translation cells of \\H\\ and \\G\\ multiplied by
the ratio of the orders of their point groups.
`identify_symmetry(colour = TRUE)` computes \\H\\ by testing every
element \\t \circ g\\, with \\g\\ a coset representative of \\G\\ modulo
\\\Lambda\\ and \\t = i t_1 + j t_2\\ for \\-2 \le i, j \le 1\\, against
the colours of the tiles near the centre of the mosaic; colourings whose
period exceeds four cells of \\\Lambda\\ in either direction are outside
this search.

The colourings reported for the panels are the following. The hueso of
the Salón de Comares is white, honey, black and green, with green and
honey each one eighth of the tiles, so that white, black, green and
honey occur in the proportions 4:2:1:1 (Pérez-Gómez and Ruiz
[\[14\]](#ref14)), and Grünbaum, Grünbaum and Shephard give its coloured
group as \\pmm\\ [\[8\]](#ref8). The avión of Día y noche is black and
white in equal numbers, with the reflections keeping the colours and the
four-fold rotations exchanging them, and Pérez Gómez gives its coloured
group as \\cmm\\ [\[12\]](#ref12). The pajarita appears in white and
blue on the hexagonal tile MA 1295 of the Museo de la Alhambra, which
Montesinos gives as an example of the colour group \\(p6, p3)\\ without
colour ambiguity: the symmetries of the outlines form \\p6\\, those that
keep each colour form its subgroup \\p3\\ of index 2, and the remaining
rotations exchange white and blue [\[11\]](#ref11). In
`nasrid_mosaic(colouring = "historical")` one orientation of the hueso
is white and the black, green and honey tiles of the other orientation
are placed with the reported proportions; the placement of green and
honey is a reconstruction. The pétalo, whose panel is not documented,
takes the perfect colouring of its type.

``` r
colour_tab <- do.call(rbind, lapply(named, function(k) {
  m <- mosaics[[k]]
  g <- identify_symmetry(m, colour = TRUE)
  # Colour counts over one translation cell of the coloured group.
  cen <- vapply(m$tiles$id, function(id) {
    q <- m$coords[m$coords$id == id, ]; z <- complex(real = q$x, imaginary = q$y)
    x <- Re(z); y <- Im(z); x2 <- c(x[-1], x[1]); y2 <- c(y[-1], y[1]); cr <- x * y2 - x2 * y
    A <- sum(cr) / 2
    complex(real = sum((x + x2) * cr) / (6 * A), imaginary = sum((y + y2) * cr) / (6 * A))
  }, complex(1))
  Bm <- rbind(c(Re(g$lattice[1]), Re(g$lattice[2])), c(Im(g$lattice[1]), Im(g$lattice[2])))
  st <- solve(Bm, rbind(Re(cen - m$meta$centre), Im(cen - m$meta$centre)) + 0.0123)
  cell <- st[1, ] >= 0 & st[1, ] < 1 & st[2, ] >= 0 & st[2, ] < 1
  cnt <- as.vector(table(factor(m$tiles$colour[cell], seq_along(m$meta$palette))))
  data.frame(tile = k, outlines = g$outline_group, coloured = g$group, index = g$index,
             colours = sub("^(.)", "\\U\\1", paste(tolower(m$meta$colour_names), collapse = ", "), perl = TRUE),
             per_cell = paste(cnt, collapse = ":"), mirrors_kept = g$reflections)
}))
knitr::kable(transform(colour_tab, tile = tile_label[tile], mirrors_kept = ifelse(mirrors_kept, "Yes", "No")),
             row.names = FALSE,
             col.names = c("Tile", "Outline group", "Coloured group", "Index", "Colours", "Tiles per cell",
                           "Mirrors kept"),
             caption = "Coloured groups of the historical colourings")
```

| Tile     | Outline group | Coloured group | Index | Colours                    | Tiles per cell | Mirrors kept |
|:---------|:--------------|:---------------|------:|:---------------------------|:---------------|:-------------|
| Hueso    | p4g           | pmm            |     8 | White, black, green, honey | 4:2:1:1        | Yes          |
| Avión    | p4g           | cmm            |     2 | White, black               | 2:2            | Yes          |
| Pajarita | p6            | p3             |     2 | White, blue                | 1:1            | No           |
| Pétalo   | cm            | pm             |     2 | White, green               | 1:1            | Yes          |

Coloured groups of the historical colourings

The computed coloured groups are those reported for the panels: \\pmm\\
for the hueso, \\cmm\\ for the avión and \\p3\\ for the pajarita, while
the perfect colouring of the pétalo has the group \\pm\\. The counts
over one translation cell of \\H\\ give the proportions 4:2:1:1 for the
hueso and 1:1 for the other tiles. The index of the coloured hueso in
\\p4g\\ is 8, twice its number of colours; Pérez-Gómez and Ruiz reach
the same number by another route, showing that the four-colour hueso of
the Throne Hall, with its proportions 4:2:1:1, requires eight
theoretical colours in their theory of perfect colourings
[\[14\]](#ref14).

The avión admits a further statement. Pérez Gómez recolours its outlines
from a fundamental region of \\p4g\\ by deciding which of two
generators, a reflection and a four-fold rotation, keeps and which
exchanges the two colours: the reflection keeping and the rotation
exchanging gives the panel, of type \\cmm\\; the reflection exchanging
and the rotation keeping gives a design of type \\p4\\; and both
exchanging gives a design of type \\pgg\\ [\[12\]](#ref12). A colouring
of whole tiles cannot realise the last two, because every avión is
mapped onto itself by the reflection in its own mirror, an element of
its stabiliser \\G_T\\ of order 2, so the colour of a tile is kept by
that reflection and every coloured group of whole tiles contains the
reflections of the tile stabilisers. Among the three subgroups of index
2 in \\p4g\\, of types \\cmm\\, \\p4\\ and \\pgg\\, only \\cmm\\
contains reflections, and the computed coloured group of the panel keeps
its mirrors (last column of the table). The designs of types \\p4\\ and
\\pgg\\ in Pérez Gómez’s lecture are therefore colourings of half tiles,
the fundamental regions of \\p4g\\ into which the mirror of each avión
divides it.

``` r
titles <- c(hueso = "Hueso, IH73", avion = "Avión, IH71", pajarita = "Pajarita, IH90", petalo = "Pétalo, IH68")
panels <- lapply(named, function(k) {
  m <- nasrid_mosaic(k, window = 2.6, colouring = "historical")
  quiet_plot(m, linewidth = 0.45, ink = "#2B2B2B") +
    labs(title = titles[[k]],
         subtitle = paste0("Outlines ", colour_tab$outlines[colour_tab$tile == k], ", colours ",
                           colour_tab$coloured[colour_tab$tile == k])) +
    theme(plot.title = element_text(size = 12, face = "bold", colour = ink),
          plot.subtitle = element_text(size = 9.5, colour = ink))
})
patchwork::wrap_plots(panels, ncol = 2) +
  patchwork::plot_annotation(
    caption = paste(strwrap(paste("Hueso in white, black, green and honey at 4:2:1:1; avión of the Día y noche panel;",
                                  "pajarita in white and blue as on tile MA 1295; pétalo in its perfect colouring.",
                                  "Colour values are interpretive; nasrid_mosaic(colouring = \"historical\")."), 90),
                    collapse = "\n"),
    theme = theme(plot.caption = element_text(colour = "grey40", size = 8, hjust = 0),
                  plot.background = element_rect(fill = ground, colour = NA)))
```

![Named Nasrid tiles in their historical
colourings](figure/nasrid-mosaics/named-plate-1.png)

Named Nasrid tiles in their historical colourings

  

## 8 Limits of the reconstruction

Three kinds of statement in this article have different standing. The
enumeration of the 56 types, their groups, the absence of \\pmm\\,
\\p3m1\\, \\p4m\\ and \\p6m\\ from the deformable types, and the
coloured groups of the colourings as implemented are computed results,
checked against the published table of isohedral types and against
independent constructions. The geometry of the named tiles is a
reconstruction from the drawings and constructions of the sources, and
the proportions of the panels in situ, the placement of green and honey
in the hueso and the colour values are not measurements. The historical
attributions (which panel is laid with which tile, which colours were
reported, which groups were claimed) are taken from the sources cited,
and the pétalo has no located panel in any scholarly source.

The definition of a Nasrid polygon adopted here is also narrower than
the practice of the workshops. It admits one tile and one orbit of tiles
under \\G\\; many Nasrid alicatados combine several tile shapes, are
overlaid with interlace or decoration that changes the group, or are
built on star polygons, and those belong to the articles on star
patterns and interlace.

``` r
# Catalogue, one mosaic, its group, and a named tile in its colours.
tb <- nasrid_types("square")
m <- nasrid_mosaic("IH55", cut = "step")
identify_symmetry(m)
plot(m, palette = "zellige", labels = TRUE)
h <- nasrid_mosaic("hueso", window = 9, colouring = "historical")
identify_symmetry(h, colour = TRUE)
plot(nasrid_atlas("triangle", cut = "arc"))
```

  

## References

**\[1\]** Mercado Hurtado, A. I. and Custodio Espinar, M. Z. (2005).
Diseñando camisetas: un viaje por la geometría nazarí. *SUMA*, 49,
33-35.

**\[2\]** Ortega, M. (2025). An introduction to the mathematics in the
Alhambra of Granada. *European Mathematical Society Magazine*, 135,
12-19. [doi:10.4171/MAG/246](https://doi.org/10.4171/MAG/246)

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

**\[6\]** Kaplan, C. S. and Schattschneider, D. (2025). Isohedral tiles,
tilings and notations.
[isohedral.ca](https://isohedral.ca/isohedral-tiles-tilings-and-notations/),
with the table of tiling types at
[isohedral.ca/other/TilingTypeTable](https://isohedral.ca/other/TilingTypeTable/table.html).

**\[7\]** Schattschneider, D. (1978). The plane symmetry groups: their
recognition and notation. *The American Mathematical Monthly*, 85(6),
439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

**\[8\]** Grünbaum, B., Grünbaum, Z. and Shephard, G. C. (1986).
Symmetry in Moorish and other ornaments. *Computers and Mathematics with
Applications*, 12B(3-4), 641-653.
[doi:10.1016/0898-1221(86)90416-5](https://doi.org/10.1016/0898-1221(86)90416-5)

**\[9\]** Pérez-Gómez, R. (1987). The four regular mosaics missing in
the Alhambra. *Computers and Mathematics with Applications*, 14(2),
133-137.
[doi:10.1016/0898-1221(87)90143-X](https://doi.org/10.1016/0898-1221(87)90143-X)

**\[10\]** Grünbaum, B. (2006). What symmetry groups are present in the
Alhambra? *Notices of the American Mathematical Society*, 53(6),
670-673. zbMATH 1098.01013.

**\[11\]** Montesinos Amilibia, J. M. (1987). *Caleidoscopes in the
Alhambra*. Memorias de la Real Academia de Ciencias Exactas, Físicas y
Naturales de Madrid, Serie de Ciencias Exactas, 23. zbMATH 0641.52008.

**\[12\]** Pérez Gómez, R. (2004). A mathematician’s stroll through the
Alhambra. In *Física en Acción 5*, Semana Europea para la Ciencia y la
Tecnología 2004, pp. XXIX-XLVIII.
[ific.uv.es](https://ific.uv.es/fisicaenaccion/actas04/6%20-%20Conferencias.pdf)

**\[13\]** Pérez Gómez, R. (2021). The Alhambra or the endless search
for beauty. Patronato de la Alhambra y Generalife.
[alhambra-patronato.es](https://www.alhambra-patronato.es/en/the-alhambra-or-the-endless-search-for-beauty)

**\[14\]** Pérez-Gómez, R. and Ruiz, C. (2000). Chromatic plane
compositions. *Visual Mathematics*, 2(1), paper 3. zbMATH 0948.52007.

**\[15\]** Arredondo Carrasco, J., Bolton Muñoz, M. et al. (2019).
Principales polígonos nazaríes. Coursework, Universidad de Santiago de
Chile.
[doctmat.usach.cl](http://www.doctmat.usach.cl/dmcc/museo-laboratorio/images/Trabajos/Poligonos%20nazaries.pdf)
