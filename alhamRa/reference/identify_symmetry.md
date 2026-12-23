# Symmetry group of a pattern

Identifies the wallpaper, frieze or rosette group, in the notation of
the International Tables and in Conway's orbifold notation, of a tiling,
a pattern of polygons, a set of labelled points or a set of plane
isometries with a lattice.

## Usage

``` r
identify_symmetry(
  x,
  lattice = NULL,
  tol = 0.001,
  colour = FALSE,
  method = c("auto", "isohedral", "generic"),
  kind = c("auto", "wallpaper", "frieze", "rosette")
)
```

## Arguments

- x:

  An object of class `tiling` (an isohedral or Escher tiling, a pattern
  made by
  [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
  or any finite patch of polygons), an `isohedral_prototile`, a data
  frame with columns `x`, `y` and optionally `label` (or a matrix whose
  third column is the label), or a list of isometries, each a list with
  complex `a`, complex `b` and logical `rev`, standing for \\z \mapsto
  az + b\\ or \\z \mapsto a\bar z + b\\.

- lattice:

  Complex vector of length 2: the translation lattice, when `x` is a
  list of isometries.

- tol:

  Numeric. Relative tolerance: for the isohedral route, of the
  symmetries of the tile; for the generic route, of the distance between
  an image and its partner, in units of the square root of the median
  tile area or of the median nearest-neighbour distance of the points.

- colour:

  Logical. For a tiling whose tiles have a `colour` column, whether to
  identify the group of the coloured tiling (the symmetries that map
  every tile to a tile of the same colour) in place of the group of the
  outlines.

- method:

  Character. `"auto"` uses the isohedral route for a tiling that keeps
  its isohedral prototile and the generic route for any other tiling or
  point set; `"isohedral"` and `"generic"` force one route.

- kind:

  Character. For the generic route, `"auto"` decides from the patch (a
  strip whose length exceeds four times its width is read as a frieze,
  and a patch without translations as a rosette); `"wallpaper"`,
  `"frieze"` and `"rosette"` force the kind.

## Value

A list of class `symmetry_group` with `kind` (`"wallpaper"`, `"frieze"`
or `"rosette"`), `group` (one of the 17 wallpaper names, one of the 7
frieze names of
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
or `"Cn"` or `"Dn"`), `orbifold` (Conway's symbol), `method`
(`"isohedral"`, `"isometries"` or `"generic"`), `order` (the maximal
rotation order), `point_group_order`, `reflections` (whether there are
orientation-reversing elements), `stabilizer` (on the isohedral route
without `colour`, the number of symmetries of the tiling that map the
prototile to itself, the identity included; `NA` otherwise), and with
`colour = TRUE` also `outline_group` (the group of the outlines),
`colours` (the number of colours), `index` (the index of the coloured
group in the group of the outlines) and `proportions` (the share of
tiles of each colour in the tiling), `lattice` (a basis of the
translations: two complex numbers for a wallpaper group, one for a
frieze group, `NULL` for a rosette group), `centre` (the fixed point of
a rosette group), `elements` (the isometries modulo the lattice) and,
for the generic route, `objects` (the number of tiles or points read)
and `note` (`NULL`, or the reason why a patch was read as a finite
pattern or as a frieze), and `tol`, which
[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md)
uses as the glide threshold.

## Details

For a tiling, the group consists of the maps \\T A_k s\\ with \\T\\ a
lattice translation, \\A_k\\ the aspect maps of the isohedral type and
\\s\\ a symmetry of the prototile that maps the tiling to itself (tested
on the prototile and its neighbours), so the extra symmetry of a
symmetric tile, such as the mirrors of the Nasrid hueso, is found. The
classification reads the maximal rotation order \\n \in \\1, 2, 3, 4,
6\\\\; whether orientation-reversing elements exist; for those, whether
some coset contains a pure reflection (glide component \\\mathrm{Re}(c
\bar w) = 0\\ for the map \\z \mapsto w^2 \bar z + c\\) and whether a
glide axis exists that is not a mirror; and, for \\n = 2, 3, 4\\,
whether the rotation centres lie on mirrors. These invariants separate
the 17 groups.

With `colour = TRUE` the candidates are the elements \\t \circ g\\ of
the group of the outlines, with \\g\\ a coset representative and \\t = i
t_1 + j t_2\\, \\-2 \le i, j \le 1\\; a candidate is kept when every
tile whose image stays in the window, each tile located by its area
centroid, goes to a tile of the same colour, and at least \\\max(8,
n/5)\\ of the \\n\\ tiles are so compared. The kept translations give
the lattice of the coloured group, and the kept elements, reduced modulo
that lattice, are classified as above. Colourings whose period exceeds
four cells of the outline lattice are outside this search.

The generic route reads a finite patch. Each tile becomes an object with
its area centroid, a label (its type, area and perimeter, and its colour
when `colour = TRUE`) and its vertices; each point becomes an object
with its label. A candidate isometry \\g\\ is accepted when every object
whose image centroid lies in the safe region of the patch (the disc
about the centroid of the patch whose radius is the distance from that
centroid to the boundary of the convex hull, less 1.05 times the
diameter of the largest object or motif and twice the absolute
positional tolerance, or for a strip the central part of its length)
goes to an object with the same label and the same vertices, within
`tol`, and at least \\\max(6, 0.2 n)\\ of the \\n\\ objects of the safe
region are so tested. The diameter of a point is twice the median
nearest-neighbour distance, so a point set is taken as complete up to
its convex hull less that margin; points cut from a tiling by whole
tiles, whose boundary has gaps up to a tile deep, are clipped to a disc
or a rectangle first. Translations are the differences between a
reference object and the objects with its label, tested in order of
length; the first accepted vector and the first accepted vector outside
its line are the two successive minima of the lattice, hence a reduced
basis. The linear parts tested are the rotations by \\2\pi k/n\\, \\n
\in \\2, 3, 4, 6\\\\, and the reflections in the directions of lattice
vectors and their normals, the only directions of a mirror or glide axis
that preserves a lattice; each is paired with every translation part
that sends the reference object to an object of its label within one
cell. The accepted elements are classified as above. For a frieze the
candidates are the half-turn and the reflections along and across the
axis, and the group follows from which of them exist and whether the
reflection along the axis is a mirror or a glide. For a rosette the
centre is the mean of the reference points, which every symmetry of a
finite pattern fixes, and the rotations and mirrors are those that send
one object to the objects of its label at the same distance from the
centre.

## References

Schattschneider, D. (1978). The plane symmetry groups: their recognition
and notation. *The American Mathematical Monthly*, 85(6), 439-450.
[doi:10.1080/00029890.1978.11994612](https://doi.org/10.1080/00029890.1978.11994612)

## See also

[`print.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/print.symmetry_group.md),
[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md),
[`plot.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetry_group.md),
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md),
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md)

## Examples

``` r
identify_symmetry(isohedral_tiling("IH28"))
#> ℹ Wallpaper group p4g (orbifold 4*2)
#>   Route: isohedral
#>   Maximal rotation order: 4
#>   Point group order: 8 (with reflections)
#>   Lattice basis: -2.366-2.366i,  2.366-2.366i
identify_symmetry(isohedral_tiling("IH55", edges = isohedral_edges("IH55", seed = 2)))
#> ℹ Wallpaper group p4 (orbifold 442)
#>   Route: isohedral
#>   Maximal rotation order: 4
#>   Point group order: 4 (rotations only)
#>   Lattice basis:  0+2i, -2+0i
# Group of the white and blue pajarita tiling, and its index in p6.
identify_symmetry(nasrid_mosaic("pajarita", window = 9, colouring = "historical"), colour = TRUE)
#> ℹ Wallpaper group p3 (orbifold 333) of the 2-coloured tiling (outlines p6, index 2)
#>   Route: isohedral
#>   Maximal rotation order: 3
#>   Point group order: 3 (rotations only)
#>   Lattice basis:  0.0+1.732i, -1.5-0.866i
# Generic route: a pattern made from a motif, and the same pattern as points.
p <- symmetrize(group = "p31m", window = 3)
identify_symmetry(p)
#> ℹ Wallpaper group p31m (orbifold 3*3)
#>   Route: generic
#>   Maximal rotation order: 3
#>   Point group order: 6 (with reflections)
#>   Lattice basis: -0.5+0.866i, -1.0+0.000i
identify_symmetry(p$coords[, c("x", "y")])
#> ℹ Wallpaper group p31m (orbifold 3*3)
#>   Route: generic
#>   Maximal rotation order: 3
#>   Point group order: 6 (with reflections)
#>   Lattice basis: 0.5-0.866i, 1.0+0.000i
identify_symmetry(symmetrize(group = "D5"))
#> ℹ Rosette group D5 (orbifold *55)
#>   Route: generic
#>   Note: The patch is too small to test translations, so it is read as a finite pattern
#>   Maximal rotation order: 5
#>   Point group order: 10 (with reflections)
#>   Centre: (-5.830e-17,  1.388e-17)
```
