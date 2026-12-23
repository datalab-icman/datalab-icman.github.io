# Plane symmetry groups

  

## 1 Isometries of the plane

An isometry of the Euclidean plane, identified with \\\mathbb{C}\\, is a
map of one of two forms, \\z \mapsto az + b\\ (direct) or \\z \mapsto
a\bar z + b\\ (opposite), with \\\|a\| = 1\\ and \\b \in \mathbb{C}\\;
alhamRa stores it as a list with elements `a`, `b` and `rev`, the last
`TRUE` for an opposite map. A direct isometry with \\a = 1\\ is the
translation by \\b\\, and one with \\a \neq 1\\ is the rotation by
\\\arg a\\ about its fixed point \\b/(1 - a)\\. An opposite isometry is
written with \\a = w^2\\, where \\w = e^{i \arg(a)/2}\\ is a unit
vector; its square is \\ f(f(z)) = w^2\\\overline{w^2 \bar z + b} + b =
z + 2gw, \qquad g = \operatorname{Re}(b\bar w), \\ so \\f\\ is a glide
reflection of length \\g\\ along the line with direction \\w\\ through
the point \\\tfrac{i}{2}\operatorname{Im}(b\bar w)\\w\\, and the
reflection in that line when \\g = 0\\. A plane group \\G\\ is a
discrete group of isometries. Its translations form a normal subgroup
\\T\\, and the map that sends \\z \mapsto az + b\\ and \\z \mapsto a\bar
z + b\\ to their linear parts \\z \mapsto az\\ and \\z \mapsto a\bar z\\
is a homomorphism from \\G\\ onto a finite subgroup \\P\\ of the
orthogonal group \\O(2)\\, the point group, whose kernel is \\T\\, so
that \\P \cong G/T\\. The three families of plane groups differ by
\\T\\: it is trivial for the rosette groups, infinite cyclic for the
frieze groups, and a lattice of rank 2 for the wallpaper groups
[\[1\]](#ref1), [\[3\]](#ref3).

``` r
set.seed(1)
w <- exp(1i * runif(1, 0, pi))
b <- complex(real = rnorm(1), imaginary = rnorm(1))
f <- function(z) w^2 * Conj(z) + b
z <- complex(real = rnorm(1000), imaginary = rnorm(1000))
g <- Re(b * Conj(w))
# The square is the translation by 2 g w, and the axis is moved along itself by g w.
square_err <- max(Mod(f(f(z)) - z - 2 * g * w))
axis <- 0.5i * Im(b * Conj(w)) * w + seq(-3, 3, length.out = 50) * w
axis_err <- max(Mod(f(axis) - axis - g * w))
```

For a random opposite isometry the identity \\f \circ f = t\_{2gw}\\,
where \\t_c\\ denotes the translation by \\c\\, holds on 1,000 random
points to within \\1 \times 10^{-15}\\, and \\f\\ moves 50 points of its
axis by \\gw\\ to within \\7 \times 10^{-16}\\.

  

## 2 Rosette groups

A finite group of isometries fixes the centroid of every orbit, because
it permutes the points of the orbit; placing that point at the origin,
the group becomes a finite subgroup of \\O(2)\\, and such a subgroup is
either the cyclic group \\C_n\\ of the rotations by \\2\pi k/n\\, of
order \\n\\, or the dihedral group \\D_n\\, which adds \\n\\ reflections
in lines through the centre and has order \\2n\\. Weyl attributes the
observation to Leonardo da Vinci, who used it to list the possible
symmetries of a central building [\[4\]](#ref4).
`rosette_group(n, dihedral)` builds both families, and
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
lays the orbit of a motif under any of them.

``` r
ros <- list(rosette_group(3), rosette_group(3, TRUE), rosette_group(5), rosette_group(5, TRUE),
            rosette_group(8), rosette_group(8, TRUE))
ps <- lapply(ros, function(G) panel(quiet_plot(G), paste0("Orbifold ", G$orbifold, ", order ", G$point_group_order)))
patchwork::wrap_plots(ps, ncol = 3) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Red lines are mirrors; the black polygon marks the centre, with as many sides as the order of the rotations",
    "(a lens for a half-turn); the shaded sector is a fundamental domain, of angle 2 pi divided by the order of",
    "the group; gold and blue pennants are direct and reversed images of one motif (rosette_group and",
    "symmetrize of alhamRa).")), theme = caption_theme)
```

![Rosette groups C3, D3, C5, D5, C8 and
D8](figure/plane-groups/rosettes-1.png)

Rosette groups C3, D3, C5, D5, C8 and D8

  

## 3 Frieze groups

A frieze group has the translations \\T = \\t\_{ka} : k \in
\mathbb{Z}\\\\ along one axis, which is taken horizontal, with \\a \>
0\\ the period. A linear part must map the axis to itself, so the point
group lies in the group of order 4 formed by the identity, the half-turn
\\z \mapsto -z\\, the reflection in the axis \\z \mapsto \bar z\\ and
the reflection in its normal \\z \mapsto -\bar z\\, and the seven frieze
groups arise from the subgroups of that group and from the choice, for
an opposite linear part, between a reflection and a glide reflection.
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md)
accepts the symbols of the International Tables, Conway’s orbifold
symbols, and the names of motions, such as hop, step and sidle, that
Conway, Burgiel and Goodman-Strauss give to the seven groups
[\[1\]](#ref1).

``` r
fr <- plane_groups("frieze")
knitr::kable(data.frame(Symbol = fr$group, Orbifold = tex_orb(fr$orbifold), `Conway name` = cap1(fr$conway),
                        `Point group` = fr$point_group, Order = fr$point_group_order, check.names = FALSE),
             align = "lllcr", caption = "The seven frieze groups")
```

| Symbol | Orbifold                        | Conway name    | Point group | Order |
|:-------|:--------------------------------|:---------------|:-----------:|------:|
| p111   | \\\mathrm{\infty \infty }\\     | Hop            |     C1      |     1 |
| p1a1   | \\\mathrm{\infty x}\\           | Step           |     D1      |     2 |
| pm11   | \\\mathrm{{\*}\infty \infty }\\ | Sidle          |     D1      |     2 |
| p1m1   | \\\mathrm{\infty {\*}}\\        | Jump           |     D1      |     2 |
| p112   | \\\mathrm{22\infty }\\          | Spinning hop   |     C2      |     2 |
| pma2   | \\\mathrm{2{\*}\infty }\\       | Spinning sidle |     D2      |     4 |
| pmm2   | \\\mathrm{{\*}22\infty }\\      | Spinning jump  |     D2      |     4 |

The seven frieze groups

``` r
ps <- lapply(fr$group, function(g) {
  G <- frieze_group(g)
  panel(quiet_plot(G, cells = 4), paste0("Orbifold ", G$orbifold, ", ", G$conway))
})
patchwork::wrap_plots(ps, ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Four periods of each group; solid red lines are mirrors and dashed red lines glide axes; black lenses",
    "mark centres of half-turns; gold and blue pennants are direct and reversed images of one motif",
    "(frieze_group of alhamRa).")), theme = caption_theme)
```

![The seven frieze groups](figure/plane-groups/friezes-1.png)

The seven frieze groups

  

## 4 Lattices and the crystallographic restriction

The translations of a wallpaper group form a lattice \\\Lambda = \\iu +
jv : i, j \in \mathbb{Z}\\\\ spanned by two independent vectors \\u, v
\in \mathbb{C}\\. For \\g \in G\\ with linear part \\A\\ and
\\t\_\lambda \in T\\, the conjugate \\g\\t\_\lambda\\g^{-1}\\ is the
translation \\t\_{A\lambda}\\, so every element of the point group maps
\\\Lambda\\ onto itself and is represented in the basis \\(u, v)\\ by an
integer matrix. Its trace is therefore an integer, and for a rotation by
\\\theta\\ the trace is \\2\cos\theta\\, which restricts \\\theta\\ to
multiples of \\\pi/3\\ or \\\pi/2\\; this is the crystallographic
restriction.

``` r
n <- 1:12
tr <- 2 * cos(2 * pi / n)
allowed <- n[abs(tr - round(tr)) < 1e-12]
wp <- plane_groups("wallpaper")
lat_order <- c("oblique", "rectangular", "centred rectangular", "square", "hexagonal")
lat <- do.call(rbind, lapply(lat_order, function(l) {
  s <- wp[wp$lattice == l, ]
  data.frame(Lattice = cap1(l), `Point group of the lattice` = s$point_group[which.max(s$point_group_order)],
             Groups = length(s$group), Members = paste(s$group, collapse = ", "), check.names = FALSE)
}))
knitr::kable(lat, align = "lcrl", caption = "The five lattice types and the wallpaper groups of each")
```

| Lattice             | Point group of the lattice | Groups | Members                 |
|:--------------------|:--------------------------:|-------:|:------------------------|
| Oblique             |             C2             |      2 | p1, p2                  |
| Rectangular         |             D2             |      5 | pm, pg, pmm, pmg, pgg   |
| Centred rectangular |             D2             |      2 | cm, cmm                 |
| Square              |             D4             |      3 | p4, p4m, p4g            |
| Hexagonal           |             D6             |      5 | p3, p3m1, p31m, p6, p6m |

The five lattice types and the wallpaper groups of each

Among the orders \\n = 1, \dots, 12\\, the trace \\2\cos(2\pi/n)\\ is an
integer only for \\n \in \\1, 2, 3, 4, 6\\\\, so no lattice admits a
rotation of order 5 or of any order above 6. A lattice basis is reduced
when \\\|u\| \le \|v\| \le \|u \pm v\|\\, and the Lagrange-Gauss
algorithm finds one by subtracting the nearest integer multiple of the
shorter vector from the longer until no subtraction shortens it. The
symmetry of a reduced basis sorts lattices into the five types of the
table: oblique, rectangular (\\u \perp v\\), centred rectangular (a
rectangular lattice with an extra point at the centre of each cell),
square and hexagonal. The point group of each lattice, its holohedry, is
the largest point group of the wallpaper groups of that type.
`wallpaper_group(group, a, b, angle)` takes the lengths of the
conventional basis and the angle between its vectors, which the lattice
type fixes in part; the free ones default to \\b = 1.3a\\ and an angle
of 75 degrees for the oblique lattice, and \\b = 1.5a\\ for the
rectangular and centred rectangular lattices.

  

## 5 Wallpaper groups

Seventeen groups have a lattice of translations. Fedorov enumerated them
in 1891 [\[3\]](#ref3), and Pólya gave them again in 1924 with a chart
that illustrates each group by a tiling [\[6\]](#ref6), whose seventeen
tilings Escher redrew in a copybook in 1937 [\[8\]](#ref8).
Schattschneider [\[3\]](#ref3) and Washburn and Crowe [\[7\]](#ref7)
give flow charts for recognising the group of a pattern by eye. The
symbols in the table below are those of the International Tables
[\[5\]](#ref5); the short symbol starts with `p` for a primitive cell or
`c` for a centred one, then gives the highest order of rotation, and
then the elements perpendicular to and inclined to the first axis, `m`
for a mirror and `g` for a glide reflection.

``` r
knitr::kable(data.frame(Symbol = wp$group, `Full symbol` = wp$full, Orbifold = tex_orb(wp$orbifold), Lattice = cap1(wp$lattice),
                        `Point group` = wp$point_group, Order = wp$point_group_order, check.names = FALSE),
             align = "lllllr", caption = "The 17 wallpaper groups")
```

| Symbol | Full symbol | Orbifold              | Lattice             | Point group | Order |
|:-------|:------------|:----------------------|:--------------------|:------------|------:|
| p1     | p1          | \\\mathrm{o}\\        | Oblique             | C1          |     1 |
| p2     | p2          | \\\mathrm{2222}\\     | Oblique             | C2          |     2 |
| pm     | p1m1        | \\\mathrm{{\*}{\*}}\\ | Rectangular         | D1          |     2 |
| pg     | p1g1        | \\\mathrm{xx}\\       | Rectangular         | D1          |     2 |
| cm     | c1m1        | \\\mathrm{{\*}x}\\    | Centred rectangular | D1          |     2 |
| pmm    | p2mm        | \\\mathrm{{\*}2222}\\ | Rectangular         | D2          |     4 |
| pmg    | p2mg        | \\\mathrm{22{\*}}\\   | Rectangular         | D2          |     4 |
| pgg    | p2gg        | \\\mathrm{22x}\\      | Rectangular         | D2          |     4 |
| cmm    | c2mm        | \\\mathrm{2{\*}22}\\  | Centred rectangular | D2          |     4 |
| p4     | p4          | \\\mathrm{442}\\      | Square              | C4          |     4 |
| p4m    | p4mm        | \\\mathrm{{\*}442}\\  | Square              | D4          |     8 |
| p4g    | p4gm        | \\\mathrm{4{\*}2}\\   | Square              | D4          |     8 |
| p3     | p3          | \\\mathrm{333}\\      | Hexagonal           | C3          |     3 |
| p3m1   | p3m1        | \\\mathrm{{\*}333}\\  | Hexagonal           | D3          |     6 |
| p31m   | p31m        | \\\mathrm{3{\*}3}\\   | Hexagonal           | D3          |     6 |
| p6     | p6          | \\\mathrm{632}\\      | Hexagonal           | C6          |     6 |
| p6m    | p6mm        | \\\mathrm{{\*}632}\\  | Hexagonal           | D6          |    12 |

The 17 wallpaper groups

[`plot()`](https://rdrr.io/r/graphics/plot.default.html) of a
`plane_group` draws the elements of one conventional cell in the style
of the International Tables, together with a fundamental domain and the
orbit of a motif without symmetry, a pennant whose direct copies are
gold and whose reversed copies are blue.

``` r
ps <- lapply(wp$group, function(g) {
  G <- wallpaper_group(g)
  panel(quiet_plot(G), paste0("Orbifold ", G$orbifold))
})
# Rows of six oblique, rectangular and square groups, then the five hexagonal
# groups, whose cells are wider than they are tall.
rows <- list(patchwork::wrap_plots(ps[1:6], nrow = 1), patchwork::wrap_plots(ps[7:12], nrow = 1),
             patchwork::wrap_plots(ps[13:17], nrow = 1))
patchwork::wrap_plots(rows, ncol = 1, heights = c(1.15, 1, 0.85)) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "One conventional cell of each group, with the default lattice parameters of wallpaper_group; solid red",
    "lines are mirrors and dashed red lines glide axes; black lens, triangle, square and hexagon mark centres",
    "of rotations of order 2, 3, 4 and 6; the shaded polygon is a fundamental domain; gold and blue pennants",
    "are direct and reversed images of one motif (plane_group of alhamRa).")), theme = caption_theme)
```

![Symmetry elements of the 17 wallpaper
groups](figure/plane-groups/wallpaper-diagrams-1.png)

Symmetry elements of the 17 wallpaper groups

Groups with the same point group differ in the position of their
elements, which the diagrams make visible. The groups \\pm\\, \\pg\\ and
\\cm\\ share the point group \\D_1\\, but the reflections of \\pm\\ are
mirrors, those of \\pg\\ are glides only, and \\cm\\ has mirrors with
glide axes halfway between them, forced by its centred lattice. Among
the four groups with point group \\D_2\\, \\pmm\\ has mirrors in both
directions, \\pmg\\ mirrors in one and glides in the other, \\pgg\\
glides only, and \\cmm\\ mirrors in both directions with half-turn
centres both on and off the mirrors. The pairs \\p4m\\ and \\p4g\\, and
\\p3m1\\ and \\p31m\\, are separated by whether every rotation centre of
highest order lies on a mirror: in \\p4g\\ the four-fold centres lie off
the mirrors, and in \\p31m\\ one class of three-fold centres does. The
classifier of
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
separates the groups by these distinctions among the elements found in a
pattern.

  

## 6 Orbifold notation and the magic theorem

The quotient of the plane by a plane group is an orbifold, a surface
with cone points and mirror boundaries, and Conway’s symbol describes it
from its features [\[2\]](#ref2), [\[1\]](#ref1): an `o` for each
handle, a digit \\n\\ for each cone point of order \\n\\ (the image of a
centre of rotations of order \\n\\ that lies on no mirror), a `*` for
each mirror boundary followed by the orders of its corner points (the
images of centres on mirrors), and an `x` for each cross-cap, which
records a glide reflection along a path that crosses no mirror. Each
feature has a cost: 2 for `o`, 1 for `*` and for `x`, \\(n - 1)/n\\ for
a cone point and \\(n - 1)/(2n)\\ for a corner point, with 1 and 1/2 for
\\n = \infty\\. The Euler characteristic of the orbifold is \\\chi = 2 -
\mathrm{cost}\\, and a group of the Euclidean plane has \\\chi = 0\\, so
its symbol costs exactly 2. Conway calls this the magic theorem, and
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md)
evaluates it.

The theorem can be run in reverse. Every symbol of cost 2 is generated
below: at most one `o`, two `*` or two `x`, since each costs at least 1,
cone orders and corner orders from 2 to 60, and the condition that the
total cost equal 2 exactly. Corner points are recorded as a multiset;
for every symbol of cost 2 the corners of a mirror boundary admit a
single cyclic order up to reversal, so the multiset determines the
symbol.

``` r
# Multisets of orders from ord, listed in the order of ord, whose summed cost
# under f stays at most bound.
multisets <- function(ord, f, bound) {
  out <- list(list(m = numeric(0), c = 0))
  grow <- function(prefix, cost, start) {
    for (i in start:length(ord)) {
      c2 <- cost + f(ord[i])
      if (c2 > bound + 1e-12) next
      m <- c(prefix, ord[i])
      out[[length(out) + 1L]] <<- list(m = m, c = c2)
      grow(m, c2, i)
    }
  }
  grow(numeric(0), 0, 1)
  out
}
cone_f <- function(n) if (is.infinite(n)) 1 else (n - 1) / n
corner_f <- function(n) cone_f(n) / 2
lab <- function(m) paste(ifelse(is.infinite(m), "\u221e", as.character(m)), collapse = "")
cost_two <- function(ord) {
  cones <- multisets(ord, cone_f, 2)
  corners <- multisets(ord, corner_f, 1)
  sym <- character(0)
  for (h in 0:1) for (k in 0:2) for (s in 0:2) for (cn in cones) {
    r <- 2 - (2 * h + k + s + cn$c)
    if (r < -1e-12) next
    head <- paste0(strrep("o", h), lab(cn$m))
    if (s == 0 && abs(r) < 1e-12) sym <- c(sym, paste0(head, strrep("x", k)))
    if (s == 1) for (co in corners) if (abs(co$c - r) < 1e-12) sym <- c(sym, paste0(head, "*", lab(co$m), strrep("x", k)))
    if (s == 2 && abs(r) < 1e-12) sym <- c(sym, paste0(head, "**", strrep("x", k)))
  }
  unique(sym)
}
finite <- cost_two(60:2)
with_inf <- setdiff(cost_two(c(60:2, Inf)), finite)
pg <- plane_groups()
same_wallpaper <- setequal(finite, pg$orbifold[pg$kind == "wallpaper"])
same_frieze <- setequal(with_inf, pg$orbifold[pg$kind == "frieze"])
cost_check <- max(abs(vapply(c(finite, with_inf), orbifold_cost, numeric(1)) - 2))
```

The enumeration returns 17 symbols with finite orders, and they coincide
with the orbifold symbols of the 17 wallpaper groups (the two sets are
equal); allowing the order \\\infty\\ adds 7 symbols, \\\mathrm{22\infty
}\\, \\\mathrm{\infty \infty }\\, \\\mathrm{{\*}22\infty }\\,
\\\mathrm{{\*}\infty \infty }\\, \\\mathrm{2{\*}\infty }\\,
\\\mathrm{\infty {\*}}\\, \\\mathrm{\infty x}\\, which coincide with
those of the seven frieze groups (the two sets are equal), and
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md)
gives 2 for every one of them to within \\2 \times 10^{-16}\\. No order
above 6 occurs, as the cone-only symbols already show: three cone points
of orders \\p\\, \\q\\, \\r\\ cost 2 exactly when \\1/p + 1/q + 1/r =
1\\, whose solutions \\(3, 3, 3)\\, \\(2, 4, 4)\\ and \\(2, 3, 6)\\ are
the groups \\p3\\, \\p4\\ and \\p6\\.

The same arithmetic covers the other two geometries. A symbol of cost
below 2 has \\\chi \> 0\\ and describes a finite group of the sphere of
order \\2/\chi\\; the rosette groups, seen as groups of the sphere that
fix two poles, have the symbols \\nn\\ and \\{\*}nn\\. A symbol of cost
above 2 describes a group of the hyperbolic plane, whose fundamental
domain has area \\-2\pi\chi\\ by the Gauss-Bonnet theorem.

``` r
ord_D6 <- 2 / (2 - orbifold_cost("*66"))
ord_532 <- 2 / (2 - orbifold_cost("*532"))
chi_237 <- 2 - orbifold_cost("*237")
area_gb <- -2 * pi * chi_237
area_triangle <- pi - (pi / 2 + pi / 3 + pi / 7)
```

The symbol \\{\*}66\\ gives the order 12 of \\D_6\\, and \\{\*}532\\ the
order 120 of the full symmetry group of the icosahedron. The symbol
\\{\*}237\\ costs \\2 + 1/84\\, so \\\chi = -1/84\\ and the Gauss-Bonnet
area is \\\pi/42\\; the fundamental domain of that group is the
hyperbolic triangle with angles \\\pi/2\\, \\\pi/3\\ and \\\pi/7\\,
whose area \\\pi - (\pi/2 + \pi/3 + \pi/7)\\ equals the Gauss-Bonnet
value to within \\6 \times 10^{-16}\\.

  

## 7 Fundamental domains

A fundamental domain of \\G\\ is a closed region whose images under
\\G\\ cover the plane and overlap only on their boundaries.
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)
returns the Dirichlet domain \\ D(p_0) = \\z \in \mathbb{C} : \|z -
p_0\| \le \|z - g(p_0)\| \\ \text{for all } g \in G\\ \\ of a point
\\p_0\\ with trivial stabiliser, the convex polygon of points closer to
\\p_0\\ than to any other point of its orbit; \\p_0\\ is chosen from a
grid of the conventional cell so that the domain lies inside the cell
where possible. A fundamental domain contains one point of every orbit,
and a primitive cell of \\\Lambda\\ contains \\\|P\|\\ points of a
generic orbit, so the area of \\D(p_0)\\ equals the area of a primitive
cell divided by \\\|P\|\\; this identity is checked for every group in
the last section. The domain of a frieze group is cut to the strip
\\\|\operatorname{Im} z\| \le a/2\\, and that of a rosette group is the
sector of angle \\2\pi/\|G\|\\.

  

## 8 Patterns from a motif

`symmetrize(motif, group, window)` returns the images \\g(M)\\ of a
motif \\M\\ under the elements of a group whose centroids fall in a
window, as a tiling whose tiles record the element and whether the image
is direct or reversed. The group of the resulting pattern contains
\\G\\, and it equals \\G\\ when the motif has no symmetry of its own
that the group could combine with its elements. A motif that has such a
symmetry can enlarge the group: a square centred on a diagonal of the
cell is mapped onto itself by the reflection in that diagonal, and that
reflection, combined with the four-fold rotations of \\p4\\, gives the
group \\p4m\\.

``` r
square <- cbind(c(0.1, 0.3, 0.3, 0.1), c(0.1, 0.1, 0.3, 0.3))
pat <- list(symmetrize(group = "p4", window = 2.6), symmetrize(square, "p4", window = 2.6))
found <- lapply(pat, identify_symmetry)
ps <- lapply(seq_along(pat), function(k) {
  panel(quiet_plot(found[[k]], pat[[k]], fill = "#C9A227"),
        c("Pennant under p4", "Square on the diagonal under p4")[k]) +
    labs(title = paste("Group of the pattern:", found[[k]]$group))
})
patchwork::wrap_plots(ps, ncol = 2) +
  patchwork::plot_annotation(caption = wrap90(paste(
    "Images of each motif under the elements of p4 whose centroids fall in a disc of radius 2.6, with the",
    "symmetry elements of the group that identify_symmetry finds in the pattern drawn over it: red lines are",
    "mirrors, dashed red lines glide axes, black lenses and squares centres of half-turns and quarter-turns",
    "(symmetrize and plot of a symmetry_group of alhamRa).")), theme = caption_theme)
```

![Orbits of two motifs under the group
p4](figure/plane-groups/motifs-1.png)

Orbits of two motifs under the group p4

The pennant gives a pattern with group p4, whose only elements besides
translations are rotation centres, and the square on the diagonal a
pattern with group p4m, with mirrors in the axes and the diagonals of
the cell and glide axes between them; every copy of the square is
direct, since each reversed image coincides with a direct one.
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
does not test whether the images overlap, so a motif that crosses a
mirror or a rotation centre gives overlapping copies.

  

## 9 Validation of the catalogue

Each wallpaper group is checked on four counts: the number of its cosets
modulo the lattice must equal the order of its point group, the area of
its fundamental domain times that order must equal the area of a
primitive cell, and
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
must return the group from the pattern of
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
read as polygons and read as bare vertices. The frieze and rosette
groups are checked on the last two counts.

``` r
val <- do.call(rbind, lapply(wp$group, function(g) {
  G <- wallpaper_group(g)
  cell <- abs(Im(G$lattice[1] * Conj(G$lattice[2])))
  ratio <- abs(alhamRa:::.signed_area(G$fundamental_domain)) * G$point_group_order / cell
  p <- symmetrize(group = G, window = 5)
  data.frame(Group = g, Cosets = length(G$elements), `Point group order` = G$point_group_order,
             `Domain area ratio` = sprintf("%.12f", ratio), Tiles = nrow(p$tiles),
             `From polygons` = identify_symmetry(p)$group,
             `From vertices` = identify_symmetry(p$coords[, c("x", "y")])$group, check.names = FALSE)
}))
knitr::kable(val, align = "lrrrrll",
             caption = "Cosets, fundamental-domain areas and identification of the 17 wallpaper groups")
```

| Group | Cosets | Point group order | Domain area ratio | Tiles | From polygons | From vertices |
|:------|-------:|------------------:|------------------:|------:|:--------------|:--------------|
| p1    |      1 |                 1 |    1.000000000000 |    64 | p1            | p1            |
| p2    |      2 |                 2 |    1.000000000000 |   130 | p2            | p2            |
| pm    |      2 |                 2 |    1.000000000000 |   102 | pm            | pm            |
| pg    |      2 |                 2 |    1.000000000000 |   104 | pg            | pg            |
| cm    |      2 |                 2 |    1.000000000000 |   210 | cm            | cm            |
| pmm   |      4 |                 4 |    1.000000000000 |   212 | pmm           | pmm           |
| pmg   |      4 |                 4 |    1.000000000000 |   212 | pmg           | pmg           |
| pgg   |      4 |                 4 |    1.000000000000 |   210 | pgg           | pgg           |
| cmm   |      4 |                 4 |    1.000000000000 |   416 | cmm           | cmm           |
| p4    |      4 |                 4 |    1.000000000000 |   316 | p4            | p4            |
| p4m   |      8 |                 8 |    1.000000000000 |   624 | p4m           | p4m           |
| p4g   |      8 |                 8 |    1.000000000000 |   628 | p4g           | p4g           |
| p3    |      3 |                 3 |    1.000000000000 |   282 | p3            | p3            |
| p3m1  |      6 |                 6 |    1.000000000000 |   552 | p3m1          | p3m1          |
| p31m  |      6 |                 6 |    1.000000000000 |   540 | p31m          | p31m          |
| p6    |      6 |                 6 |    1.000000000000 |   552 | p6            | p6            |
| p6m   |     12 |                12 |    1.000000000000 |  1104 | p6m           | p6m           |

Cosets, fundamental-domain areas and identification of the 17 wallpaper
groups

``` r
fr_ok <- vapply(fr$group, function(g) {
  p <- symmetrize(group = g, window = 6)
  identify_symmetry(p)$group == g && identify_symmetry(p$coords[, c("x", "y")])$group == g
}, logical(1))
ros_names <- c(paste0("C", 1:8), paste0("D", 1:8))
ros_ok <- vapply(ros_names, function(g) {
  p <- symmetrize(group = g)
  identify_symmetry(p)$group == g && identify_symmetry(p$coords[, c("x", "y")])$group == g
}, logical(1))
```

All 17 groups have as many cosets as the order of their point group, the
area ratio is 1 to the twelve digits shown, and both readings of every
pattern return the group from which it was built. The same holds for 7
of the 7 frieze groups and for 16 of the 16 rosette groups from \\C_1\\
to \\D_8\\. The detection behind the last two columns, and its behaviour
under noise, under rigid motions and on finite patches, is the subject
of the article on symmetry detection.

  

## 10 Limits of the constructions

The groups are discrete, so continuous symmetries, such as the rotations
of a circle, are outside the catalogue, and
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md)
accepts orders up to 360. Colour groups are not constructed here; the
coloured groups of a pattern are found by
`identify_symmetry(colour = TRUE)` and discussed in the articles on
Nasrid mosaics and on symmetry detection. The Dirichlet domain is a
convex fundamental domain chosen by a search over a grid of the cell,
and it is not the asymmetric unit tabulated in the International Tables
[\[5\]](#ref5). The enumeration of orbifold symbols bounds the orders at
60; the argument that orders above 6 never give cost 2 is the
Diophantine one sketched above and given in full by Conway, Burgiel and
Goodman-Strauss [\[1\]](#ref1). Groups of the hyperbolic plane, whose
symbols cost more than 2, appear in the article on Escher’s mathematics.

``` r
# The catalogue, one group, its elements and its diagram.
plane_groups()
G <- wallpaper_group("p4g")
summary(G)
plot(G)

# A pattern from a motif, and its group.
p <- symmetrize(group = G, window = 6)
identify_symmetry(p)
orbifold_cost("4*2")
```

  

## References

**\[1\]** Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008).
*The Symmetries of Things*. A K Peters, Wellesley. ISBN
978-1-56881-220-5.

**\[2\]** Conway, J. H. (1992). The orbifold notation for surface
groups. In Liebeck, M. W. and Saxl, J. (eds.), *Groups, Combinatorics
and Geometry*, pp. 438-447. Cambridge University Press.
[doi:10.1017/CBO9780511629259.038](https://doi.org/10.1017/CBO9780511629259.038)

**\[3\]** Schattschneider, D. (1978). The plane symmetry groups: their
recognition and notation. *The American Mathematical Monthly*, 85(6),
439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

**\[4\]** Weyl, H. (1952). *Symmetry*. Princeton University Press,
Princeton. Paperback reissue, ISBN 978-0-691-02374-8.

**\[5\]** Aroyo, M. I. (ed.) (2016). *International Tables for
Crystallography, Volume A: Space-group symmetry*, 6th edition.
International Union of Crystallography, Chester.
[doi:10.1107/97809553602060000114](https://doi.org/10.1107/97809553602060000114)

**\[6\]** Pólya, G. (1924). Über die Analogie der Kristallsymmetrie in
der Ebene. *Zeitschrift für Kristallographie*, 60(1-6), 278-282.
[doi:10.1524/zkri.1924.60.1.278](https://doi.org/10.1524/zkri.1924.60.1.278)

**\[7\]** Washburn, D. K. and Crowe, D. W. (1988). *Symmetries of
Culture: Theory and Practice of Plane Pattern Analysis*. University of
Washington Press, Seattle. ISBN 978-0-295-97084-4.

**\[8\]** Schattschneider, D. (2010). The mathematical side of M. C.
Escher. *Notices of the American Mathematical Society*, 57(6), 706-718.
[ams.org](https://www.ams.org/notices/201006/rtx100600706p.pdf)
