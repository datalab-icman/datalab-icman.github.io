# Colour symmetry

A colouring of a pattern adds to its symmetry a second question, whether
a symmetry of the outlines keeps the colours, exchanges them or mixes
them, and the tilework of the Alhambra uses colour in all three ways.
The theory of perfect colourings, in which every symmetry of the
outlines permutes the colours, is set out by Grünbaum and Shephard
[\[1\]](#ref1) and applied to the analysis of ornament by Washburn and
Crowe [\[2\]](#ref2), who classify the two-colour patterns into 46 types
in the plane and 17 types along a strip. This article tests colourings
with
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md),
enumerates the two-colourings of a group with
[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md),
derives the number of these colourings from the orbifold presentation of
the group [\[3\]](#ref3)[\[4\]](#ref4), recovers the 46 and the 17 types
as orbits of the affine normaliser, and applies the results to the
historical Nasrid colourings and to the interlace of a star pattern.

  

## 1 Perfect colourings

Let \\P\\ be a pattern of tiles with symmetry group \\G\\, and let a
colouring \\c\\ assign to every tile \\T\\ one of \\k\\ colours, each
used at least once. The colouring is perfect when every \\g \in G\\
induces a permutation \\\pi_g\\ of the colours with \\c(gT) =
\pi_g(c(T))\\ for every tile, and its colour group \\K\\ is the subgroup
of the symmetries that keep every colour.

Proposition 1 (colour group of a perfect colouring). If \\c\\ is
perfect, the map \\g \mapsto \pi_g\\ is a homomorphism from \\G\\ to the
symmetric group \\S_k\\ with kernel \\K\\, so that \\K\\ is normal in
\\G\\ and \\G/K\\ is isomorphic to the group of permutations
\\\\\pi_g\\\\. If, moreover, \\G\\ permutes the colours transitively,
then \\k = \[G : G_a\]\\, where \\G_a\\ is the subgroup of the
symmetries that map the colour \\a\\ to itself, and \\K \le G_a\\.

*Proof.* For \\g, h \in G\\ and every tile \\T\\, \\\pi\_{gh}(c(T)) =
c(ghT) = \pi_g(c(hT)) = \pi_g(\pi_h(c(T)))\\, and since every colour is
the colour of some tile, \\\pi\_{gh} = \pi_g \pi_h\\. The kernel of a
homomorphism is normal, and the first isomorphism theorem gives \\G/K
\cong \\\pi_g\\\\. The group \\G\\ acts on the colours through \\g
\mapsto \pi_g\\, and when the action is transitive the orbit-stabiliser
theorem gives \\k = \[G : G_a\]\\; an element of \\K\\ fixes every
colour, so \\K \le G_a\\. \\\square\\

[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
tests a colouring on the lattice vectors and on the coset
representatives of \\G\\ modulo its lattice, which generate \\G\\, by
matching every tile of the patch with the tile at its image and
recording the pairs of colours; a symmetry induces a permutation when
these pairs define a bijection. The four named Nasrid tiles of
`nasrid_mosaic(colouring = "historical")`, whose sources and colourings
are discussed in the article on Nasrid mosaics, give the following
results.

``` r
named <- c("hueso", "avion", "pajarita", "petalo")
nasrid <- lapply(setNames(named, named), nasrid_mosaic, window = 6, colouring = "historical")
perfect <- do.call(rbind, lapply(named, function(k) {
  m <- nasrid[[k]]
  cp <- colour_permutations(m)
  K <- identify_symmetry(m, colour = TRUE)
  lat <- cp[cp$type == "Translation", ]
  data.frame(tile = k, G = attr(cp, "group")$group, colours = length(unique(m$tiles$colour)),
             perfect = attr(cp, "perfect"), induced = sum(cp$well_defined), tested = nrow(cp),
             swaps = sum(cp$well_defined & grepl("1>2", cp$permutation)), K = K$group,
             translations = if (all(lat$well_defined) && all(!grepl("1>2", lat$permutation))) "all" else
               if (all(lat$well_defined)) "half" else "not permuted")
}))
```

``` r
knitr::kable(data.frame(Tile = c(hueso = "Hueso", avion = "Avion", pajarita = "Pajarita", petalo = "Petalo")[perfect$tile],
                        `Group of the outlines` = perfect$G, Colours = perfect$colours,
                        Perfect = ifelse(perfect$perfect, "yes", "no"),
                        `Generators inducing a permutation` = paste(perfect$induced, "of", perfect$tested),
                        `Generators exchanging the colours` = ifelse(perfect$perfect, as.character(perfect$swaps), "not defined"),
                        `Colour group` = perfect$K, check.names = FALSE), row.names = FALSE,
             caption = "Historical colourings of the named Nasrid tiles")
```

| Tile     | Group of the outlines | Colours | Perfect | Generators inducing a permutation | Generators exchanging the colours | Colour group |
|:---------|:----------------------|--------:|:--------|:----------------------------------|:----------------------------------|:-------------|
| Hueso    | p4g                   |       4 | no      | 2 of 10                           | not defined                       | pmm          |
| Avion    | p4g                   |       2 | yes     | 10 of 10                          | 4                                 | cmm          |
| Pajarita | p6                    |       2 | yes     | 8 of 8                            | 3                                 | p3           |
| Petalo   | cm                    |       2 | yes     | 4 of 4                            | 2                                 | pm           |

Historical colourings of the named Nasrid tiles

The colourings of the avión, pajarita and pétalo are perfect, each with
two colours, so that by Proposition 1 their colour groups have index 2
in the groups of the outlines: \\p4g\\ to \\cmm\\, \\p6\\ to \\p3\\ and
\\cm\\ to \\pm\\ respectively. The colouring of the hueso, in 4 colours,
is not perfect: only 2 of the 10 generators, the identity among them,
induce a permutation of its colours, and its colour group is \\pmm\\.

``` r
titles <- c(hueso = "Hueso", avion = "Avión", pajarita = "Pajarita", petalo = "Pétalo")
panels <- lapply(named, function(k) {
  m <- nasrid_mosaic(k, window = 2.4, colouring = "historical")
  co <- m$coords
  co$fill <- m$meta$palette[m$tiles$colour[match(co$id, m$tiles$id)]]
  r <- perfect[perfect$tile == k, ]
  ggplot(co, aes(x, y, group = id)) + geom_polygon(aes(fill = I(fill)), colour = "grey20", linewidth = 0.2) +
    coord_equal(xlim = c(-2.4, 2.4), ylim = c(-2.4, 2.4), expand = FALSE) + art +
    labs(title = paste0(titles[[k]], ", ", r$G, " to ", r$K))
})
wrap_plots(panels, nrow = 1) + plot_annotation(caption = wrap90(paste0(
  "nasrid_mosaic(colouring = \"historical\") for the four named tiles, with the group of the outlines and the colour ",
  "group from identify_symmetry(colour = TRUE); the hueso colouring is not perfect. Colour values are interpretive.")),
  theme = caption_theme)
```

![Historical colourings of four Nasrid
tiles](figure/colour-symmetry/nasrid-figure-1.png)

Historical colourings of four Nasrid tiles

  

## 2 Two-colourings and subgroups of index two

For two colours the permutations are the identity and the exchange, and
Proposition 1 reduces to a correspondence between colourings and
subgroups. Let \\P\\ consist of one orbit of tiles \\\\gT_0 : g \in
G\\\\ on which \\G\\ acts freely, as the patterns of
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
built from an asymmetric motif do, and let \\\mathrm{Hom}(G,
\mathbb{Z}\_2)\\ be the set of homomorphisms from \\G\\ to the group
\\\mathbb{Z}\_2 = \\0, 1\\\\ under addition modulo 2.

Proposition 2 (two-colourings). The perfect colourings of \\P\\ in two
colours, both used, taken up to the exchange of the colours, correspond
one to one to the subgroups of index 2 in \\G\\, and these to the
nonzero elements of \\\mathrm{Hom}(G, \mathbb{Z}\_2)\\, a vector space
over \\\mathbb{Z}\_2\\ of dimension \\d\\ equal to the rank of
\\G^{ab}/2G^{ab}\\, where \\G^{ab} = G/\[G, G\]\\ is the abelianisation
of \\G\\. The number of subgroups of index 2 in \\G\\ is therefore
\\2^d - 1\\.

*Proof.* A perfect two-colouring that uses both colours defines, by
Proposition 1, a homomorphism \\\phi: G \to S_2 \cong \mathbb{Z}\_2\\,
and \\\phi\\ is onto, since otherwise every tile \\gT_0\\ would take the
colour of \\T_0\\; its kernel \\K\\ has index 2, and the exchange of the
colours does not change \\\phi\\. Conversely, a subgroup \\H\\ of index
2 is the kernel of the homomorphism \\\phi_H\\ that sends \\H\\ to 0 and
its complement to 1, and colouring \\gT_0\\ by \\\phi_H(g)\\ is well
defined because the action is free; it is perfect with \\\pi_h\\ the
addition of \\\phi_H(h)\\, and its colour group is \\H\\. A homomorphism
onto \\\mathbb{Z}\_2\\ is determined by its kernel, which gives the
second correspondence. The sum of two homomorphisms to \\\mathbb{Z}\_2\\
is a homomorphism, every homomorphism to the abelian group
\\\mathbb{Z}\_2\\ of exponent 2 vanishes on \\\[G, G\]\\ and on the
squares, and so \\\mathrm{Hom}(G, \mathbb{Z}\_2) \cong
\mathrm{Hom}(G^{ab}/2G^{ab}, \mathbb{Z}\_2)\\, of dimension \\d\\.
\\\square\\

[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)
builds the pattern of
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
assigns 0 or 1 to the lattice vectors and to the coset representatives
other than the identity, colours the tile \\t\_{ij} g_e T_0\\ by
\\i\\\phi(t_1) + j\\\phi(t_2) + \phi(g_e)\\ modulo 2, \\t_1, t_2\\ the
lattice vectors and \\g_e\\ the coset representative, and keeps the
assignments under which every generator keeps all colours or exchanges
all of them, which are the homomorphisms. An independent value of \\d\\
follows from the orbifold symbol, which determines a presentation of the
group [\[4\]](#ref4): one generator \\c\\ of order \\n\\ for every cone
point of order \\n\\; for every mirror boundary with corners of orders
\\m_1, \dots, m_k\\, reflections \\r_0, \dots, r_k\\ with \\(r\_{l-1}
r_l)^{m_l} = 1\\ and a generator \\e\\ with \\e^{-1} r_0 e = r_k\\; a
generator \\x\\ for every crosscap and two generators for the handle of
\\\circ\\; and one global relation, the product of all the generators
\\c\\, all the generators \\e\\, the squares \\x^2\\ and the commutators
of the handle. Reduced modulo 2 and made abelian, a cone point of odd
order gives \\c = 0\\, a corner of odd order gives \\r\_{l-1} = r_l\\,
every boundary gives \\r_k = r_0\\, the global relation gives \\\sum c +
\sum e = 0\\, and \\d\\ is the number of generators minus the rank of
these relations over \\\mathbb{Z}\_2\\.

``` r
rank2 <- function(A) {
  A <- A %% 2L; r <- 0L
  for (j in seq_len(ncol(A))) {
    piv <- which(A[seq_len(nrow(A)) > r, j] == 1L) + r
    if (!length(piv)) next
    r <- r + 1L; A[c(r, piv[1]), ] <- A[c(piv[1], r), ]
    for (i in setdiff(which(A[, j] == 1L), r)) A[i, ] <- (A[i, ] + A[r, ]) %% 2L
    if (r == nrow(A)) break
  }
  r
}
# Rank of G^ab / 2 G^ab from the orbifold presentation, reduced modulo 2.
orbifold_d <- function(orb) {
  s <- gsub("x", "", orb); crosscaps <- nchar(orb) - nchar(s)
  handles <- nchar(s) - nchar(gsub("o", "", s)); s <- gsub("o", "", s)
  cones <- as.integer(strsplit(sub("\\*.*$", "", s), "")[[1]])
  bounds <- regmatches(s, gregexpr("\\*[0-9]*", s))[[1]]
  nv <- 0L; rel <- list()
  newv <- function() { nv <<- nv + 1L; nv }
  ci <- vapply(seq_along(cones), function(i) newv(), 0L)
  for (i in seq_along(cones)) if (cones[i] %% 2L == 1L) rel[[length(rel) + 1]] <- ci[i]
  ei <- integer(0)
  for (b in bounds) {
    m <- as.integer(strsplit(sub("\\*", "", b), "")[[1]]); k <- length(m)
    ri <- vapply(0:k, function(l) newv(), 0L)
    for (l in seq_len(k)) if (m[l] %% 2L == 1L) rel[[length(rel) + 1]] <- ri[c(l, l + 1)]
    if (k > 0) rel[[length(rel) + 1]] <- ri[c(1, k + 1)]
    ei <- c(ei, newv())
  }
  for (q in seq_len(crosscaps + 2L * handles)) newv()
  rel[[length(rel) + 1]] <- c(ci, ei)
  A <- matrix(0L, length(rel), nv)
  for (r in seq_along(rel)) for (v in rel[[r]]) A[r, v] <- (A[r, v] + 1L) %% 2L
  nv - rank2(A)
}
tcs <- lapply(setNames(c(wallpaper, friezes), c(wallpaper, friezes)), two_colourings)
dims <- data.frame(group = wallpaper, orbifold = vapply(wallpaper, function(g) tcs[[g]]$group$orbifold, ""),
                   d_enum = vapply(wallpaper, function(g) tcs[[g]]$dimension, 0),
                   subgroups = vapply(wallpaper, function(g) nrow(tcs[[g]]$table), 0L))
dims$d_pres <- vapply(dims$orbifold, orbifold_d, 0L)
rosettes <- do.call(rbind, lapply(2:8, function(n) data.frame(
  n = n, C = two_colourings(paste0("C", n))$dimension, D = two_colourings(paste0("D", n))$dimension)))
```

The two values of \\d\\ agree for 17 of the 17 wallpaper groups, and the
enumeration finds \\2^d - 1\\ subgroups of index 2 for every group; they
are listed, with their types up to the equivalence of the next section,
in the table of that section. On the friezes
[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)
gives \\d = 1, 1, 2, 2, 2, 2, 3\\ for \\p111\\, \\p1a1\\, \\pm11\\,
\\p1m1\\, \\p112\\, \\pma2\\, \\pmm2\\, and on the rosette groups
\\C_n\\ and \\D_n\\ of orders \\n\\ and \\2n\\, for \\n = 2, \dots, 8\\,
it gives in every case \\d = 1\\ for \\C_n\\ and \\d = 2\\ for \\D_n\\
when \\n\\ is even, and \\d = 0\\ and \\d = 1\\ when \\n\\ is odd, which
are the ranks of \\\mathbb{Z}\_n/2\mathbb{Z}\_n\\ and of the
abelianisation of \\D_n\\ modulo 2.

``` r
s4m <- max(Mod(tcs[["p4m"]]$group$lattice))
plot(tcs[["p4m"]], ncol = 4) +
  coord_equal(xlim = c(-1.6, 1.6) * s4m, ylim = c(-1.6, 1.6) * s4m, expand = FALSE) +
  theme(panel.background = element_rect(fill = tile_bg, colour = "grey70", linewidth = 0.3),
        panel.spacing = unit(6, "pt")) +
  labs(title = NULL, caption = wrap90(paste0("two_colourings(\"p4m\"): the seven subgroups of index 2 of p4m, each with the perfect ",
                               "colouring of the pattern of symmetrize() whose colour group it is; \"half the ",
                               "translations\" marks a subgroup whose lattice has index 2 in the lattice of p4m."))) +
  theme(plot.caption = element_text(colour = "grey40", size = 8, hjust = 0))
```

![Perfect two-colourings of one pattern of the group
p4m](figure/colour-symmetry/p4m-figure-1.png)

Perfect two-colourings of one pattern of the group p4m

  

## 3 Types of two-colour patterns

Two two-coloured patterns are of the same type when an affine map of the
plane takes one to the other, the colours possibly exchanged; their
groups are then of the same type, and the map conjugates the colour
group of one to the colour group of the other. For patterns with one
group \\G\\, the types of two-colourings are the orbits of the subgroups
of index 2 under conjugation by the affine normaliser \\N(G) = \\A :
AGA^{-1} = G\\\\, the affine maps that conjugate \\G\\ to itself; a
subgroup \\H\\ is sent to \\AHA^{-1}\\, which is the kernel of \\\phi
\circ \gamma_A\\, where \\\gamma_A(g) = A^{-1} g A\\.

The maps of \\N(G)\\ are searched in the coordinates of the lattice of
\\G\\, in which an element of \\G\\ is \\x \mapsto Rx + \tau\\ with
\\R\\ an integer matrix, and a candidate is \\A: x \mapsto Mx + v\\ with
\\M\\ an integer matrix of determinant \\\pm 1\\ and entries between
\\-2\\ and 2, and \\v\\ in the grid \\\\0, \frac14, \frac12,
\frac34\\^2\\. The conjugate \\A^{-1} g A\\ is \\x \mapsto M^{-1}RMx +
M^{-1}(\tau - v + Rv)\\, and \\A\\ normalises \\G\\ when, for every
coset representative, \\M^{-1}RM\\ is the linear part of a coset
representative \\g_e\\ and the translation differs from that of \\g_e\\
by a lattice vector \\n\\; then \\\phi(A^{-1} g A) = n \cdot (\phi(t_1),
\phi(t_2)) + \phi(g_e)\\ gives the image of every homomorphism. For a
frieze, the second coordinate is the distance from the axis, \\M\\ is
diagonal with entries \\\pm 1\\, and \\v\\ is a quarter-multiple of the
translation along the axis. A restricted search can only miss
identifications, so the number of orbits that it finds bounds the number
of types from above.

``` r
lin <- function(e) {
  co <- Re(e$a); si <- Im(e$a)
  if (e$rev) matrix(c(co, si, si, -co), 2) else matrix(c(co, si, -si, co), 2)
}
type_classes <- function(tc) {
  G <- tc$group; wall <- G$kind == "wallpaper"
  B <- if (wall) rbind(Re(G$lattice), Im(G$lattice)) else {
    t1 <- G$lattice[1]; u <- 1i * t1 / Mod(t1); rbind(c(Re(t1), Re(u)), c(Im(t1), Im(u)))
  }
  Bi <- solve(B)
  els <- lapply(G$elements, function(e) list(R = Bi %*% lin(e) %*% B, tau = as.vector(Bi %*% c(Re(e$b), Im(e$b)))))
  m <- length(els); nlat <- if (wall) 2L else 1L
  is_lattice <- function(d) if (wall) all(abs(d - round(d)) < 1e-7) else
    abs(d[1] - round(d[1])) < 1e-7 && abs(d[2]) < 1e-7
  which_el <- function(R) {
    k <- which(vapply(els, function(e) max(abs(e$R - R)) < 1e-7, NA))
    if (length(k) == 1) k else NA
  }
  keys <- tc$table$phi
  phis <- lapply(strsplit(keys, ""), as.integer)
  if (wall) {
    grid <- expand.grid(a = -2:2, b = -2:2, c = -2:2, d = -2:2)
    grid <- grid[abs(grid$a * grid$d - grid$b * grid$c) == 1, ]
    Ms <- lapply(seq_len(nrow(grid)), function(i) matrix(unlist(grid[i, ]), 2))
    vs <- as.matrix(expand.grid(0:3 / 4, 0:3 / 4))
  } else {
    Ms <- list(diag(c(1, 1)), diag(c(-1, 1)), diag(c(1, -1)), diag(c(-1, -1)))
    vs <- cbind(0:3 / 4, 0)
  }
  parent <- seq_along(keys)
  root <- function(i) { while (parent[i] != i) i <- parent[i]; i }
  normalising <- 0L
  for (M in Ms) {
    Mi <- solve(M)
    for (r in seq_len(nrow(vs))) {
      v <- vs[r, ]
      img <- lapply(els, function(e) {
        R2 <- Mi %*% e$R %*% M; k <- which_el(R2)
        if (is.na(k)) return(NULL)
        n <- as.vector(Mi %*% (e$tau - v) + R2 %*% Mi %*% v) - els[[k]]$tau
        if (!is_lattice(n)) return(NULL)
        list(k = k, n = round(n[seq_len(nlat)]))
      })
      if (any(vapply(img, is.null, NA))) next
      normalising <- normalising + 1L
      lat_img <- lapply(seq_len(nlat), function(q) round(Mi[seq_len(nlat), q]))
      for (h in seq_along(phis)) {
        pl <- phis[[h]][seq_len(nlat)]; pe <- phis[[h]][nlat + seq_len(m)]
        new <- c(vapply(lat_img, function(t) sum(t * pl) %% 2, 0),
                 vapply(img, function(x) (sum(x$n * pl) + pe[x$k]) %% 2, 0))
        j <- match(paste(new, collapse = ""), keys)
        if (is.na(j)) stop("A conjugate of a subgroup of index 2 is missing from the enumeration.")
        a <- root(h); b <- root(j); if (a != b) parent[a] <- b
      }
    }
  }
  cl <- split(seq_along(keys), vapply(seq_along(keys), root, 0))
  cl <- cl[order(vapply(cl, min, 0))]
  list(normalising = normalising,
       classes = data.frame(group = rep(G$group, length(cl)), rep = vapply(cl, function(k) k[1], 0L),
                            size = lengths(cl), subgroup = tc$table$subgroup[vapply(cl, `[`, 0L, 1)],
                            translations = tc$table$translations[vapply(cl, `[`, 0L, 1)], row.names = NULL))
}
types <- lapply(tcs, type_classes)
classes <- do.call(rbind, lapply(types, `[[`, "classes"))
classes$plane <- classes$group %in% wallpaper
n_types <- tapply(classes$group, factor(classes$group, levels = c(wallpaper, friezes)), length)
n_types[is.na(n_types)] <- 0
type_list <- function(g) {
  k <- classes[classes$group == g, ]
  if (!nrow(k)) return("none")
  paste0(k$subgroup, ifelse(k$translations == "index 2", " halved", ""), " (", k$size, ")", collapse = ", ")
}
```

``` r
knitr::kable(data.frame(Group = dims$group, Orbifold = dims$orbifold, `d from the presentation` = dims$d_pres,
                        `d from two_colourings()` = dims$d_enum, `Subgroups of index 2` = dims$subgroups,
                        Types = as.vector(n_types[wallpaper]),
                        `Colour groups of the types` = vapply(wallpaper, type_list, ""), check.names = FALSE), row.names = FALSE,
             caption = "Two-colourings of the 17 wallpaper groups")
```

| Group | Orbifold | d from the presentation | d from two_colourings() | Subgroups of index 2 | Types | Colour groups of the types                                         |
|:------|:---------|------------------------:|------------------------:|---------------------:|------:|:-------------------------------------------------------------------|
| p1    | o        |                       2 |                       2 |                    3 |     1 | p1 halved (3)                                                      |
| p2    | 2222     |                       3 |                       3 |                    7 |     2 | p2 halved (6), p1 (1)                                              |
| pm    | \*\*     |                       3 |                       3 |                    7 |     5 | pm halved (2), pm halved (1), cm halved (2), p1 (1), pg halved (1) |
| pg    | xx       |                       2 |                       2 |                    3 |     2 | pg halved (2), p1 (1)                                              |
| cm    | \*x      |                       2 |                       2 |                    3 |     3 | pm halved (1), p1 (1), pg halved (1)                               |
| pmm   | \*2222   |                       4 |                       4 |                   15 |     5 | pmm halved (4), cmm halved (4), pm (2), pmg halved (4), p2 (1)     |
| pmg   | 22\*     |                       3 |                       3 |                    7 |     5 | pmg halved (2), pg (1), pgg halved (2), pm (1), p2 (1)             |
| pgg   | 22x      |                       2 |                       2 |                    3 |     2 | pg (2), p2 (1)                                                     |
| cmm   | 2\*22    |                       3 |                       3 |                    7 |     5 | pmm halved (1), cm (2), pmg halved (2), p2 (1), pgg halved (1)     |
| p4    | 442      |                       2 |                       2 |                    3 |     2 | p4 halved (2), p2 (1)                                              |
| p4m   | \*442    |                       3 |                       3 |                    7 |     5 | p4m halved (2), cmm (1), pmm (1), p4g halved (2), p4 (1)           |
| p4g   | 4\*2     |                       2 |                       2 |                    3 |     3 | cmm (1), pgg (1), p4 (1)                                           |
| p3    | 333      |                       0 |                       0 |                    0 |     0 | none                                                               |
| p3m1  | \*333    |                       1 |                       1 |                    1 |     1 | p3 (1)                                                             |
| p31m  | 3\*3     |                       1 |                       1 |                    1 |     1 | p3 (1)                                                             |
| p6    | 632      |                       1 |                       1 |                    1 |     1 | p3 (1)                                                             |
| p6m   | \*632    |                       2 |                       2 |                    3 |     3 | p31m (1), p6 (1), p3m1 (1)                                         |

Two-colourings of the 17 wallpaper groups

``` r
knitr::kable(data.frame(Group = friezes, `d from two_colourings()` = vapply(friezes, function(g) tcs[[g]]$dimension, 0),
                        `Subgroups of index 2` = vapply(friezes, function(g) nrow(tcs[[g]]$table), 0L),
                        Types = as.vector(n_types[friezes]),
                        `Colour groups of the types` = vapply(friezes, type_list, ""), check.names = FALSE), row.names = FALSE,
             caption = "Two-colourings of the 7 frieze groups")
```

| Group | d from two_colourings() | Subgroups of index 2 | Types | Colour groups of the types                                     |
|:------|------------------------:|---------------------:|------:|:---------------------------------------------------------------|
| p111  |                       1 |                    1 |     1 | p111 halved (1)                                                |
| p1a1  |                       1 |                    1 |     1 | p111 (1)                                                       |
| pm11  |                       2 |                    3 |     2 | pm11 halved (2), p111 (1)                                      |
| p1m1  |                       2 |                    3 |     3 | p1m1 halved (1), p111 (1), p1a1 halved (1)                     |
| p112  |                       2 |                    3 |     2 | p112 halved (2), p111 (1)                                      |
| pma2  |                       2 |                    3 |     3 | p1a1 (1), pm11 (1), p112 (1)                                   |
| pmm2  |                       3 |                    7 |     5 | pmm2 halved (2), p1m1 (1), pm11 (1), pma2 halved (2), p112 (1) |

Two-colourings of the 7 frieze groups

The search finds 46 types of two-colour wallpaper patterns and 17 types
of two-colour friezes, the numbers given by Washburn and Crowe
[\[2\]](#ref2), so the restricted search finds every identification. In
the tables, “halved” marks a colour group whose translations form a
sublattice of index 2, and the number in parentheses is the number of
subgroups of index 2 in the orbit. A colour group determines its type
except on \\pm\\, where two types have the colour group \\pm\\ with a
halved lattice, the one with the period across the mirrors doubled and
the one with the period along the mirrors doubled; on \\p1\\ the 3
subgroups of index 2 form a single orbit, as \\GL(2, \mathbb{Z})\\
permutes the nonzero vectors of \\\mathbb{Z}\_2^2\\ transitively, and
\\p3\\ has no two-colouring at all, since its abelianisation
\\\mathbb{Z}\_3\\ has no quotient of order 2.

``` r
wall_cl <- classes[classes$plane, ]
dup <- duplicated(paste(wall_cl$group, wall_cl$subgroup)) | duplicated(paste(wall_cl$group, wall_cl$subgroup), fromLast = TRUE)
wall_cl$label <- paste0(wall_cl$group, " / ", wall_cl$subgroup)
wall_cl$label[dup] <- paste0(wall_cl$label[dup], ifelse(wall_cl$rep[dup] == pm_same$rep[1], " a", " b"))
panel_df <- do.call(rbind, lapply(seq_len(nrow(wall_cl)), function(i) {
  tc <- tcs[[wall_cl$group[i]]]
  co <- tc$pattern$coords
  s <- max(Mod(tc$group$lattice))
  cc <- tc$pattern$tiles[[paste0("colouring_", wall_cl$rep[i])]]
  data.frame(x = co$x / s, y = co$y / s, id = co$id, fill = c(blue, gold2)[cc[co$id]], panel = wall_cl$label[i])
}))
panel_df$panel <- factor(panel_df$panel, levels = wall_cl$label)
keep <- with(panel_df, ave(abs(x) < 1.6 & abs(y) < 1.6, panel, id, FUN = any))
ggplot(panel_df[as.logical(keep), ], aes(x, y, group = id)) +
  geom_polygon(aes(fill = I(fill)), colour = "grey25", linewidth = 0.08) +
  facet_wrap(~panel, ncol = 8) + coord_equal(xlim = c(-1.3, 1.3), ylim = c(-1.3, 1.3), expand = FALSE) + art +
  theme(strip.text = element_text(size = 7.5, margin = margin(2, 0, 3, 0)), panel.spacing = unit(6, "pt"),
        panel.background = element_rect(fill = tile_bg, colour = "grey70", linewidth = 0.3)) +
  labs(caption = wrap90(paste0("One representative of each type from two_colourings(), labelled G / H with G the group ",
                               "of the outlines and H the colour group, the pattern scaled to its longest lattice vector; ",
                               "the two types pm / pm a and b double the period ", pm_dir[1], " and ", pm_dir[2], ".")))
```

![The 46 types of two-colour wallpaper
patterns](figure/colour-symmetry/types-figure-1.png)

The 46 types of two-colour wallpaper patterns

``` r
fr_cl <- classes[!classes$plane, ]
fr_cl$label <- paste0(fr_cl$group, " / ", fr_cl$subgroup)
fr_df <- do.call(rbind, lapply(seq_len(nrow(fr_cl)), function(i) {
  tc <- tcs[[fr_cl$group[i]]]
  co <- tc$pattern$coords
  cc <- tc$pattern$tiles[[paste0("colouring_", fr_cl$rep[i])]]
  data.frame(x = co$x, y = co$y, id = co$id, fill = c(blue, gold2)[cc[co$id]], panel = fr_cl$label[i])
}))
fr_df$panel <- factor(fr_df$panel, levels = fr_cl$label)
ggplot(fr_df, aes(x, y, group = id)) +
  geom_polygon(aes(fill = I(fill)), colour = "grey25", linewidth = 0.1) +
  facet_wrap(~panel, ncol = 3) + coord_equal(xlim = c(-4.2, 4.2), ylim = c(-0.45, 0.45), expand = FALSE) + art +
  theme(strip.text = element_text(size = 7.5, margin = margin(2, 0, 3, 0)), panel.spacing = unit(6, "pt"),
        panel.background = element_rect(fill = tile_bg, colour = "grey70", linewidth = 0.3)) +
  labs(caption = wrap90("One representative of each type from two_colourings() on the seven frieze groups, labelled G / H with G the group of the outlines and H the colour group; unit translation along the axis."))
```

![The 17 types of two-colour
friezes](figure/colour-symmetry/frieze-figure-1.png)

The 17 types of two-colour friezes

  

## 4 Nasrid colourings among the types

The perfect historical colourings fall into three of the 46 types, each
identified by its pair of groups and by whether the translations keep
the colours: the avión is of type p4g / cmm, the pajarita is of type p6
/ p3 and the pétalo is of type cm / pm with halved translations. The
table of the previous section shows that \\p4g\\ has 3 types of
two-colourings, with the colour groups \\cmm\\, \\pgg\\ and \\p4\\, and
the avión panel realises the one whose colour group contains
reflections; the article on Nasrid mosaics shows why a colouring of
whole aviones can realise no other: every avión is mapped onto itself by
the reflection in its own mirror, its stabiliser in \\p4g\\ having order
2, so that this reflection keeps the colour of the tile and lies in the
colour group of every perfect colouring of whole tiles. The hueso, whose
colouring is not perfect, belongs to none of these types.

  

## 5 Interlace as a two-colouring

The interlace of a star pattern, the subject of another article, gives a
second two-colouring of the group \\G\\ of the pattern. Let \\\phi_c: G
\to \mathbb{Z}\_2\\ take the value 1 on the symmetries that exchange the
two colours of the checkerboard colouring of the faces, and \\\phi_o: G
\to \mathbb{Z}\_2\\ the value 1 on the symmetries that reverse
orientation; both are homomorphisms.

Proposition 3 (group of an interlace as a kernel). Under the hypotheses
of Proposition 3 of the article on interlace, the group of the interlace
is the kernel of \\\phi_c + \phi_o\\; it is all of \\G\\ when \\\phi_c =
\phi_o\\, and otherwise a subgroup of index 2, the colour group of the
two-colouring defined by \\\phi_c + \phi_o\\.

*Proof.* By that proposition, \\g\\ preserves the interlace exactly when
it preserves orientation and the shading, \\\phi_o(g) = \phi_c(g) = 0\\,
or reverses orientation and exchanges the colours, \\\phi_o(g) =
\phi_c(g) = 1\\, that is when \\\phi_c(g) + \phi_o(g) = 0\\. The sum of
two homomorphisms to \\\mathbb{Z}\_2\\ is a homomorphism, and
Proposition 2 gives the rest. \\\square\\

On the eleven Archimedean star patterns \\\phi_c = 0\\, and the group of
each interlace is the kernel of \\\phi_o\\, the subgroup of the
orientation-preserving symmetries, which is \\G\\ itself for the chiral
pattern on the tiling \\3.3.3.3.6\\. On the plain weave both characters
are nonzero and different, and the group of the interlace, of type
\\p4g\\ with halved translations, is one of the 5 types of
two-colourings of \\p4m\\ in the table above.

  

## 6 Limits of the implementation

[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
colours tiles, matches them through their centroids, and tests only the
tiles whose images lie in the patch, so a colouring that fails near the
boundary of a small patch can pass, and colourings of edges or of lines
are outside its scope.
[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)
lists the subgroups of index 2 one by one with the types of their
groups, and the package does not compute the affine normaliser: the
reduction to the 46 and the 17 types is the computation of this article,
on the realisations of the groups that
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
builds, with a finite search of affine maps whose sufficiency rests on
the agreement with the published counts. Colourings in more than two
colours are tested by
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
but not enumerated.

  

## References

**\[1\]** Grünbaum, B. and Shephard, G. C. (1987). *Tilings and
Patterns*. W. H. Freeman, New York. ISBN 978-0-7167-1193-3.

**\[2\]** Washburn, D. K. and Crowe, D. W. (1988). *Symmetries of
Culture: Theory and Practice of Plane Pattern Analysis*. University of
Washington Press, Seattle. ISBN 978-0-295-97084-4.

**\[3\]** Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008).
*The Symmetries of Things*. A K Peters, Wellesley. ISBN
978-1-56881-220-5.

**\[4\]** Conway, J. H. and Huson, D. H. (2002). The orbifold notation
for two-dimensional groups. *Structural Chemistry*, 13(3-4), 247-257.
[doi:10.1023/A:1015851621002](https://doi.org/10.1023/A:1015851621002)
