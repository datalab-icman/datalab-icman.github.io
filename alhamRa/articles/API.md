# Architecture and API contracts of alhamRa

  

## 1 Purpose and scope

alhamRa constructs the geometric objects behind mathematical ornament:
plane tilings, periodic, aperiodic and isohedral; the rosette, frieze
and wallpaper groups and the detection of the group of a pattern; star
patterns, interlace and girih; the single-tile mosaics of the Nasrid
palaces; the mathematics of Escher’s drawings; hyperbolic and spherical
tilings; and the attractors, basins, circle packings and curves of
decorative dynamics. Its 94 exported functions return objects of a small
number of S3 classes, and the classes, more than the functions, define
how the parts of the package fit together. A tiling built by any
constructor is accepted by every function that acts on tilings, so that
a Penrose patch, a Nasrid mosaic and a hyperbolic disc pass through the
same symmetry detector, the same construction of star patterns and the
same plotting code.

The present article is the implementation map of the package. It states
which class each constructor returns and which fields that class holds,
which functions accept which classes, where the compiled code sits and
which functions call it, which tolerances govern the geometric
predicates, and which invariants hold for the shipped objects; the last
section recomputes those invariants each time the page is built. The
mathematics of each family, with its derivations and references, is
developed in the topical articles of the website and is taken here as
given.

The primary entry points are the following.

| Layer                  | Export                                                                                                                                                                                                                                                                                              | Returns                                      |
|:-----------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------------------------------------------|
| Periodic tilings       | [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md), [`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)                                                                                                | `tiling`                                     |
| Aperiodic tilings      | [`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md), [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md), [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md) | `tiling`                                     |
| Model sets             | [`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md), [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)                                                                                                                        | `cut_project`, `diffraction`                 |
| Groups                 | [`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md), [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)                                                                                                    | `plane_group`, `symmetry_group`              |
| Islamic ornament       | [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md), [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md), [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)                                           | `star_pattern`, `interlace`, `nasrid_mosaic` |
| Escher’s mathematics   | [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md), [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)                                                                                                                        | `escherization`, `escher_tiling`             |
| Non-Euclidean ornament | [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md), [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)                                                                                                  | `hyperbolic_tiling`, `spherical_tiling`      |
| Dynamics and inversion | [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md), [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md)                                                                                                      | `symmetric_icon`, `apollonian_gasket`        |
| Interactive use        | [`shinyAlhamRa()`](https://robustecologies.github.io/alhamRa/reference/shinyAlhamRa.md)                                                                                                                                                                                                             | the running application                      |

  

## 2 Architectural map

The constructors on the left of the map return either a `tiling`, or one
of its seven subclasses, or an object of a class outside that family;
the consumers on the right accept those objects and return new ones, and
the compiled core serves both sides. Note that a consumer of tilings
returns a tiling whenever it edits one (clipping, subsetting,
transformation, union), so that its result can be passed on to any other
consumer.

![Constructors, classes and consumers of alhamRa, with the compiled core
that serves them.](figure/API/architecture-1.png)

Constructors, classes and consumers of alhamRa, with the compiled core
that serves them.

  

## 3 The tiling class

An object of class `tiling` is a list of three elements. The data frame
`coords` holds the vertices of every polygon, one row per vertex with
the columns `id`, `x` and `y`, in the order in which the outline of the
polygon is traversed. The data frame `tiles` holds one row per polygon,
with the column `id` that links it to `coords`, the column `type` that
names its prototile, and any further attributes of the construction (the
orientation and the halves of a Penrose rhomb, the colour of a mosaic,
the aspect and lattice indices of an isohedral tile). The list `meta`
holds the family, the name and the construction of the tiling together
with the parameters that produced it. The function
[`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)
builds the object from any set of polygons, given as a data frame with
the columns `id`, `x` and `y` or as a list of coordinate matrices, so
that a pattern read from elsewhere enters the package in the same form.

``` r
p3 <- penrose_tiling("P3", generations = 3)
str(p3$coords, vec.len = 2)
#> 'data.frame':    240 obs. of  3 variables:
#>  $ id: int  1 1 1 1 2 ...
#>  $ x : num  0.588 0.727 ...
#>  $ y : num  0.191 0.382 ...
head(p3$tiles, 3)
#>   id type orientation  half half1 half2
#> 1  1 thin           1 FALSE     1   101
#> 2  2 thin          -1 FALSE     2   102
#> 3  3 thin           1 FALSE     3   103
names(p3$meta)
#>  [1] "family"       "name"         "construction" "generations"  "inflation"    "rule"        
#>  [7] "rule_key"     "substitution" "symmetry"     "type"         "seed"
```

Seven subclasses add fields to the three. A `nasrid_mosaic` keeps the
three fields and records its isohedral type and colouring in `meta`. An
`escher_tiling`, and the `conformal_tiling` and `metamorphosis_tiling`
derived from it, add `features`, the lines of the motif drawn inside
each tile; a `lozenge_tiling` adds the plane partition that it encodes
(`partition`, `box`, `q`, `steps` and `volume`). A `hyperbolic_tiling`
adds `features` and records in `meta` the Schläfli symbol, the model of
the plane, the Möbius maps of the tiles and the colouring, while a
`circle_limit_tiling` is a hyperbolic tiling with Escher’s arcs. Every
method of `tiling` applies to these subclasses unless the subclass
defines its own.

The method [`summary()`](https://rdrr.io/r/base/summary.html) returns an
object of class `summary.tiling` with the fields `name`, `n_tiles`,
`by_type` (count, frequency and area fraction of each prototile),
`total_area`, `edges` (the multiplicities of the edges), `degrees` (the
degrees of the interior vertices), `edge_to_edge` and `meta`; the last
line of its printed form states whether every edge lies in at most two
tiles. The method
[`as.data.frame()`](https://rdrr.io/r/base/as.data.frame.html) joins
`coords` with `tiles`, one row per vertex.

  

## 4 Constructors of plane tilings

The general constructors of periodic tilings are listed below; the
constructors of the other families are listed in their own sections.

| Export                                                                                                | Returns        | Contract                                                                                            |
|:------------------------------------------------------------------------------------------------------|:---------------|:----------------------------------------------------------------------------------------------------|
| [`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)                           | `tiling`       | Any set of polygons, with an optional prototile name for each                                       |
| [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md)   | `tiling`       | One of the 11 Archimedean tilings in a square window; `chirality` selects the hand of 3.3.3.3.6     |
| [`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md) | data frame     | The 11 vertex configurations with their symbol, name, dual, chirality and wallpaper group           |
| [`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md)               | `tiling`       | The dual of an Archimedean tiling                                                                   |
| [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)               | `vertex_atlas` | The distinct vertex stars of a tiling, with their topology; `chiral = TRUE` separates mirror images |
| [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)                   | `tiling`       | The orbit of a motif under a rosette, frieze or wallpaper group                                     |

  

## 5 Editing and measuring tilings

Four functions edit a tiling and return a tiling.
[`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md)
keeps the tiles whose centroid lies in a window (`method = "centroid"`),
the tiles that lie wholly inside it (`"inside"`), or the intersections
of the tiles with it (`"intersect"`);
[`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md)
keeps the tiles selected by a logical or positive index vector;
[`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)
applies an isometry or a similarity to every vertex; and
[`combine_tilings()`](https://robustecologies.github.io/alhamRa/reference/combine_tilings.md)
joins tilings into one, renumbering their tiles. Two functions measure a
tiling without changing it:
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)
returns a data frame with the columns `id`, `type`, `area`, `cx`, `cy`,
`perimeter`, `n_vertices` and `orientation`, and
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)
returns an object of class `tiling_topology` with the merged vertices,
the edges, the map from each corner of a polygon to its merged vertex,
and the tolerance used to merge them, which defaults to \\10^{-7}\\
times the diameter of the tiling.

``` r
x <- archimedean_tiling("4.8.8", window = 6)
octagons <- subset_tiling(x, x$tiles$type == "Octagon")
turned <- transform_tiling(octagons, rotation(pi / 8))
both <- combine_tilings(octagons, turned, name = "Two octagon lattices")
head(tile_geometry(both))
```

  

## 6 Plane isometries

A plane isometry is stored as an object of class `isometry` with the
three fields `a`, `b` and `s`. Identifying the point \\(x, y)\\ with \\z
= x + iy\\, `a` and `b` are complex numbers and `s` is \\1\\ or \\-1\\;
the map is \\z \mapsto az + b\\ when \\s = 1\\ (a direct isometry: a
translation or a rotation) and \\z \mapsto a\bar z + b\\ when \\s = -1\\
(an opposite isometry: a reflection or a glide reflection), with \\\|a\|
= 1\\. The same class holds the similarities built by
[`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
for which \\\|a\|\\ is the scale factor. The product `g * h` is the
composition \\g \circ h\\, which applies \\h\\ first; `g^k` is the
\\k\\-th power, negative powers included; `solve(g)` is the inverse;
`==` compares two maps to a tolerance of \\10^{-9}\\; and `as.matrix(g)`
returns the \\3 \times 3\\ homogeneous matrix.

| Export                                                                                                                                                                                                                                                                                                                                                                                                                                              | Returns    | Contract                                                                       |
|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-----------|:-------------------------------------------------------------------------------|
| [`rotation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md), [`reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md), [`translation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md), [`glide_reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md), [`identity_isometry()`](https://robustecologies.github.io/alhamRa/reference/isometries.md) | `isometry` | The elementary isometries, with centres, axes and vectors in plane coordinates |
| [`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                                                                                                                                                                                                                                                                                                                                                                 | `isometry` | A rotation or reflection combined with a scaling about a centre                |
| [`apply_isometry()`](https://robustecologies.github.io/alhamRa/reference/apply_isometry.md)                                                                                                                                                                                                                                                                                                                                                         | matrix     | The images of the rows of a two-column matrix of points                        |
| [`isometries_equal()`](https://robustecologies.github.io/alhamRa/reference/isometries_equal.md)                                                                                                                                                                                                                                                                                                                                                     | logical    | Equality of the coefficients to a tolerance                                    |
| [`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)                                                                                                                                                                                                                                                                                                                                                   | list       | The type, angle, centre, axis, translation vector, order and scale             |

``` r
g <- rotation(pi / 2) * translation(c(1, 0))
apply_isometry(g, cbind(0, 0))   # translated to (1, 0), then turned to (0, 1)
classify_isometry(glide_reflection(0.3, 1))$type
```

  

## 7 Symmetry groups and their detection

[`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md)
lists the 7 frieze groups and the 17 wallpaper groups with their full
and short names, orbifold symbols [\[1\]](#ref1), lattices, point groups
and orbifold costs.
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md)
and
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)
construct a group as an object of class `plane_group`, whose fields are
the kind and name of the group, its orbifold symbol and cost, the type
of its lattice, its point group and the order of that point group, the
conventional basis and a reduced basis of the lattice, the coset
representatives of the translation subgroup (`elements`), the
generators, and a fundamental domain as a complex polygon.
[`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md)
evaluates the cost of any orbifold symbol, which equals 2 for every
wallpaper group, and
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
repeats a motif under a group.

[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
finds the group of a tiling, a set of polygons or a set of points, and
returns an object of class `symmetry_group` with the fields `kind`,
`group`, `orbifold`, `order`, `point_group_order`, `reflections`,
`stabilizer`, `lattice`, `centre`, `elements`, `method`, `objects` and
`note`. Two routes lead to the group. The isohedral route applies to a
tiling that keeps its isohedral prototile, and reads the group from the
symmetries of the prototile and the rules that match its edges; the
generic route applies to any pattern, finds the translations that map
the patch onto itself inside the region in which the patch is complete,
then the rotations and reflections, and names the group. When no
translation shorter than the radius of that region maps the patch onto
itself, the generic route reads the patch as a finite pattern and
returns a rosette group, and `note` states the reason; for example, the
truncated trihexagonal tiling 4.6.12 is read as a rosette at
`window = 8` and as \\p6m\\ from `window = 10`. With `colour = TRUE` the
group returned is the group of the coloured tiling, the subgroup of the
symmetries that map every tile onto a tile of the same colour.

``` r
identify_symmetry(archimedean_tiling("4.6.12", window = 8))$note
identify_symmetry(archimedean_tiling("4.6.12", window = 12))$group
identify_symmetry(nasrid_mosaic("pajarita", window = 9, colouring = "historical"), colour = TRUE)
```

  

## 8 Star patterns, interlace and girih

[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
draws a star pattern by Hankin’s method of polygons in contact on a
plane tiling, a hyperbolic tiling or a spherical tiling, and dispatches
on the class of its argument. It returns a `star_pattern` (fields
`segments`, `tiling` and `meta`) for a plane tiling, a
`hyperbolic_star_pattern` (fields `lines`, `regions`, `tiling` and
`meta`) for a hyperbolic tiling, and a `spherical_star_pattern` (fields
`lines`, `regions`, `meeting`, `tiling` and `meta`) for a spherical
tiling. The argument `delta` separates the two origins of the rays on
each edge, which gives two-point patterns, and `pairing` chooses between
the greedy pairing of the shortest rays and the pairing of collinear
rays.
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
returns the regions between the lines as a tiling, and
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
turns a plane star pattern into strapwork, an object of class
`interlace` with the fields `bands`, `strands`, `crossings`, `pattern`
and `meta`, whose summary states whether the crossings alternate along
every strand.

The five girih tiles are returned by
[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
as a tiling;
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
draws their strap lines as a `star_pattern`, and
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
applies the subdivision rules of decagons, hexagons and bowties, the
three tiles for which a rule exists, and returns a tiling.
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
returns an object of class `celtic_knot` that inherits from
`star_pattern`, so that
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
accepts it.

  

## 9 Nasrid mosaics, isohedral types and colourings

[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)
lists the 81 isohedral types of Grünbaum and Shephard [\[4\]](#ref4)
built by the package, numbered IH1 to IH93 with gaps, with their free
parameters, aspects, vertices, edge shapes, edge words and colours.
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md)
returns an object of class `isohedral_prototile` (the type, the vertex
parameters, the edge paths, the outline, the aspects in the unit cell,
the translation vectors `t1` and `t2`, the colouring and the area).
[`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md)
returns a list of edge paths in the styles `"random"`, `"wave"`,
`"zigzag"` and `"straight"`, each obeying the symmetry that its type
requires of it.
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)
tiles a window with the prototile and returns a tiling that keeps the
prototile, so that the isohedral route of
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
applies to it. The tiling-vertex data and the computation of the
prototile follow Kaplan’s Tactile, ported under the BSD 3-Clause License
whose notice is kept in `inst/COPYRIGHTS`.

[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
lists the 56 isohedral types that admit a regular triangle, square or
hexagon as tile, with their polygon, number of edges, wallpaper group,
stabiliser and whether the tile can be deformed.
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md)
builds every type of one polygon with one edge cut, as an object of
class `nasrid_atlas` (fields `table`, `mosaics`, `cut` and
`depth_asked`).
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
builds one type, given by its number or by the names `"hueso"`,
`"avion"`, `"pajarita"` and `"petalo"` of the named tiles of the
Alhambra, in its perfect or historical colouring.
[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)
enumerates the two-colourings of a rosette, frieze or wallpaper group,
and
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
tests whether a coloured tiling is perfectly coloured and returns the
permutation of the colours induced by each symmetry.

  

## 10 Escher’s mathematics

| Export                                                                                                                                                                                     | Returns                | Contract                                                                                    |
|:-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:-----------------------|:--------------------------------------------------------------------------------------------|
| [`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md)                                                                                                    | `escher_motif`         | An outline and its interior features, from the shipped motifs or from a given outline       |
| [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)                                                                                                          | `escherization`        | The isohedral tile closest to a motif over the types and parameters searched [\[5\]](#ref5) |
| [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)                                                                                                  | `escher_tiling`        | The plane tiled with a fitted tile and its features                                         |
| [`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md)                                                                                    | `metamorphosis_tiling` | A strip in which the tile changes from the plain polygon of its type into the full motif    |
| [`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md)                                                                                            | `conformal_tiling`     | A prototile or a fit wrapped by the logarithmic spiral or the disc map                      |
| [`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)                                                                                                                | `droste_image`         | An image transformed by the Droste map, read in image coordinates                           |
| [`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)                                                                                                | `lozenge_tiling`       | A random lozenge tiling of a hexagon drawn exactly by coupling from the past                |
| [`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md)                                                                                  | numeric                | MacMahon’s count of the plane partitions in an \\a \times b \times c\\ box                  |
| [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md), [`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md) | character, data frame  | Palettes chosen for the drawings, with their hues and sources                               |

  

## 11 Non-Euclidean ornament

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
builds the regular tiling \\\\p, q\\\\, with \\(p - 2)(q - 2) \> 4\\,
from the triangle reflection group in the Poincaré disc: a breadth-first
search in C++ applies the generators and stops at tiles whose Euclidean
size falls below `min_size` (default 0.004) or after `max_tiles` tiles
(default 20,000), and a perfect colouring of the rotation group colours
the tiles.
[`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)
maps the tiling to the Klein disc, the upper half-plane or the band
model, and
[`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md)
builds the tilings of Escher’s Circle Limit prints from a triangle group
\\(l, m, n)\\.
[`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md)
returns one of the 18 solids listed by
[`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md)
(the 5 Platonic and the 13 Archimedean), as an object of class
`polyhedron` with the fields `vertices`, `faces`, `edges` and `meta`,
and
[`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)
projects its faces onto the circumscribed sphere, returning an object of
class `spherical_tiling` whose table `tiles` gives the number of sides,
the spherical area and the interior angle of each face.

  

## 12 Aperiodic order and diffraction

[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
and
[`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md)
build their tilings by substitution of half-tiles from a named seed, and
[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
also from any vertex star of
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md);
by default the half-tiles left unpaired on the boundary are dropped
(`boundary = "drop"`) and the paired halves are merged into whole tiles
(`merge = TRUE`).
[`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)
iterates any rule of
[`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md),
a data frame of eleven rules with their prototiles, inflation factor and
Perron-Frobenius eigenvalue, or a rule written with
[`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md),
an object of class `substitution_rule` whose field `matrix` counts the
children of each type (rows) assigned to a parent of each type
(columns); in Socolar’s dodecagonal rule those children cross the
boundary of their parent, and the rule carries `dissection = FALSE`.
[`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)
and
[`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)
build the aperiodic monotiles [\[6\]](#ref6) from the metatile
substitutions of Kaplan’s hatviz and spectreviz, ported under the BSD
3-Clause License.

[`multigrid_lines()`](https://robustecologies.github.io/alhamRa/reference/multigrid_lines.md)
returns the lines of de Bruijn’s multigrid [\[2\]](#ref2) as a data
frame and
[`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
its dual rhomb tiling, with unit normals at the angles \\2\pi j/n\\ for
odd \\n\\ and \\\pi j/n\\ for even \\n\\.
[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md)
returns the model set of the \\n\\-dimensional cubic lattice projected
onto the plane, as an object of class `cut_project` with the points,
their lattice coordinates `K`, the edges, the acceptance windows and the
density;
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md)
returns its one-dimensional analogue, a `fibonacci_chain` that inherits
from `cut_project`.
[`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
returns the positions and intensities of the Bragg peaks of a Fibonacci
chain or of the Ammann-Beenker (\\n = 4\\) and Penrose (\\n = 5\\)
vertex sets, computed from the Fourier transform of the window, as a
data frame of class `bragg_peaks`, and
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
computes the diffraction intensity on a grid of wave vectors from the
structure factor of the points, in C++ with OpenMP.

  

## 13 Dynamics and inversion

| Export                                                                                            | Returns             | Fields                                            | Compiled kernel                  |
|:--------------------------------------------------------------------------------------------------|:--------------------|:--------------------------------------------------|:---------------------------------|
| [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md)       | `symmetric_icon`    | `hits`, `x`, `y`, `lyapunov`, `detective`, `meta` | `icon_orbit_cpp`                 |
| [`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md)     | `symmetric_quilt`   | `hits`, `lyapunov`, `spec`, `meta`                | `quilt_orbit_cpp`                |
| [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)         | `newton_basins`     | `root`, `iterations`, `x`, `y`, `roots`, `meta`   | `newton_basins_cpp`, with OpenMP |
| [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md) | `apollonian_gasket` | `circles`, `meta`                                 | `apollonian_cpp`                 |
| [`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md)       | `schottky_group`    | `a`, `b`, `disks`, `meta`                         | none                             |
| [`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)       | `kleinian_group`    | `a`, `b`, `traces`, `limit_set`, `meta`           | `limit_set_cpp`                  |

The icons and quilts of Field and Golubitsky [\[3\]](#ref3) are
densities of long orbits on a grid of `res` cells a side; `lyapunov` is
the largest Lyapunov exponent estimated along the orbit, and `detective`
holds the scaled moments \\\|\langle z^k \rangle\| / \langle \|z\|^k
\rangle\\, \\k = 1, \ldots, n\\, from which the group of the attractor
is read to the tolerance `tol` (default 0.02).

  

## 14 Tiles, knots and curves

[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)
returns an object of class `truchet_tiling` with the orientations of the
tiles, the arcs and the loops that the arcs form, traced in C++;
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
returns a `celtic_knot`.
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md)
returns the florets of Vogel’s model as an object of class
`phyllotaxis`, whose summary finds the parastichies from the nearest
neighbours of each floret.
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)
and
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md)
return an object of class `roulette`, with the sampled curve and the
parameters, whose summary compares the period, the signed area and the
symmetry group with their closed forms.

  

## 15 Palettes and the plotting contract

[`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
returns the colours of one of the thirty palettes listed by
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md)
(columns `name`, `group`, `n` and `colours`),
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md)
draws them, and
[`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)
and
[`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md),
with the alias
[`scale_color_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md),
bring them to any ggplot2 figure as discrete or continuous scales. The
palettes are inspired by the monument and share their values with the
koloRo package; they are not measurements of its pigments.

Every [`plot()`](https://rdrr.io/r/graphics/plot.default.html) method
returns a ggplot2 object, except the method for `droste_image`, which
draws the transformed image as a raster and returns its grid grob. The
methods share the arguments `palette`, `colours` and `background`, and
the methods for tilings, star patterns, interlace, Truchet tilings,
Celtic knots, phyllotaxis and roulettes also take `mode`: `"art"` draws
on a plain background without axes or titles unless they are given, and
`"math"` draws axes, a title, a subtitle and a caption. All 37 methods
draw the figure and return it invisibly, at the console, inside a loop
and inside a function alike; with `options(alhamRa.draw = FALSE)` they
build the figure without drawing it, so that several figures can be
composed without a page for each.

``` r
op <- options(alhamRa.draw = FALSE)
panels <- list(plot(hyperbolic_tiling(6, 4)), plot(spherical_tiling(polyhedron("cube"))))
options(op)
patchwork::wrap_plots(panels)
```

  

## 16 Rendering and export

[`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)
draws any object of the package without titles, axes or legend, edge to
edge on a plain background, and writes it to a PNG, JPEG, TIFF, PDF or
SVG file of a given size in pixels; its `window` argument fixes the
region drawn, with equal scales on both axes.
[`animate_tiling()`](https://robustecologies.github.io/alhamRa/reference/animate_tiling.md)
renders a list of objects, or a function of \\t \in \[0, 1\]\\ evaluated
at `n` values, as the frames of an animated GIF (with gifski) or a video
(with av), all frames on one window.
[`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md)
writes the tiles of a tiling as one SVG path each, with the exact vertex
coordinates, for vector editors and cutting machines;
[`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md)
extrudes every tile into a prism and writes the prisms as a closed,
triangulated surface in the STL format of 3D printing, triangulating
each tile by ear clipping [\[7\]](#ref7); and
[`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md)
returns the tiles as an `sf` data frame of polygons for spatial
operations and the GIS formats of sf [\[8\]](#ref8). The chunk below
checks the three exports on a patch of the hueso mosaic, whose tiles
have curved edges sampled at many vertices: the volume enclosed by the
STL facets against the sum of tile area times height, the number of SVG
paths against the number of tiles, and the areas of the simple features
against those of
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md).

``` r
hueso <- nasrid_mosaic("hueso", window = 3)
area <- abs(tile_geometry(hueso)$area)
stl <- write_stl(hueso, tempfile(fileext = ".stl"), height = 0.2)
svg <- write_svg(hueso, tempfile(fileext = ".svg"))
n_paths <- sum(grepl("^<path ", readLines(svg)))
sf_err <- if (requireNamespace("sf", quietly = TRUE)) max(abs(as.numeric(sf::st_area(as_sf(hueso))) - area)) else NA
data.frame(Check = c("Relative error of the STL volume", "SVG paths per tile", "Largest area difference of as_sf()"),
           Result = c(sprintf("%.1e", abs(attr(stl, "volume") - 0.2 * sum(area)) / (0.2 * sum(area))),
                      sprintf("%d paths for %d tiles", n_paths, nrow(hueso$tiles)), sprintf("%.1e", sf_err)))
#>                                Check                Result
#> 1   Relative error of the STL volume               1.8e-16
#> 2                 SVG paths per tile 49 paths for 49 tiles
#> 3 Largest area difference of as_sf()               3.6e-15
```

  

## 17 Interactive application

[`shinyAlhamRa()`](https://robustecologies.github.io/alhamRa/reference/shinyAlhamRa.md)
opens a shinydashboard application over the main constructors, with
seventeen computational tabs, a theory tab with the notation of every
symbol, a limitations tab, a reproducibility tab that collects every
call of the session as one script, and an about tab with the citation
and the references. Each computational tab shows the figure, the output
of [`summary()`](https://rdrr.io/r/base/summary.html), an accuracy block
that compares a computed quantity with its closed form or tabulated
value, and the call that reproduces the tab; a computation that stops
with an error shows the message in place of the figure, and the warnings
of a computation are appended to its result. The packages shiny and
shinydashboard are suggested and not imported, and
`launch.browser = FALSE` serves the application without opening a
browser.

  

## 18 Compiled backends

The compiled code is written in C++ with Rcpp, in thirteen source files
whose entry points are internal and are called by the R functions listed
below. Two loops run in parallel with OpenMP: the evaluation of the
structure factor in
[`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
and the iteration of the Newton map in
[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md).
Both take the argument `threads`, whose default is the option
`alhamRa.threads` or, when the option is unset, 2.

| Source file      | Entry points                                                                        | Called by                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|:-----------------|:------------------------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `chaos.cpp`      | `icon_orbit_cpp`, `quilt_orbit_cpp`, `newton_basins_cpp`                            | [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md), [`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md), [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)                                                                                                                                                                                             |
| `circles.cpp`    | `apollonian_cpp`, `limit_set_cpp`                                                   | [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md), [`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)                                                                                                                                                                                                                                                                                    |
| `cutproject.cpp` | `cut_project_cpp`, `structure_factor_cpp`, `model_set_peaks_cpp`                    | [`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md), [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md), [`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)                                                                                                                                                                                                               |
| `droste.cpp`     | `droste_cpp`, `droste_coords_cpp`                                                   | [`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md); the second is exposed for the tests of the Droste map                                                                                                                                                                                                                                                                                                                                                |
| `geometry.cpp`   | `snap_points_cpp`                                                                   | [`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md) and the merging of Penrose halves                                                                                                                                                                                                                                                                                                                                                   |
| `hankin.cpp`     | `hankin_cpp`, `segment_crossings_cpp`                                               | [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md), [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)                                                                                                                                                                                                                                                                                                                    |
| `hyperbolic.cpp` | `hyperbolic_bfs_cpp`, `mobius_apply_cpp`                                            | [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md), [`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md), [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md) on hyperbolic tilings                                                                                                                                                                       |
| `isohedral.cpp`  | `ih_type_info_cpp`, `ih_compute_cpp`, `escherize_eval_cpp`, `polygon_crossings_cpp` | [`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md), [`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md), [`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md), [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md), [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md) |
| `lozenge.cpp`    | `plane_partition_cftp_cpp`                                                          | [`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)                                                                                                                                                                                                                                                                                                                                                                                       |
| `multigrid.cpp`  | `multigrid_cpp`                                                                     | [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)                                                                                                                                                                                                                                                                                                                                                                                   |
| `ornaments.cpp`  | `truchet_loops_cpp`, `knn_cpp`, `nn_dist_cpp`                                       | [`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md), the parastichies of [`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md), [`summary()`](https://rdrr.io/r/base/summary.html) of a roulette                                                                                                                                                                                                          |
| `spherical.cpp`  | `hull_planes_cpp`                                                                   | [`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md)                                                                                                                                                                                                                                                                                                                                                                                               |
| `symmetry.cpp`   | `symmetry_test_cpp`                                                                 | [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md), generic route                                                                                                                                                                                                                                                                                                                                                                  |

  

## 19 Numerical policy and errors

The geometric predicates work to stated tolerances.
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
accepts an isometry when it maps the pattern onto itself to the relative
tolerance `tol = 0.001`, so that a pattern deformed by less than the
tolerance can be assigned a larger group and a pattern with noise above
it a smaller one.
[`isometries_equal()`](https://robustecologies.github.io/alhamRa/reference/isometries_equal.md)
and
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)
compare coefficients to \\10^{-9}\\;
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
passes its relative tolerance, 0.001 by default, to
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md);
and
[`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)
merges vertices closer than \\10^{-7}\\ times the diameter of the tiling
unless `tol` is given. Truncations are stated by their arguments:
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
stops at `min_size` and `max_tiles`,
[`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md)
at `max_curvature`,
[`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md)
at the word length `depth`,
[`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)
after `maxit` steps (default 80) or when a step is shorter than `tol`
(default \\10^{-9}\\).

The functions that draw at random take a `seed`.
[`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md),
[`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)
and
[`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md)
draw from R’s generator under that seed and restore the global stream
afterwards, so that a call with a seed leaves later random draws
unchanged;
[`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)
passes the seed to its own generator in C++ and, without a seed, draws
one from R’s generator, so that
[`set.seed()`](https://rdrr.io/r/base/Random.html) makes its result
reproducible. The errors of the package are raised with
`stop(call. = FALSE)`, with a message that begins with the glyph ✘, and
the warnings with the glyph ⚠.

  

## 20 Validation record

The invariants below are computed from the installed package each time
this page is built, so that the table states the agreement of the
current code with closed forms and tabulated values; each one is
developed in the topical article named in the last column.

``` r
shoelace <- function(z) abs(sum(Re(z) * c(Im(z)[-1], Im(z)[1]) - c(Re(z)[-1], Re(z)[1]) * Im(z))) / 2
wall <- plane_groups("wallpaper")$group
cost_err <- max(abs(vapply(wall, function(g) orbifold_cost(wallpaper_group(g)$orbifold), 0) - 2))
domain_err <- max(vapply(wall, function(g) {
  w <- wallpaper_group(g)
  abs(shoelace(w$fundamental_domain) * w$point_group_order - abs(Im(Conj(w$lattice[1]) * w$lattice[2])))
}, 0))
rules <- substitution_rules()$name
pf_err <- max(vapply(rules, function(r) {
  rule <- substitution_tiling(r, 1)$meta$substitution$rule
  abs(max(Mod(eigen(rule$matrix, only.values = TRUE)$values)) - rule$inflation^2)
}, 0))
solids <- polyhedra()$name
euler <- vapply(solids, function(n) {
  p <- polyhedron(n)
  nrow(p$vertices) - nrow(p$edges) + length(p$faces)
}, 0)
sphere_err <- max(vapply(solids, function(n) abs(sum(spherical_tiling(polyhedron(n))$tiles$area) - 4 * pi), 0))
arch <- archimedean_tilings()
found <- vapply(arch$config, function(cf) identify_symmetry(archimedean_tiling(cf, window = 12))$group, "")
quads <- list(c(-1, 2, 2, 3), c(-2, 3, 6, 7), c(-3, 4, 12, 13), c(-6, 11, 14, 15))
descartes <- max(vapply(quads, function(k) max(abs(summary(apollonian_gasket(k, max_curvature = 300))$descartes)), 0))
phi <- (1 + sqrt(5)) / 2
type <- penrose_tiling("P3", generations = 9)$tiles$type
penrose_gap <- abs(sum(type == "thick") / sum(type == "thin") - phi)
record <- data.frame(
  Invariant = c("Orbifold cost of the 17 wallpaper groups",
                "Area of the fundamental domain times the order of the point group, against a primitive cell",
                paste0("Largest eigenvalue of the substitution matrix against the square of the inflation, ", nrow(substitution_rules()), " rules"),
                "Euler characteristic of the 18 Platonic and Archimedean solids",
                "Total area of the spherical tilings of the 18 solids, against 4 pi",
                "Group detected on the 11 Archimedean tilings at window 12, against the tabulated group",
                "Relative residual of Descartes' relation over 4 integral packings",
                "Ratio of thick to thin rhombs after 9 substitutions, against phi"),
  Result = c(sprintf("largest deviation from 2: %.1e", cost_err),
             sprintf("largest difference: %.1e", domain_err),
             sprintf("largest difference: %.1e", pf_err),
             sprintf("%s for all", paste(unique(euler), collapse = ", ")),
             sprintf("largest difference: %.1e", sphere_err),
             sprintf("%d of %d agree", sum(found == arch$symmetry), nrow(arch)),
             sprintf("largest: %.1e", descartes),
             sprintf("difference %.4f", penrose_gap)),
  Article = c("Plane symmetry groups", "Plane symmetry groups", "Substitution tilings and the aperiodic monotiles",
              "Spherical ornament and polyhedra", "Spherical ornament and polyhedra", "Symmetry detection",
              "Circles, inversion and Kleinian groups", "Penrose tilings")
)
knitr::kable(record)
```

| Invariant                                                                                   | Result                            | Article                                          |
|:--------------------------------------------------------------------------------------------|:----------------------------------|:-------------------------------------------------|
| Orbifold cost of the 17 wallpaper groups                                                    | largest deviation from 2: 2.2e-16 | Plane symmetry groups                            |
| Area of the fundamental domain times the order of the point group, against a primitive cell | largest difference: 6.6e-15       | Plane symmetry groups                            |
| Largest eigenvalue of the substitution matrix against the square of the inflation, 11 rules | largest difference: 3.6e-15       | Substitution tilings and the aperiodic monotiles |
| Euler characteristic of the 18 Platonic and Archimedean solids                              | 2 for all                         | Spherical ornament and polyhedra                 |
| Total area of the spherical tilings of the 18 solids, against 4 pi                          | largest difference: 4.1e-14       | Spherical ornament and polyhedra                 |
| Group detected on the 11 Archimedean tilings at window 12, against the tabulated group      | 11 of 11 agree                    | Symmetry detection                               |
| Relative residual of Descartes’ relation over 4 integral packings                           | largest: 0.0e+00                  | Circles, inversion and Kleinian groups           |
| Ratio of thick to thin rhombs after 9 substitutions, against phi                            | difference 0.0033                 | Penrose tilings                                  |

The ratio of thick to thin rhombs approaches \\\varphi\\ only as the
boundary of the patch weighs less, so its difference from \\\varphi\\
after nine substitutions measures the boundary of a finite patch and not
an error of the construction.

  

## 21 Public index

Every export of the package is named in the sections above; the chunk
below reads the source of this page and lists the exports that it does
not name, and then lists every export with the title of its help page.

``` r
source_text <- paste(readLines(knitr::current_input()), collapse = "\n")
exports <- sort(getNamespaceExports("alhamRa"))
missing <- exports[!vapply(exports, function(f) grepl(paste0("`", f, "()`"), source_text, fixed = TRUE), TRUE)]
cat(length(exports), "exports;", length(missing), "not named in the article", if (length(missing)) paste(":", paste(missing, collapse = ", ")), "\n")
#> 94 exports; 0 not named in the article
rd <- tools::Rd_db("alhamRa")
alias_to_title <- unlist(lapply(rd, function(r) {
  tags <- vapply(r, function(e) attr(e, "Rd_tag"), "")
  title <- paste(trimws(unlist(r[[which(tags == "\\title")]])), collapse = " ")
  aliases <- vapply(r[tags == "\\alias"], function(a) paste(unlist(a), collapse = ""), "")
  stats::setNames(rep(title, length(aliases)), aliases)
}))
knitr::kable(data.frame(Export = paste0("`", exports, "()`"), Help = unname(alias_to_title[exports])))
```

| Export                                                                                                      | Help |
|:------------------------------------------------------------------------------------------------------------|:-----|
| [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)             | NA   |
| [`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md)           | NA   |
| [`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md)   | NA   |
| [`animate_tiling()`](https://robustecologies.github.io/alhamRa/reference/animate_tiling.md)                 | NA   |
| [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md)           | NA   |
| [`apply_isometry()`](https://robustecologies.github.io/alhamRa/reference/apply_isometry.md)                 | NA   |
| [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md)         | NA   |
| [`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md)       | NA   |
| [`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md)                                   | NA   |
| [`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)                       | NA   |
| [`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md)                       | NA   |
| [`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md)       | NA   |
| [`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)           | NA   |
| [`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md)                       | NA   |
| [`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)       | NA   |
| [`combine_tilings()`](https://robustecologies.github.io/alhamRa/reference/combine_tilings.md)               | NA   |
| [`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md)             | NA   |
| [`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md)                       | NA   |
| [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)                       | NA   |
| [`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)                                 | NA   |
| [`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md)     | NA   |
| [`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md)                     | NA   |
| [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)                 | NA   |
| [`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md)               | NA   |
| [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)                   | NA   |
| [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)                           | NA   |
| [`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md)               | NA   |
| [`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md)                     | NA   |
| [`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)                   | NA   |
| [`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)               | NA   |
| [`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)                       | NA   |
| [`glide_reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                   | NA   |
| [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)                                 | NA   |
| [`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)                         | NA   |
| [`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)             | NA   |
| [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)           | NA   |
| [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)           | NA   |
| [`identity_isometry()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                  | NA   |
| [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)                           | NA   |
| [`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md)               | NA   |
| [`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md)       | NA   |
| [`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)             | NA   |
| [`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)               | NA   |
| [`isometries_equal()`](https://robustecologies.github.io/alhamRa/reference/isometries_equal.md)             | NA   |
| [`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)                 | NA   |
| [`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md)                     | NA   |
| [`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)                 | NA   |
| [`multigrid_lines()`](https://robustecologies.github.io/alhamRa/reference/multigrid_lines.md)               | NA   |
| [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)             | NA   |
| [`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md)                     | NA   |
| [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)                   | NA   |
| [`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)                     | NA   |
| [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)                   | NA   |
| [`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md)                   | NA   |
| [`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)                 | NA   |
| [`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md)                       | NA   |
| [`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md)                     | NA   |
| [`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md)   | NA   |
| [`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md)                           | NA   |
| [`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md)                         | NA   |
| [`reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                         | NA   |
| [`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)                         | NA   |
| [`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)                         | NA   |
| [`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md)                   | NA   |
| [`rotation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                           | NA   |
| [`scale_color_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)           | NA   |
| [`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)          | NA   |
| [`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)            | NA   |
| [`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md)                 | NA   |
| [`shinyAlhamRa()`](https://robustecologies.github.io/alhamRa/reference/shinyAlhamRa.md)                     | NA   |
| [`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md) | NA   |
| [`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                         | NA   |
| [`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)                 | NA   |
| [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)             | NA   |
| [`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)                     | NA   |
| [`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md)                   | NA   |
| [`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md)           | NA   |
| [`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md)         | NA   |
| [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)       | NA   |
| [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md)                 | NA   |
| [`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md)               | NA   |
| [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)                         | NA   |
| [`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)                   | NA   |
| [`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md)                                 | NA   |
| [`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)               | NA   |
| [`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)             | NA   |
| [`translation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)                        | NA   |
| [`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md)                             | NA   |
| [`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)                 | NA   |
| [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)                 | NA   |
| [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)                     | NA   |
| [`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)               | NA   |
| [`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md)                           | NA   |
| [`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md)                           | NA   |

  

## 22 References

**\[1\]** Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008).
*The Symmetries of Things*. A K Peters, Wellesley. ISBN
978-1-56881-220-5.

**\[2\]** de Bruijn, N. G. (1981). Algebraic theory of Penrose’s
non-periodic tilings of the plane. I. *Indagationes Mathematicae
(Proceedings)*, 84(1), 39-52.
[doi:10.1016/1385-7258(81)90016-0](https://doi.org/10.1016/1385-7258(81)90016-0)

**\[3\]** Field, M. and Golubitsky, M. (2009). *Symmetry in Chaos: A
Search for Pattern in Mathematics, Art, and Nature*, 2nd edition.
Society for Industrial and Applied Mathematics, Philadelphia.
[doi:10.1137/1.9780898717709](https://doi.org/10.1137/1.9780898717709)

**\[4\]** Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types
of isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

**\[5\]** Kaplan, C. S. and Salesin, D. H. (2000). Escherization.
*Proceedings of SIGGRAPH 2000*, 499-510.
[doi:10.1145/344779.345022](https://doi.org/10.1145/344779.345022)

**\[6\]** Smith, D., Myers, J. S., Kaplan, C. S. and Goodman-Strauss, C.
(2024). An aperiodic monotile. *Combinatorial Theory*, 4(1).
[doi:10.5070/C64163843](https://doi.org/10.5070/C64163843)

**\[7\]** Meisters, G. H. (1975). Polygons have ears. *The American
Mathematical Monthly*, 82(6), 648-651.
[doi:10.1080/00029890.1975.11993898](https://doi.org/10.1080/00029890.1975.11993898)

**\[8\]** Pebesma, E. (2018). Simple features for R: standardized
support for spatial vector data. *The R Journal*, 10(1), 439-446.
[doi:10.32614/RJ-2018-009](https://doi.org/10.32614/RJ-2018-009)
