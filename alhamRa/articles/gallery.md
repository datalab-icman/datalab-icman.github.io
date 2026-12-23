# Figure gallery

Figures computed by the alhamRa package, grouped by family. Each plate
names the construction, the article from which it comes when there is
one, and the checks that the figure passed against closed forms,
tabulated values or published constructions.

## 1 History

![Ten horizontal blue bars for nine Nasrid sultans from 1232 to 1492,
each labelled with its works, with gold diamonds at 1238, 1348, 1362,
1370 and 1492](gallery/history_nasrid_reigns.webp)

#### Nasrid builders and their works

7 December 2026

Reigns of the sultans for whom the Diccionario Biográfico Español, the
Patronato de la Alhambra y Generalife and the Universidad de Granada
course record works in the Alhambra, from the article on the Alhambra
and the Nasrids.

Checks: every reign, work and date traced to its source in the
references of the article; Muhammad V drawn with two reigns, 1354-1359
and 1362-1391; Boabdil numbered Muhammad XI after the Real Academia.

![A horizontal timeline from 1492 to 1994 with sixteen labelled events
in blue, green, red, gold and purple, above and below the
axis](gallery/history_after_1492.webp)

#### The Alhambra from 1492 to 1994

7 December 2026

Sixteen events of use, building, loss, reception and protection, from
the Tendilla alcaidía to the extension of the World Heritage property to
the Albayzín.

Checks: each date traced to its source key; the Mondéjar event of 1718
is the removal of the family from the alcaidía and the demolition of its
palace, as the Patronato dates them.

![Dots for the number of wallpaper groups reported in the Alhambra
against year, from 11 to 12 in 1944 to 16 to 17 in 2025, under a dashed
gold line at 17](gallery/history_group_counts.webp)

#### Wallpaper groups counted in the Alhambra

7 December 2026

Counts by Müller (1944), Grünbaum, Grünbaum and Shephard (1986),
Montesinos (1987), Coxeter’s review of Pérez Gómez (1987), Grünbaum
(2006), Bodner (2013) and Ortega (2025).

Checks: the counts 13, 16, 17, 14 and 16 located of 17 are computed in
the article from its group-by-group table of the published positions,
and agree with the counts that the sources state.

![Three square mosaic panels: blue and white pajaritas, hueso bones in
black, honey and green on white, and black and white avión
figures](gallery/history_named_tiles.webp)

#### Pajarita, hueso and avión

7 December 2026

nasrid_mosaic(k, window = 2.6, colouring = "historical") for the three
named tiles of the Alhambra, with the groups of their outlines and of
their colourings from identify_symmetry(colour = TRUE).

Checks: outlines p6, p4g and p4g; colourings p3 (index 2), pmm (index 8)
and cmm (index 2), the last the group that Ortega gives for the airplane
tiling of the Chamber of the Ambassadors.

## 2 Nasrid mosaics

![Four named Nasrid tilings: hueso in white, black, green and honey;
avión in black and white; pajarita in white and blue; pétalo in white
and green](gallery/nasrid_named.webp)

#### Named Nasrid tiles

7 December 2026

The four named tiles of the Nasrid tradition with exact edges, each
drawn in the colouring reported for its panel. The hueso (bone) is
isohedral type IH73 on the square; the avión (aeroplane) of the Día y
noche panel is IH71 on the square, its notch a right triangle with
angles of 22.5 and 67.5 degrees from the octagon construction; the
pajarita (little bird) is IH90 on the equilateral triangle, each half
side an arc of 120 degrees; the pétalo is IH68 on the rhombus of two
equilateral triangles.

Checks: after the similarity that aligns the tiling vertices, the hueso
and the avión agree with their constructions to 4e-13 and 6e-13 of the
side, and the pajarita and the pétalo to the sagitta of their arc
sampling; each tile has the area of its polygon. The groups of the
outlines (p4g, p4g, p6, cm) and of the colourings (pmm, cmm, p3, pm) are
computed by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md).
The coloured hueso has index 8 in p4g, the eight theoretical colours
that Pérez-Gómez and Ruiz derived for the 4:2:1:1 panel; the avión
colouring has index 2, with the four-fold rotations exchanging black and
white, as Pérez Gómez describes the panel.

The placement of green and honey in the hueso, the colour values, and
the radius of the pétalo arcs are reconstructions; no scholarly source
places a pétalo tiling in the Alhambra.

![Atlas of 29 single-tile mosaics on the square, in blue and
gold](gallery/nasrid_atlas_square.webp)

#### Single-tile mosaics on the square

7 December 2026

Every isohedral type whose tiling vertices can form a square, with a
notch cut on each class of deformable edges. Each class receives its own
cut, so the mosaic keeps the group of its type: for all 56 types and
every cut style,
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
returns the group and the tile stabiliser of the type. The 29 types on
the square realise 11 groups. IH76, whose edges all lie on mirrors, is
the square tiling itself; IH72, a rectangle type with group pmm, takes
the group p4m of IH76 when its rectangle is a square, and is therefore
not counted.

![Atlas of 19 single-tile mosaics on the regular hexagon, in blue, gold
and green](gallery/nasrid_atlas_hexagon.webp)

#### Single-tile mosaics on the hexagon

7 December 2026

The 19 isohedral types on the regular hexagon realise 11 groups; IH20 is
the honeycomb itself (p6m). Over the three polygons, 56 types realise 15
of the 17 wallpaper groups, all but pmm and p3m1; the 53 types with
deformable edges realise 13, since a group whose mirrors contain every
edge forces straight edges, which also excludes p4m and p6m. Every
isohedral type with group p3m1 needs marked tiles, so p3m1 can appear in
a single-tile mosaic only through colour.

![Atlas of 8 single-tile mosaics on the equilateral
triangle](gallery/nasrid_atlas_triangle.webp)

#### Single-tile mosaics on the triangle

7 December 2026

The 8 isohedral types on the equilateral triangle, with notch cuts,
realise 7 groups; IH93 is the triangle tiling itself. The pajarita of
the plate above belongs to IH90, the second panel of the second row.

## 3 Hex logos

![Contact sheet of 105 hexagonal logos built from Nasrid mosaics,
Penrose and octagonal tilings, lozenges, hyperbolic fish and
spirals](gallery/hex_logos.webp)

#### Hex logo versions

7 December 2026

Fifteen designs in seven palettes, 105 sticker logos without text in the
proportions of the hexagon sticker standard: two versions each of the
hueso, the pajarita, the lozenge tiling, the Penrose and the octagonal
multigrids, the conformal spiral and the Nasrid hexagon mosaic, and one
hyperbolic fish. Each design is cut to the hexagon by a mask and framed
by a double border.

![Eight hexagonal logo designs in seven palettes: avión, pétalo, eight-
and twelve-pointed star patterns and a girih
decagon](gallery/hex_logos_islamic.webp)

#### Hex logos of Nasrid tiles and star patterns

7 December 2026

Eight designs, one per row, each in the seven logo palettes nazari,
zellige, embajadores, generalife, yeseria, noche and escher. The avión
(IH71) appears in its historical two-colour colouring, at two scales and
two orientations; the pétalo (IH68, on the rhombus of two equilateral
triangles) appears in its perfect colouring at two scales. The star
patterns are drawn by Hankin's method: eight-pointed stars on the 4.8.8
tiling at the contact angle 67.5 degrees, at two scales, and
twelve-pointed stars on the 4.6.12 tiling at 60 degrees, both with the
regions filled and the strap lines interlaced. The last row is a girih
decagon after one Lu-Steinhardt subdivision, its tiles filled by type
under their strap lines.

This plate and the three below add 31 designs, 217 logos, to the 15
designs of the plate above. In the designs drawn as lines, dots, disks
or densities on the bare ground (the Penrose diffraction, the model set,
the icons, the quilt, the Kleinian limit set, the Schottky disks, the
Celtic knot, the phyllotaxis and the rose), the marks use only the
palette colours at a CIELAB distance of at least 30 from the ground, so
that no mark disappears into it. For the pétalo,
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
finds that every generator of the outline group cm induces a
well-defined permutation of the two colours, so the colouring is
perfect.

![Eight hexagonal logo designs in seven palettes: pentagrid and
heptagrid rhomb tilings, hat, spectre, a model set, Penrose diffraction,
a p6m orbit and IH41](gallery/hex_logos_aperiodic.webp)

#### Hex logos of aperiodic order and plane symmetry

7 December 2026

Eight designs in the seven palettes. The first two rows show the rhomb
tilings dual to a pentagrid and a heptagrid of de Bruijn, each rhomb
shape in its own colour. Then come a patch of the hat tiling after four
substitutions of the H metatile, the hats coloured by the type of their
metatile, the five types in four colours, with the reflected hats in a
fifth; and a patch of the spectre tiling after two substitutions, the
spectres coloured by the cluster type of their substitution, the ten
types in five colours. The model set of the seven-dimensional cubic
lattice is drawn with the edges between points that differ by one basis
vector, its points coloured by the tercile of the modulus of their
internal coordinates. The Bragg peaks of the Penrose vertex set are
computed from the Fourier transform of its windows and drawn as discs
whose areas are proportional to the intensities, above a minimum size.
The last two rows are the orbit of an asymmetric quadrilateral under
p6m, coloured by the coset of the rotation subgroup p6, and the
isohedral type IH41 with random edges in the perfect colouring of the
type, which
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
confirms.

![Eleven hexagonal logo designs in seven palettes: hyperbolic tilings
and stars, the icosidodecahedron, symmetric icons, a quilt, Newton
basins, an Apollonian packing, a Kleinian limit set and Schottky
disks](gallery/hex_logos_noneuclidean.webp)

#### Hex logos of non-Euclidean ornament, dynamics and circles

7 December 2026

Eleven designs in the seven palettes. The hyperbolic tilings {8, 3} in
three colours and {3, 7} in seven are drawn in the Poincaré disc, each
colouring perfect for the rotation group; the heptagonal tiling {7, 3}
has no such colouring in two to seven colours with neighbouring tiles
distinct, as
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
reports. Then come a star pattern drawn by Hankin's method on {8, 3},
and the icosidodecahedron on its circumscribed sphere in orthographic
projection. The symmetric icons of Field and Golubitsky, with groups D7
and Z5, and a quilt with group p4m are drawn as orbit densities. The
last rows are the basins of Newton's method for z⁵ = 1; the integral
Apollonian packing with root quadruple (-1, 2, 2, 3); the limit set of a
Kleinian group with traces 1.87 + 0.1i and 1.87 - 0.1i; and the disks of
a classical Schottky group for words up to length seven, odd generations
tinted and even generations saturated.

In runs of 10⁶ iterations,
[`summary()`](https://rdrr.io/r/base/summary.html) finds from the
densities the attractor groups D7 and Z5, equal to the groups of the two
maps, with largest Lyapunov exponents 0.50 and 0.46; for the quilt it
reports the map group p4m and Fourier distances of 0.0095 and 0.0068
between the density and its images under the rotation and the
reflection.

![Four hexagonal logo designs in seven palettes: Truchet tiles, a Celtic
knot, phyllotaxis and a rose curve over a
hypotrochoid](gallery/hex_logos_curves.webp)

#### Hex logos of tiles, knots and curves

7 December 2026

Four designs in the seven palettes. The first is a random Truchet tiling
of Smith type, its two families of regions in two colours. The second is
a Celtic knot on a grid of 5 by 6 cells with symmetric breaks, its bands
coloured by strand. The third is Vogel's model of phyllotaxis with 1,200
florets at the golden angle, coloured in three colours by the residue of
the floret index modulo 21, taken modulo 3, so that the florets of each
of the 21 parastichies of one family share a colour and neighbouring
parastichies differ. The last is the rose curve r = cos(7θ/3) over a
hypotrochoid with seven-fold symmetry.

![Seven rows of large hexagonal logos in seven palettes, each assembled
from small hexagonal logos: rosettes of 7, 19 and 37 cells with shaded
lozenges in the corners, hexaflakes of 7 and 49 cells, and a cut
honeycomb of 37 cells](gallery/hex_logos_composite.webp)

#### Composite hex logos

7 December 2026

Seven layouts of mini logos from the array, each drawn in the seven
palettes. A rosette is a honeycomb cluster of ring radius k, with
3k(k + 1) + 1 cells, inside the hexagon of circumradius 2k + 1 cell
radii; lozenges of the triangular lattice fill its six corners, shaded
as the faces of cubes in the accent of the palette. The rosettes of 7
show the 4.6.12 stars in the seven palettes, and then the stars with one
design of each family; the rosettes of 19 and 37 put the stars at the
centre, the Nasrid tiles in the first ring, the aperiodic designs, with
the stars and girih in the larger rosette, in the next, and the
non-Euclidean, inversive and dynamical designs and the curves in the
third. The hexaflakes of 7 and 49 are the first two steps of the
fractal, and the wall is a honeycomb of 37 distinct designs cut by the
frame.

Checks: the rosettes for k = 1 to 4 have 7, 19, 37 and 61 cells and 6,
18, 36 and 60 lozenges, a third of them on each face; cells and lozenges
add up to the area of the large hexagon inside the frame to 1.4e-12,
with no cell area outside it and overlaps of at most 1.8e-15; the outer
cells meet its edges along a segment or at a vertex to 1.1e-16. The
hexaflakes keep 7/9 and 49/81 of the area, every cell inside its parent,
neighbours touching at a vertex.

![A large hexagonal logo with a navy frame, assembled from 37 small
hexagonal logos in three rings around the 4.6.12 stars, with gold
lozenges in the six corners](gallery/hex_composite_rosette37.webp)

#### Rosette of 37 mini logos

7 December 2026

The ring radius 3 cluster in the embajadores palette: the 4.6.12 stars
at the centre; pajarita, hueso, avión, pétalo and the two hexagon
mosaics in the first ring; the stars on 4.8.8 in two sizes, girih, IH41,
an orbit under p6m, Penrose, Ammann-Beenker, the hat, the spectre, the
heptagrid, the model set for n = 7 and a lozenge tiling in the second;
the hyperbolic, spherical, inversive, dynamical and curve designs in the
third.

Checks: 37 cells and 36 lozenges, 12 on each face, of total area equal
to that of the large hexagon inside the frame to 7.9e-13; the cells
cover 37/49 of it.

![A large hexagonal logo assembled from 49 small hexagonal logos in
seven clusters of seven, each cluster one design in seven palettes, on a
cream ground](gallery/hex_composite_hexaflake49.webp)

#### Hexaflake of 49 mini logos

7 December 2026

The second step of the hexaflake: each of the seven clusters shows one
design (the 4.6.12 stars at the centre, then pajarita, hueso, Penrose,
the hat, the Circle Limit tiling and the Celtic knot) in the seven
palettes, the composite palette at the centre of each cluster.

Checks: 49 cells of circumradius 1/9 of the large hexagon inside the
frame, all inside it and without overlap, covering 49/81 of its area.

![A large hexagonal logo assembled from seven small logos of the 4.6.12
stars in seven palettes, with six gold lozenges in the
corners](gallery/hex_composite_rosette7_palettes.webp)

#### Stars on 4.6.12 in seven palettes

7 December 2026

The package logo, the twelve-pointed stars on 4.6.12, in the seven
palettes as a rosette of ring radius 1: embajadores at the centre, then
nazari, zellige, generalife, yeseria, noche and escher clockwise from
the upper right.

Checks: each of the six outer cells shares a segment of an edge of the
large hexagon inside the frame and touches the two neighbouring edges at
a vertex, to 1.1e-16; the six lozenges have side 1/3 of its circumradius
to 1.0e-12.

## 4 Escher’s mathematics

![Two periodic tilings with inset contours: fish in red, blue and gold
on the left, birds in red, blue and cream on the
right](gallery/escher_fish_bird_types.webp)

#### Fish on IH27 and bird on IH7

7 December 2026

escherize() over the 81 unmarked isohedral types, with the tiles laid by
escher_tiling() with two inset contours: the fish outline is fitted best
by isohedral type IH27 and drawn in the tessellation palette, the bird
by IH7 in the square_limit palette.

Checks: the fits keep errors of 5.0 × 10⁻³ for the fish and 1.6 × 10⁻²
for the bird, with IH6 and IH21 as the best other types, and 400 of 400
random points in the central part of each tiling are covered by exactly
one tile.

![Two Poincaré disks: a tiling of wavy hexagons in blue and gold, four
at each vertex, and a tiling of wavy pentagons in black and cream, four
at each vertex](gallery/bent_hyperbolic_64_54.webp)

#### Two-coloured bent tilings of the Poincaré disk

7 December 2026

hyperbolic_tiling(6, 4, bend = c(0.25, 0.08), colours = 2) in the
hyperbolic palette and hyperbolic_tiling(5, 4, bend = c(0.22, −0.06),
slide = 0.1, colours = 2) in the woodcut palette, where {p, q} denotes
the tiling by regular p-gons with q at each vertex. Each geodesic edge,
mapped to a diameter with its ends at t = ±1, is displaced along its
normal by the odd function f(t) = ∑_(k) c_(k) sin(kπt) of the bend
coefficients c_(k), so that the half-turn about the edge midpoint maps
the edge onto itself.

Checks: the central hexagon of the unbent {6, 4} has area 3.1417 by
integration of the area element on a 1200 by 1200 grid, against the
Gauss-Bonnet value π, a relative difference of 5 × 10⁻⁵; none of its 306
pairs of adjacent tiles share a colour, and no segment of the bent {6,
4} lies in more than two tiles.

![Disc of escherized fish in red, grey and black spiralling into the
centre and shrinking toward
it](gallery/conformal_spiral_whirlpools.webp)

#### Conformal spiral of the fish tiling

7 December 2026

conformal_tiling(wrap = c(6, 1), radii = c(0.003, 1)) on the escherized
fish tiling, in the whirlpools palette: the map w = exp(sz), s = 2πi/L,
with z the coordinate of the tiling and L = 6t₁ + t₂ a vector of its
lattice with basis t₁, t₂, closes up after one turn and takes every
other lattice translation to a spiral similarity, so the tiles shrink
toward the centre between the radii 0.003 and 1.

Checks: from the area factor \|s\|²\|w\|² of the map, the band 0.05 ≤
\|w\| \< 0.5 of this spiral should hold 39.4 tile centres, and it holds
39; over three wrapped vectors the counts differ from the expected
numbers by at most 1.3 tiles.

![Rows of colour swatches labelled tessellation, woodcut, hyperbolic,
metamorphosis, lithograph, circle_limit_ii, circle_limit_iii,
smaller_and_smaller, whirlpools, snakes and
square_limit](gallery/escher_palettes.webp)

#### Escher-inspired palettes

7 December 2026

escher_palette() for every palette listed by escher_palettes(): six
follow the inks that their sources name for Escher's prints, and five
describe families of hues.

escher_palettes() gives the source of each of the six names; the hex
values of all the palettes were chosen by eye and are not measured from
any print.

![Hyperbolic tiles with eyes in four colours in the Poincaré disc, with
ivory arcs crossing the tiling](gallery/circle_limit_433.webp)

#### Tiles with the symmetry of Circle Limit III

7 December 2026

A tiling of the Poincaré disc by this package's bent hexagons, each with
an eye, under the symmetry group that Coxeter identified in Escher's
Circle Limit III. The four colours are invariant under the translation
along the ivory arcs, so the tiles that carry consecutive segments of
one arc share a colour; the arcs cross edges between adjacent tiles,
which differ in colour. Each arc is an equidistant curve, not a
geodesic, so it meets the boundary circle at an angle other than 90
degrees.

Check: the computed angle at the rim is 79.970492 degrees, equal to
arccos((2^(1/4) − 2^(−1/4))/2), the closed form of Coxeter's analysis.
The tile outlines are computed; Escher's print is not reproduced.

![Hyperbolic tiling in yellow, green, blue and brown with black outlines
and ivory arcs in the Poincaré disc](gallery/circle_limit_iii_inks.webp)

#### Circle Limit tiling in the inks of the woodcut

7 December 2026

The rotation group of the hyperbolic triangle with angles π/4, π/3 and
π/3 in the circle_limit_iii palette, whose yellow, green, blue, brown
and black follow the inks that the catalogue caption of Escher in Het
Paleis names for the woodcut; the hex values are chosen by eye and are
not measured from any print. The colouring is invariant under the
translation along the arcs, as in the woodcut, whose fish swim in queues
of one colour along each arc.

Checks: the rim angle from the group is 79.9704916 degrees, equal to
Coxeter's closed form; across the (p, 3, 3) family for p from 4 to 24 it
differs from Dunham's formula by at most 6e-13 degrees; the hexagon has
area 0.52362 against π/6 = 0.52360 by numerical integration; the tiles g
and gT share a colour in 1300 of 1300 pairs, and no two of the 2112
tiles that share an edge share a colour.

![Left, a square wall of blue and ivory pajaritas with a framed window
showing smaller copies; right, the same picture twisted into a spiral of
copies](gallery/print_gallery_droste.webp)

#### Print Gallery map

7 December 2026

A wall of pajaritas from the Nasrid catalogue with a framed window
through which a copy at scale 1/4 is seen (left), and the same Droste
picture under w ↦ w^(α) with α = (2πi + log 4)/(2πi), the map that de
Smit and Lenstra found behind Escher's lithograph Print Gallery (right).
One turn about the centre leads into the next copy.

Checks: for the scale 256 of Escher's grid the exponent and the
self-similarity factor agree with the published values to 5e-11; for the
scale 4 drawn here, the mean colour difference between w and its image
under the conjugated similarity is 0.040, against 0.319 under the
unconjugated one and 0.326 under random turns. Image coordinates point
down, so on the page the copy turns counterclockwise, the mirror of the
lithograph.

![Hyperbolic tiling of octagonal fish-like tiles, three at each vertex,
in three colours](gallery/hyp_83.webp)

![Hyperbolic tiling of pentagonal tiles with bent edges, four at each
vertex, in six colours](gallery/hyp_54.webp)

#### Hyperbolic tilings with bent edges

7 December 2026

Left: the tiling {8,3} (octagons, three at each vertex) with bent edges,
three colours and an eye on each tile. Right: the tiling {5,4}
(pentagons, four at each vertex) in six colours. The edges are deformed
in a way compatible with the symmetries of the tiling, and the copies
are generated by Möbius maps of the disc until they fall below a minimum
size.

![Periodic tiling of fish in red, gold and
blue](gallery/escher_fish.webp)

![Periodic tiling of birds in green, gold and
blue](gallery/escher_bird.webp)

#### Escherized fish and birds

7 December 2026

A fish and a bird outline fitted to an isohedral tile by
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)
and repeated over the plane by
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
with eyes and fin lines carried onto every copy. The fit follows the
escherization of Kaplan and Salesin, with a squared distance in place of
their turning-function metric, so that the edge update has a closed
form.

![Fish target outline compared with the fitted tile, beside the
resulting tiling](gallery/esc_fish.webp)

#### Escherization of the fish

7 December 2026

The target outline, normalised to unit area at its centroid, against the
fitted tile, with the tiling beside it. The tile is found by the
closed-form edge fit and a Nelder-Mead search over the tiling-vertex
parameters of each candidate isohedral type.

![Fish spiralling into the centre of a disc in red, gold and
blue](gallery/spiral_fish.webp)

![Birds spiralling into the centre of a disc in black, ivory and
ochre](gallery/spiral_bird.webp)

#### Conformal spirals

7 December 2026

The fish and bird tilings taken by the map w = exp(sz), s = 2πi/L, which
is conformal and closes the plane up after one turn when the tiling is
invariant under the translation L. The lattice vector wrapped once
around the centre, L = 7t₁ + 2t₂ for the fish and L = 6t₁ − 2t₂ for the
birds, sets the number of arms and their twist; angles are kept, and the
tiles shrink without limit towards the centre.

![Strip of tiles changing from plain ivory parallelograms on the left to
coloured fish on the right](gallery/metamorphosis_fish.webp)

#### Metamorphosis strip

7 December 2026

Plain tiles turn into fish along the strip. Each edge is drawn as its
straight chord plus λ times its deformation, with λ a smooth step of the
position of the chord midpoint along the strip; two tiles that share an
edge see the same chord and the same λ, so the tiles fit exactly at
every stage. The fill moves from the ground colour to the fish colour
with the same λ.

## 5 Lozenge tilings

![Random lozenge tiling of a large hexagon, ordered near the corners and
disordered inside a dashed circle](gallery/lozenge_arctic_circle.webp)

#### Arctic circle of a random lozenge tiling

7 December 2026

A uniformly random lozenge tiling of the regular hexagon of side 80,
sampled exactly by coupling from the past. The dashed circle is the
inscribed circle: outside it the tiling freezes into one lozenge
orientation near each corner, and inside it the three orientations mix,
as the limit shape that Cohn, Larsen and Propp derived for large
hexagons describes.

![Lozenge tiling of a hexagon shaded as a pile of cubes in a
corner](gallery/lozenge_cubes.webp)

#### Plane partition as stacked cubes

7 December 2026

A random lozenge tiling of the hexagon of side 14, shaded in three tones
so that it reads as a pile of unit cubes in a corner: each tiling is a
plane partition in a 14 × 14 × 14 box, the tumbling-block pattern of
floor mosaics.

## 6 Aperiodic tilings

![Two disks of Penrose tiles: kites in pale blue and darts in lapis
forming stars and suns, and rhombs in blues, golds, reds and
ivory](gallery/penrose_sun_wheel_seeds.webp)

#### Penrose tilings from the sun and the wheel

7 December 2026

penrose_tiling("P2", 9, seed = "sun", rescale = TRUE, radius = 36) and
penrose_tiling("P3", 9, seed = "wheel", rescale = TRUE, radius = 36),
each cut to the tiles within distance 36 of the centre in units of the
edge: kites (pale blue) and darts (lapis) grown from the sun of five
kites, and rhombs grown from the wheel of ten half golden triangles,
thick rhombs in blues and thin rhombs in golds and reds, each shade one
direction of the long diagonal.

Checks: a patch grown from a symmetric seed keeps the symmetry of the
seed; after six steps each of the four default seeds (wheel and star for
P3, sun and star for P2) gives a patch invariant under the four
rotations by multiples of 72° and five mirror axes, those of the wheel
turned by 18° from those of the other seeds, and under no rotation by
36°.

![Five families of parallel lines beside the dual Penrose rhomb
tiling](gallery/pentagrid.webp)

#### Pentagrid and its dual rhomb tiling

7 December 2026

De Bruijn's construction: five families of parallel lines, shifted by
offsets that sum to an integer, and the dual tiling with one rhomb for
each crossing. Thick rhombs (lapis) come from grids at 72 degrees, thin
rhombs (gold) from grids at 144 degrees, and the result is a Penrose
rhomb tiling.

![Sevenfold rhomb tiling in two blues and gold](gallery/heptagrid.webp)

![Sixfold multigrid tiling of thin rhombs, wide rhombs and squares in
red, gold and green](gallery/dodecagrid.webp)

#### Sevenfold and sixfold multigrids

7 December 2026

The same dual construction with seven grid directions (left), giving
rhombs of three shapes, and with six directions (right), giving thin and
wide rhombs and squares; both are coloured by tile shape.

![Ammann-Beenker tiling of rhombs in four blues and gold
squares](gallery/ab_star.webp)

#### Ammann-Beenker tiling

7 December 2026

The eightfold tiling of rhombs (45° and 135°) and squares after three
generations of silver-mean inflation (δ = 1 + √2) from a star of eight
rhombs. Rhombs are coloured by the direction of their long diagonal,
squares are gold.

Checks: each child decomposition covers its parent exactly (sum of child
areas and polygon union both equal the parent area); the substitution
matrix has eigenvalue δ² = 5.8284271247; the half-squares are given a
chirality fixed by exhaustive search, after which unpaired halves lie
only on the patch boundary (80, 192, 464 at generations 3, 4, 5, growing
like the perimeter); six vertex stars occur.

![Seven vertex neighbourhoods of the kite and dart tiling in gold kites
and blue darts, each titled with its name, from ace to star, and its
percentage](gallery/atlas_p2.webp)

#### Vertex atlas of the kite and dart tiling

7 December 2026

vertex_atlas(penrose_tiling("P2", 9)): every interior vertex of a kite
and dart patch after nine steps, classified by the cycle of tiles and
corner angles around it, a star being identified with its mirror image.
Ace (a dart corner of 216° with two kites at 72°) and deuce (two darts
at 36° with two kites at 144°) dominate.

Checks: the 33,311 interior vertices fall into 7 classes, the seven
vertex stars that Conway named, with patch frequencies 0.3829 for the
ace, 0.2355 for the deuce, 0.0648 for the sun and 0.0245 for the star,
and 0.1456, 0.0910 and 0.0557 for the jack, the queen and the king; the
20,496 interior vertices of the rhomb patch after nine steps also fall
into 7 classes.

Conway named the seven stars sun, star, ace, deuce, jack, queen and
king, and the package attaches all seven names, with the compositions
that Gardner draws in his column of January 1977: the jack joins two
dart wings, two kite corners of 72° and the kite corner of 144°, the
queen a dart tip and four kite corners, and the king three dart tips and
two kite corners.

![Six vertex neighbourhoods of the Ammann-Beenker
tiling](gallery/atlas_ab.webp)

#### Vertex atlas of the Ammann-Beenker tiling

7 December 2026

The six vertex classes of the Ammann-Beenker tiling, with three to eight
tiles at a vertex, from a generation-4 patch of 7,465 interior vertices.

![Penrose rhomb tiling in lapis blue and gold, clipped to a
disc](gallery/p3_wheel.webp)

#### Penrose rhomb tiling (P3)

7 December 2026

The rhomb tiling after six generations of the Robinson half-tile
substitution, starting from a wheel of ten thin halves, with the halves
joined into thick rhombs (lapis) and thin rhombs (gold) and the patch
cut to a disc.

Checks: the tiling is edge-to-edge; the angles at every interior vertex
sum to 360°; seven geometric vertex stars occur; the substitution matrix
has Perron-Frobenius eigenvalue φ² = 2.6180339887, equal to the area
inflation; and the thick-to-thin count ratio tends to φ.

![Penrose kite and dart tiling with ivory kites and lapis
darts](gallery/p2_sun.webp)

#### Penrose kites and darts (P2)

7 December 2026

The kite and dart tiling after seven generations from the sun (five
kites around a vertex). Kites are ivory and darts are lapis: the darts
gather into five-pointed stars, and the kites into decagonal suns.

Checks: at generations 3, 6 and 8 the tiling is edge-to-edge, every
interior angle sum is 360°, and exactly Conway's seven vertex
neighbourhoods (sun, star, ace, deuce, jack, queen, king) occur. At
generation 8 the ace, deuce and jack frequencies are 0.383, 0.235 and
0.146, against φ⁻², φ⁻³ and φ⁻⁴ = 0.382, 0.236 and 0.146.

![Eight panels of triangles in gold, lapis, pale blue and red, each
subdividing into smaller triangles over three
steps](gallery/robinson_halves.webp)

#### Robinson half-tiles

7 December 2026

The golden triangle and the golden gnomon, halves of the thin and thick
rhombs, and the half-kite and half-dart, each expanded over three
substitution steps. Two mirror halves joined along their base make a
rhomb; joined along a leg, they make a kite or a dart.

Checks: the matrix powers of both rules equal the Fibonacci matrices for
n ≤ 15, and patches grown from one golden triangle hold F(2n−1) golden
triangles and F(2n) gnomons for n ≤ 10.

![A Penrose rhomb patch with coloured vertex dots beside four pentagonal
windows cut into coloured triangles and
stars](gallery/penrose_acceptance_domains.webp)

#### Vertex stars and their acceptance domains

7 December 2026

The seven vertex stars of the rhomb tiling, marked on a patch and on the
four pentagonal windows of the cut-and-project construction. Each window
is cut by its ten translated neighbour windows, and the area of each
colour is the frequency of its star.

Checks: the frequencies equal φ⁻², φ⁻³, φ⁻⁴, φ⁻⁵, φ⁻⁶, φ⁻⁶ and φ⁻⁷ to 4
× 10⁻¹³; the counts in a substitution patch approach them, with a
largest difference of 0.0013 after ten steps; the star of five thick
rhombs is the only one that occurs in windows of both sizes.

![Two rhomb tilings in pale blue and ivory; the right one is covered
with red dots at stars of thin rhombs](gallery/generalised_penrose.webp)

#### Penrose and generalised Penrose duals

7 December 2026

Duals of two pentagrids that differ only in the sum of their shifts.
With an integer sum the dual is a Penrose rhomb tiling; with sum 1.5 it
is a generalised Penrose tiling, and the red dots mark its vertices
whose star occurs in no Penrose tiling.

Checks: with the integer sum the vertex index takes four values and the
seven vertex stars equal those of a substitution patch; with sums 1.5
and 0.25 the index takes five values, and 8 and 6 stars fall outside the
Penrose atlas, at 38 % and 32 % of the interior vertices.

![An ivory rhomb tiling crossed by a vertical chain of lapis and gold
rhombs with red dashed outlines](gallery/phason_flips.webp)

#### Phason flips

7 December 2026

Moving the shifts of two grids in opposite directions by 0.05 keeps
their sum and moves one family of lines past the crossings of the
others. The 42 rhombs in lapis and gold replace 42 rhombs, whose
outlines are dashed in red, and every other rhomb stays in place.

Checks: within distance 15 of the origin the fraction of moved vertices
rises in steps from 0.021 at t = 0.005 to 0.197 at t = 0.2, and at every
t the tiling keeps the seven Penrose vertex stars and no other.

## 7 Quasiperiodic order

![Grey square lattice with a pale gold strip along a black line; red and
blue lattice points inside the strip, each joined by a thin grey segment
to its projection on the line](gallery/fibonacci_chain_strip.webp)

#### Fibonacci chain from the square lattice

7 December 2026

plot(fibonacci_chain(14)): the points of the lattice Z² whose internal
coordinate falls in the window W = \[c − α, c + 1), the projection of
the half-open unit square shifted by an offset c, fill a strip about the
line of slope α = 1/τ, with τ the golden ratio, and project onto it with
gaps of length L = 1 (red) and S = α (blue). The gap sequence is the
Fibonacci word, the fixed point of the substitution L ↦ LS, S ↦ L.

Checks: on \[0, 3000\] the chain has 3513 points, of observed density
1.17100 against 1.17082 from the window, long gaps make up 0.61788 of
the gaps against 1/τ = 0.61803, and the gap word has k + 1 distinct
factors of each length k from 1 to 12, those of length 12 coinciding
with the factors of the fixed point. A rational slope α = 3/5 gives a
periodic word whose factor counts stop growing at 8.

![Left, a disk of points joined by unit edges into squares and rhombs,
coloured green, red, salmon, tan, gold and blue by their number of
edges; right, the same points scattered inside a regular octagon, each
colour in polygonal parts of
it](gallery/ammann_beenker_coordination.webp)

#### Coordination of the Ammann-Beenker vertex set

7 December 2026

plot(cut_project(4, radius = 14)): the points of Z⁴ whose projection
onto the internal plane falls in the octagonal window, joined by unit
edges and coloured by the number of edges at each point (left), and the
internal coordinates of the same points in the window, where each
coordination occupies polygonal parts of the octagon (right).

Checks: in the set of radius 80 the points with eight edges lie at most
0.1704 circumradii of the window from its centre, inside the octagon
scaled by λ⁻² = 0.1716, with λ = 1 + √2 the silver ratio, and among the
21,339 points within radius 75 their frequency is 0.02938 against the
area ratio λ⁻⁴ = 0.02944 of that octagon. The observed density is
1.20811 against 1.207107 = (1 + √2)/2 from the window.

![Left, five families of parallel lines in blue, gold, red, green and
light blue with one vertical line in black; right, a disk of pale blue
and ivory rhombs crossed by a zigzag column of dark red
rhombs](gallery/pentagrid_ribbon.webp)

#### Pentagrid dual with a ribbon

7 December 2026

multigrid_lines(5, radius = 4) and multigrid_tiling(5, radius = 4): five
grids of lines one unit apart, with normals e_(j) at the angles 2πj/5
and shifts summing to 3, and their dual, one rhomb spanned by e_(r) and
e_(s) for each crossing of a line of grid r with a line of grid s, 391
rhombs in all, thick in pale blue and thin in ivory. The red rhombs,
duals of the crossings on the black line of grid 0, form a ribbon.

Checks: every vertex of the 391 rhombs lies within 2 × 10⁻¹⁵ of the
vertex ∑_(j) K_(j)e_(j) given by the strip indices K_(j) of its mesh; a
ribbon of the dual at grid radius 60 holds 369 rhombs whose consecutive
pairs share an edge parallel to e₀, with thick and thin rhombs in the
ratio 1.61702 against the golden ratio φ = 1.61803.

![Three disks of rhombs: lapis rhombs with gold squares, lapis and gold
rhombs with red squares, and lapis, gold and red rhombs of three
shapes](gallery/multigrid_four_six_seven.webp)

#### Duals of multigrids with four, six and seven directions

7 December 2026

multigrid_tiling(n) for n = 4, 6 and 7 grids, cut to disks with
clip_tiling(): Ammann-Beenker rhombs (lapis) and squares (gold) for four
grids, 30° rhombs (lapis), 60° rhombs (gold) and squares (red) for six,
and rhombs with acute angles 180/7 (lapis), 360/7 (gold) and 540/7
degrees (red) for seven.

Checks: in patches of 13,684 to 14,150 rhombs the counted frequencies of
the rhomb shapes agree with those predicted from the densities of the
crossings to within 0.0007 for every n from 4 to 7, and the six vertex
stars of the tetragrid dual are those of the substitution patch of
ammann_beenker_tiling().

![Penrose vertex set with unit edges coloured by level beside four
overlapping pentagonal window slices filled with the internal
coordinates of the same points](gallery/cut_project_penrose.webp)

#### Penrose vertex set from the lattice Z⁵

7 December 2026

The Penrose vertex set as a cut-and-project set: the points of Z⁵ whose
projection onto the orthogonal complement of the plane falls in the
window, a stack of four pentagons, one for each level (sum of the
coordinates). Left, the points in the plane with the rhomb edges; right,
the same points in internal space, filling the slices of their levels.

Checks: within radius 20 the set equals the vertex set of the pentagrid
dual from multigrid_tiling() point for point, for default and generic
shifts and for n = 4 and 7; the slice areas stand in the ratio 1 : τ² :
τ² : 1 to ten digits; among 24,758 points the level frequencies differ
from the area fractions by at most 0.0013.

![Two dark panels of golden discs: the tenfold Bragg peaks of the
Penrose set and the eightfold peaks of the Ammann-Beenker
set](gallery/bragg_peaks_penrose_ab.webp)

#### Bragg peaks of the Penrose and Ammann-Beenker sets

7 December 2026

The Bragg peaks with \|k\| ≤ 14 computed from the Fourier transform of
the window, 2,661 for the Penrose set and 1,953 for the Ammann-Beenker
set at intensity 10⁻⁴ or more; disc area is proportional to intensity.
Every shell holds 10 or 20 peaks for the Penrose set and 8 or 16 for the
Ammann-Beenker set.

Checks: at the twenty strongest peaks the structure factor of a Penrose
patch of 98,982 points differs from the window intensities by at most
7.6 × 10⁻⁴ in relative terms; the peak search returns the same peaks as
a brute-force sweep of the dual lattice for \|k\| ≤ 8.

![Logarithmic diffraction pattern of a Penrose patch: bright tenfold
spots on a navy ground, joined by lines of weaker
spots](gallery/penrose_diffraction.webp)

#### Diffraction of a Penrose patch

7 December 2026

The logarithm of the intensity of 7,856 Penrose vertices within radius
45, on a grid of 401 × 401 wave vectors, summed in parallel C++ with a
Gaussian taper. The weak peaks line up along the directions of the
tenfold star.

![Blue and gold pajarita mosaic, the hexagonal lattice of spots of its
tile centroids, and the dense eightfold pattern of the Ammann-Beenker
set](gallery/pajarita_ab_diffraction.webp)

#### Periodic and quasiperiodic diffraction

7 December 2026

The centroids of the p6 pajarita mosaic form a honeycomb, and their
diffraction is a lattice of spots of intensity 1 and 1/4; the
Ammann-Beenker set of the same radius gives a dense eightfold set of
spots of all intensities, which no periodic pattern can produce.

Checks: 4,879 centroids lie on two translates of a lattice to 10⁻¹¹; at
the 18 dual lattice vectors with \|k\| ≤ 10 the structure factor matches
the closed form cos²(k · d / 2) to 9.1 × 10⁻⁶.

## 8 Substitution tilings and monotiles

![Disc of hats in lapis, pale blue, ivory, sand and gold, crossed by red
outlines of larger hexagonal and triangular
metatiles](gallery/hat_metatiles.webp)

#### Hat tiling and its metatiles

7 December 2026

Four steps of the H, T, P, F metatile substitution from one H metatile,
cut to the 1,631 hats inside a disc of radius 87. Reflected hats (lapis)
sit one in each H metatile; the other hats of H are pale blue, T ivory,
P sand and F gold, and the red outlines are the metatiles of the first
level.

Checks: the 7,921 hats of the patch share one multiset of edge lengths
and have area 8√3 to 8 × 10⁻¹²; their union is one region without holes,
with a relative excess of area of 7.4 × 10⁻⁹; after five steps 0.127319
of the 54,289 hats are reflected, against the limit 1/(1 + φ⁴) =
0.127322.

![Two discs: curved spectre tiles in blues, greens, golds and red, and a
tiling of pale blue hats with scattered gold
turtles](gallery/spectre_hats_turtles.webp)

#### Spectres and the equivalent hats and turtles

7 December 2026

Left: 359 spectres after four steps from a Delta cluster, coloured by
cluster, with the second tile of each mystic in red. Right: the same
substitution with hats for Tile(1,1) and a turtle (gold) for the second
tile of each mystic, 350 tiles.

Checks: the substitution matrix has eigenvalue 4 + √15 to 8.9 × 10⁻¹⁶;
every supertile holds one mystic, and the second tile of the mystic
makes up 0.112702 of the 34,649 tiles after five steps, the limit value;
all Tile(1,1) tiles have the signed area of the prototile, so none is
reflected.

![Six round patches: chair, domino, sphinx, half-hexagon, Ammann-Beenker
and pinwheel tilings coloured in blues, reds and
golds](gallery/substitution_discs.webp)

#### Six substitution rules

7 December 2026

The chair, domino, sphinx, half-hexagon, Ammann-Beenker and pinwheel
rules, each cut to the largest disc inside its supertile and coloured by
orientation: direct copies in blues, mirror images in reds and golds.

Checks: for every rule the Perron-Frobenius eigenvalue of the
substitution matrix equals the squared inflation factor to 8.9 × 10⁻¹⁶,
the children conserve area to 4.4 × 10⁻¹⁶, and the tile counts equal the
matrix powers exactly over six steps.

![Large right triangle filled with small triangles in navy, blue, ivory,
gold and red](gallery/pinwheel_orientations.webp)

#### Pinwheel orientations

7 December 2026

The pinwheel supertile after six steps, 15,625 triangles, each coloured
by the direction of its long leg modulo a right angle; since arctan(1/2)
is not a rational multiple of π, the number of directions grows without
bound.

Checks: the patches hold 4, 13, 22, 30, 38, 46 and 54 distinct
orientations after one to seven steps, while the chair, the sphinx and
Ammann-Beenker stop at 4, 12 and 32.

![Two discs of triangles: on the left blue, gold and red triangles with
gold wheels of fourteen spokes, on the right gold, red and two blues
with wheels of ten spokes](gallery/danzer_tuebingen.webp)

#### Danzer sevenfold and Tübingen triangle patches

7 December 2026

substitution_tiling("danzer_7fold", 5) and
substitution_tiling("tuebingen", 10), each cut with clip_tiling() to the
largest disc inside its supertile: 9,459 and 4,623 whole tiles. Danzer's
triangles T₂, T₄ and T₅, with angles (1, 2, 4)π/7, (1, 3, 3)π/7 and (2,
2, 3)π/7, are in blue, gold and red, and at the centre of each full gold
wheel fourteen T₄ meet with their angles of π/7, one of the 22 vertex
stars that
[`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)
finds in the patch; the Tübingen gnomons and golden triangles appear in
both handednesses, gold and red for the gnomons and dark and light blue
for the golden triangles.

Checks: the largest eigenvalues of the substitution matrices equal λ² to
3.6e-15 and 1.8e-15, with λ = 1 + 2 cos(π/7) and φ; the children cover
each parent, the patches are edge to edge (the edges used once add up to
the perimeter of the seed) and without overlaps. In a Tübingen patch
after eight steps 13.5 per cent of the interior bases of golden
triangles are shared with another golden triangle, against 100 per cent
in the Penrose rhomb rule, so the triangles do not pair into rhombs. The
arrow on the short edge of T₄ follows the erratum that the Tilings
Encyclopedia records for the printed figure of Nischke and Danzer.

![Left, a blue hexagon, a gold square and a red thin rhombus, each
beside smaller hexagons, squares and rhombi that spill over its outline;
right, a round patch of the same three tiles in dark and light shades,
each with a small black arrow](gallery/socolar_rule_patch.webp)

![A large disc of blue hexagons, gold squares and red thin rhombi in
dark and light shades, arranged with twelvefold
rosettes](gallery/socolar_disc.webp)

#### Socolar dodecagonal tiling

8 December 2026

substitution_rules("socolar_12fold"), the rule of Fig. 1(c) of Socolar
(1989) on a regular hexagon, a square and a 30-degree rhombus with
inflation λ = 2 + √3. Left: the three prototiles beside the children
assigned to each, those whose centroid it contains, which cross the
parent outline; and the patch after three steps from a hexagon, cut to
the 487 whole tiles within 14 edges of its centre, each tile with an
arrow along the tip of its marker. Right: the disc of radius 57 edges of
the four-step patch, 8,587 whole tiles (1,915 hexagons, 3,339 squares
and 3,333 rhombi). Hexagons are blue, squares gold and rhombi red,
direct copies dark and reflected copies light.

Checks: the substitution matrix, with columns (7, 12, 12), (4, 1, 4) and
(0, 6, 3) for the hexagon, the square and the rhombus, has eigenvalues 7
± 4√3 = λ^(±2) and −3, the largest to 1.8e-15, and its eigenvector gives
the frequencies 1 : √3 : √3 of Socolar's Eq. (3) to 2.2e-16. After three
steps from each of the six marked prototiles every vertex near the
centre has corner angles summing to 2π with no edge used by one tile
only, no tile repeats and the reflected seed gives the reflected patch;
the 45 placements of the seven children that the figure draws outside
their parent are all produced by neighbouring parents. An independent
reconstruction from the scanned figure found no pair of tiles
overlapping by more than 1.2e-13 after four steps from every seed.

## 9 Plane symmetry groups

![Six disks of gold and blue pennants around a black central polygon,
three without mirrors and three cut by red mirror lines, each with a
shaded sector](gallery/rosette_groups.webp)

#### Six rosette groups

7 December 2026

rosette_group(n, dihedral) and symmetrize() for C₃, D₃, C₅, D₅, C₈ and
D₈, where C_(n) is the cyclic group of the rotations by 2πk/n, of order
n, and D_(n) adds n reflections in lines through the centre, for the
order 2n. Red lines are mirrors, the black polygon at the centre has as
many sides as the order of the rotations, the shaded sector is a
fundamental domain of angle 2π divided by the order of the group, and
gold and blue pennants are direct and reversed images of one motif.

Checks: for 16 of the 16 rosette groups from C₁ to D₈,
identify_symmetry() returns the group from which the pattern of
symmetrize() was built, both from the polygons and from their bare
vertices.

![Seven strips of gold and blue pennants, four periods each, with red
mirror lines, dashed red glide axes and black lens-shaped half-turn
centres](gallery/frieze_groups.webp)

#### The seven frieze groups

7 December 2026

frieze_group() for p111, p1a1, pm11, p1m1, p112, pma2 and pmm2, in the
symbols of the International Tables, drawn over four periods with
Conway's orbifold symbols and the motion names hop, step, sidle, jump,
spinning hop, spinning sidle and spinning jump. Solid red lines are
mirrors, dashed red lines glide axes and black lenses centres of
half-turns, and gold and blue pennants are direct and reversed images of
one motif.

Checks: an enumeration of Conway's orbifold symbols of cost 2 with the
order ∞ allowed adds 7 symbols to the 17 wallpaper symbols, those of the
seven frieze groups, each of cost 2 to within 2 × 10⁻¹⁶; for 7 of the 7
groups identify_symmetry() returns the group from the pattern of
symmetrize(), both from the polygons and from their bare vertices.

![Left, gold pennants in four orientations around black lenses and
squares; right, gold squares on a dense lattice of red mirror lines,
dashed glide axes, lenses and squares](gallery/p4_motif_orbits.webp)

#### Orbits of two motifs under p4

7 December 2026

symmetrize() of a pennant and of a square centred on a diagonal of the
cell under the group p4, with the images whose centroids fall in a disk
of radius 2.6 and the symmetry elements that identify_symmetry() finds
drawn over them; the reflection of the square in the diagonal combines
with the quarter-turns of p4 into the group p4m.

Checks: identify_symmetry() returns p4 for the pennant, with rotation
centres as its only elements besides translations, and p4m for the
square, with mirrors in the axes and the diagonals of the cell and glide
axes between them; every copy of the square is direct, since each
reversed image coincides with a direct one.

![Four tilings of irregular tiles in blues, golds, greens, reds and
browns, overlaid with red mirror lines, dashed glide axes and black
lenses, triangles and squares](gallery/deformed_isohedral_elements.webp)

#### Deformed isohedral tilings with their symmetry elements

7 December 2026

isohedral_tiling() of four isohedral types, for each of the groups pgg,
pmg, p31m and p4g the type with the fewest tiles among those on which
both routes return that group, with parameters jittered by factors
uniform on (0.94, 1.06) and random edges of amplitude 0.06, in a window
of half-width 4 and coloured by aspect, with the elements that the
generic route of identify_symmetry() finds: mirrors in red, glide axes
dashed, and centres of rotations of order 2, 3 and 4 as lenses,
triangles and squares.

Checks: deformed, the 81 isohedral types realise 16 groups, and the
generic route agrees with the isohedral route, which reads the group
from the type, on 80 of 81 on patches of 50 to 1848 tiles; the
exception, IH29, returns D₂ on its 50 tiles and p4g, the group of the
isohedral route, in a window of half-width 12 with 60 tiles.

![Left, a hueso mosaic in blue, gold, green and cream with red mirror
lines and black lenses; right, a pajarita mosaic in blue and gold with
black triangles at the centres of three-fold
rotations](gallery/colour_groups_hueso_pajarita.webp)

#### Colour-preserving groups of the hueso and the pajarita

7 December 2026

identify_symmetry(colour = TRUE, method = "generic") on
nasrid_mosaic(colouring = "historical") for the hueso and the pajarita,
with the elements of the colour-preserving group H, the subgroup of the
isometries that map every tile onto a tile of the same colour: the hueso
in four colours has H = pmm, of index 8 in the group p4g of the
outlines, and the pajarita in two colours H = p3, of index 2 in p6.

Checks: the generic and the isohedral routes agree in the coloured
group, the group of the outlines and the index for 8 of the 8 colourings
of the named mosaics; the translation cell of the historical hueso is 4
times as large as that of the outlines and its point group has 4
elements against 8, and 4 × 2 = 8 is the index.

![Dot chart with rows for hueso, avión, pajarita and pétalo: blue dots
for rosette groups left of a dashed line at 1, gold dots for wallpaper
groups to its right](gallery/patch_size_threshold.webp)

#### Kind of group against the size of the safe disk

7 December 2026

identify_symmetry(method = "generic") on patches of the hueso, avión,
pajarita and pétalo in windows of half-width 2.5 to 6 in steps of 0.25,
plotted against ρ = r_(S)/max(2s, λ₂), with r_(S) the radius of the safe
disk, s the median scale of the tiles and λ₂ the second successive
minimum of the lattice; the generic route needs ρ ≥ 1.

Checks: every patch with ρ ≥ 1 returns the group of a patch of
half-width 8 and every patch with ρ \< 1 is read as a finite pattern, so
the threshold of the implementation is the boundary observed; the
smallest patches identified contain 63 tiles of the hueso, 85 of the
avión, 84 of the pajarita and 105 of the pétalo.

![Penrose rhomb tiling in blue and gold with five red mirror lines
through a black pentagon at the centre](gallery/penrose_patch_d5.webp)

#### Symmetry elements of a Penrose patch

7 December 2026

identify_symmetry() of penrose_tiling(generations = 5), the rhombs after
five deflations of the wheel, with the mirrors and the five-fold centre
of the dihedral group that the generic route finds; the substitution
preserves the symmetry of the seed, so the patch tests the rosette
search on five-fold rotations, which no periodic pattern has.

Checks: the patch of 430 rhombs returns D₅, the dihedral group of order
10, with the note that no translation shorter than the radius of its
safe disk maps it to itself; a disk of radius 8 of the octagonal
cut-and-project set with a random offset of the window returns C₁, the
trivial group, since that disk is not centred at a centre of symmetry of
the set.

![Diagrams of the 17 wallpaper groups: unit cells with red mirror lines,
dashed glide axes, black rotation centres and a shaded fundamental
domain](gallery/wallpaper_groups.webp)

#### The 17 wallpaper groups

7 December 2026

The diagram of each wallpaper group in its cell: mirrors as red lines,
glide axes dashed, centres of rotations of order 2, 3, 4 and 6 as
lenses, triangles, squares and hexagons, and the shaded Dirichlet
domain, from the article on plane symmetry groups.

Checks: an enumeration of Conway's orbifold symbols of cost 2 returns
exactly these 17 and, with order infinity allowed, the 7 frieze symbols;
every group has as many cosets as the order of its point group, and its
fundamental domain times that order equals the cell area to 12 digits.

![A hueso mosaic with a dashed safe disc, a red reference tile, gold
translates and blue rotated copies, beside a scatter of the candidate
translation vectors](gallery/translation_search.webp)

#### Translation search on a hueso patch

7 December 2026

The generic route of symmetry detection on 169 hueso tiles: the
differences from a reference tile within the safe disc are tested as
translations, and the first two accepted vectors attain the successive
minima of the lattice, so they form a reduced basis.

Checks: 28 of 60 candidates are accepted, the 32 rejected lead to tiles
turned or reflected, and the two vectors written out step by step have
the lengths of the basis returned by identify_symmetry to 10⁻¹⁶.

![Two line charts of the share of noisy wallpaper patterns identified
against noise, for three tolerances, with the curves collapsing when
noise is divided by the tolerance](gallery/noise_tolerance.webp)

#### Detection under vertex noise

7 December 2026

Gaussian noise on every vertex of 34 wallpaper patterns, two per group,
after random lattice parameters and rigid motions, identified with three
tolerances; measured in units of the tolerance, the three curves nearly
coincide.

Checks: every group is recovered up to a noise of about a thirtieth of
the tolerance; of 353 failures, 331 return C1 and the rest return a
subgroup of the true group, never a larger one.

![Four Nasrid mosaics, hueso, avion, pajarita and petalo, overlaid with
red mirror lines, dashed glide axes and black rotation
centres](gallery/nasrid_elements.webp)

#### Symmetry elements of the named Nasrid mosaics

7 December 2026

The hueso, avión, pajarita and pétalo with the elements that the generic
route finds on patches of about 180 tiles: p4g, p4g, p6 and cm, the
pajarita alone without reflections.

Checks: the generic route agrees with the isohedral route on the
polygons, on the vertex sets clipped to a disc and on polygons with
vertex noise of 0.2 % of the tile scale, and on all 81 isohedral types
deformed by random edges except IH29, whose 50-tile patch is too small
and which agrees at 60 tiles.

## 10 Girih tiles

![Line chart of hexagons per decagon over eight levels of subdivision
for three starting tiles: the bowtie line falls and the decagon and
hexagon lines rise to a dashed level, which all three hold from the
second level on](gallery/girih_hexagon_decagon_ratio.webp)

#### Ratio of hexagons to decagons by level

7 December 2026

girih_subdivide() read through its substitution matrix M, whose entry
M_(ij) counts the small tiles of type i in a large tile of type j with
halves counted as one half, with the rows (36, 10, 6), (80, 22, 14) and
(80, 22, 14) for decagon, hexagon and bowtie: the ratio of hexagons to
decagons in M^(k)e_(j) over eight levels k from each starting tile j,
with e_(j) its unit vector, against √5 (dashed). The equal second and
third rows give as many hexagons as bowties at every level, so the
irrational limiting ratio is that of hexagons to decagons.

Checks: the eigenvalues agree with 36 ± 16√5 and 0, and the right
eigenvector with (1, √5, √5), to 8.9 × 10⁻¹⁶; the row vector a of the
tile areas satisfies aM = λ²a, with λ = 4 + 2√5 the ratio of the large
edge to the small edge, to 1.5 × 10⁻¹⁴, and decagons cover a limiting
share 0.5 of the area.

![The five girih tiles, decagon, pentagon, hexagon, bowtie and rhombus,
with dark strap lines, and below two decagons comparing the greedy
pairing with the girih star](gallery/girih_straps.webp)

#### Girih tiles and their strap lines

7 December 2026

The five girih tiles with unit edges and the lines of girih_pattern(),
which cross every edge midpoint at 54 and 126 degrees; below, the
decagon by the greedy pairing of hankin() at 54 degrees beside the girih
decagon, whose lines run past their first crossing and draw the star
{10/3} with its points at the edge midpoints.

Checks: the areas agree with their closed forms to 8.9 × 10⁻¹⁶ and the
segment lengths with their expressions to 3.3 × 10⁻¹⁶; every line meets
its edge at 54 or 126 degrees to within 2.8 × 10⁻¹⁴ degrees.

![A large decagon, hexagon and bowtie each filled with small decagons,
hexagons and bowties, with pale half tiles along the large
edges](gallery/girih_rules.webp)

#### Subdivision rules of the large decagon, hexagon and bowtie

7 December 2026

The large tiles of edge 4 + 2√5 covered by small decagons, hexagons and
bowties, as in the rules of Lu and Steinhardt for the Darb-i Imam panel;
the halves cut by a large edge are drawn pale, and every large edge is
cut at τ² and τ² + 2τ.

Checks: the children cover their parents with relative area errors of at
most 10⁻¹²; the substitution matrix has eigenvalues 36 ± 16√5 and 0, and
its equal second and third rows make small hexagons and small bowties
equally numerous at every level, so that their ratio is 1 and not the
golden ratio stated on p. 1107 of the 2007 paper, while hexagons and
decagons tend to the ratio √5.

![A large decagon with a thick gold ten-pointed star, a red pattern of
medium strap lines and a fine navy pattern of small strap
lines](gallery/girih_scales.webp)

#### Three scales of strap lines

7 December 2026

The lines of girih_pattern() on one large decagon (gold), on its
subdivision of 211 tiles (red) and on its second subdivision of 14,211
tiles (navy); consecutive scales differ by the factor 4 + 2√5, and the
third scale has no historical counterpart.

Checks: the area fractions of the small tiles at the second level
reproduce the column M²e₁ = (2576, 5760, 5760) of the substitution
matrix to 3.7 × 10⁻¹⁰.

![Ivory interlaced bands on a lapis ground, passing alternately over and
under each other around ten-pointed stars](gallery/girih_interlace.webp)

#### Interlace on a subdivided decagon

7 December 2026

The centre of interlace() on the lines of the 181 whole tiles of one
subdivided decagon, with band width 0.24 for small edge 1.

Checks: at each of the 550 interior edge midpoints the line of one tile
continues straight into a line of its neighbour, with a direction error
of at most 3.6 × 10⁻¹⁵; the 860 crossings on 123 strands alternate over
and under along every strand.

![A large decagon and a large bowtie joined along an edge, both
subdivided into small tiles, with gold large-scale and navy small-scale
strap lines](gallery/girih_pair.webp)

#### Decagon and bowtie with a common edge

7 December 2026

girih_subdivide() on a large decagon and a large bowtie that share an
edge, with the strap lines of both scales; along the common edge the
halves cut from the two sides fuse into whole tiles, and the small-scale
lines run straight across the former large edge.

Checks: 42 = 30 + 18 − 6 halves remain, all on the outer boundary.

## 11 Star patterns

![Three regular octagons with dark lines from their edge midpoints: a
convex sixteen-sided polygon, the octagon of the midpoints and an
eight-pointed star](gallery/star_construction.webp)

#### Motif of the regular octagon at three contact angles

7 December 2026

hankin() on one regular octagon with unit edge: below the threshold
180/8 = 22.5 degrees the rays enclose a convex 16-gon, at the threshold
the octagon of the edge midpoints, and above it an eight-pointed star
whose points sit at the midpoints.

Checks: over 28 regular polygons and contact angles the region found by
star_regions() is the one predicted by the threshold 180/n degrees, the
segment lengths agree with the closed form ℓ(θ) = R sin(π/n) cos(π/n) /
cos(θ − π/n) to 8.9 × 10⁻¹⁶ and the star areas with n a ρ sin(π/n) to
1.8 × 10⁻¹⁵.

![Three decagons with the greedy star, the chords of the star polygon
ten over three and the girih decagon, above two hexagonal patches with
six-pointed stars and with straight lines](gallery/star_pairing.webp)

#### Greedy and collinear pairing of rays

7 December 2026

At 54 = 180 × 3/10 degrees the greedy rule draws the outline of the star
{10/3}, the collinear rule its ten chords, and girih_pattern() keeps the
chords up to their second crossings; on the hexagonal tiling at 60
degrees the collinear rule joins the chords of adjacent hexagons into
straight lines.

Checks: for every n from 5 to 16 and 2 ≤ j \< n/2 (42 cases) the
collinear rule at 180j/n degrees draws the n chords of {n/j}, of length
2a sin(πj/n) to 2.2 × 10⁻¹⁵, the greedy endpoints lie on the chords to
5.5 × 10⁻¹⁶, and the first crossing of every chord lies at ℓ(πj/n) from
its start to 1.6 × 10⁻¹⁵; on 6.6.6 the lines cut the patch into 192
hexagons and 450 triangles of edge 0.5, the trihexagonal tiling at half
scale.

![Eleven square panels of Archimedean tilings, each overlaid with a dark
star pattern](gallery/star_substrates.webp)

#### Star patterns on the eleven Archimedean tilings

7 December 2026

hankin() on the eleven Archimedean tilings with unit edge, at 72, 67.5
or 60 degrees, with the tiles coloured by number of sides.

Checks: the translational units have the area of their lattice cells to
2.7 × 10⁻¹⁶, every interior vertex has the configuration of its tiling,
and on patches of window 11 identify_symmetry() reads the regions of
every pattern with the group of its substrate (p6m, p4m, p6, cmm, p4g
and the rest), with no ray left unpaired.

![Five panels of the truncated square tiling with coloured regions:
octagons, then quadrilaterals and pentagons, then four- and
eight-pointed stars](gallery/star_sweep.webp)

#### Contact angle on the truncated square tiling

7 December 2026

star_regions() of hankin() on the tiling 4.8.8 at 33.75, 45, 56.25, 67.5
and 78.75 degrees, multiples of 180/16; the squares pass their threshold
of 45 degrees from convex octagons through the quadrilateral of their
midpoints to four-pointed stars.

Checks: on patches of window 11 no ray is left unpaired at any of the
five angles, and the regions keep the group p4m of the substrate.

![A long strip of star pattern whose stars sharpen from left to
right](gallery/star_deformation.webp)

#### Contact angle that grows across a strip

7 December 2026

hankin() on a strip of the tiling 4.8.8 with the contact angle 22 + 60
(x + 15)/30 degrees at the edge midpoint (x, y), so that the two tiles
of an edge use the same angle and the lines still cross in an X.

Checks: 12 rays are left unpaired, all in the three octagons centred at
x = −14.86, whose edges receive angles from 19.9 to 24.7 degrees, on
both sides of the octagon threshold of 22.5 degrees; the tiling with
67.5 degrees in the octagons and 60 in the squares leaves none.

![Three hexagonal star patterns with blue hexagons and gold six-pointed
stars; with growing separation small red rhombi open between the
chevrons of each edge](gallery/star_two_point.webp)

#### Two-point patterns on the hexagonal tiling

7 December 2026

star_regions() of hankin(angle = 60, delta) for separations 0, 0.15 and
0.3: each contact point becomes the corner of a V, and the two chevrons
of an edge enclose a small rhombus.

Checks: the segments have the length (1 + δ) ℓ(60°) to 1.4 × 10⁻¹⁵, at
most two segments start at any contact point, the rhombus sides equal
(δ/2)/cos θ to 1.1 × 10⁻¹⁵, and the regions keep the group p6m for all
three separations.

![A Cairo pentagonal tiling with a hexagonal star pattern, and two
tetrakis square tilings, one red with sparse lines and one with a dense
pattern of stars](gallery/star_laves.webp)

#### Star patterns on two Laves tilings

7 December 2026

hankin() at 60 degrees on the Cairo pentagonal tiling, which pairs every
ray, and on the tetrakis square tiling, whose right isosceles triangles
leave rays unpaired unless the test of inclusion is dropped.

Checks: on the tetrakis patch 100 of the 300 rays stay unpaired with
inside = TRUE and none with inside = FALSE, at the price of 100 segments
that end outside their own tile; the hexagonal, square, triangular,
Cairo pentagonal and rhombille duals pair every ray at all four angles
tested.

![A round patch of Penrose rhomb tiling covered by a star pattern whose
regions are coloured by shape](gallery/star_penrose.webp)

#### Star pattern on a Penrose rhomb tiling

7 December 2026

star_regions() of hankin(angle = 72) on five generations of deflation of
the default seed of penrose_tiling(), ten thin half-rhombs around a
point; the pattern has no period.

Checks: the pattern has 3,040 segments and no unpaired ray, its regions
take six shapes, and identify_symmetry() reads both the tiling and the
regions as D5, the dihedral group of order 10.

## 12 Interlace

![Close view of cream bands on navy ground passing over and under, with
dashed pattern lines and gold arrows marking the band width w and the
gap g](gallery/interlace_band_gap.webp)

#### Band width and gap at one crossing

7 December 2026

interlace(width = 0.2) on hankin(angle = 67.5) of the tiling 4.8.8,
which sets the band width w = 0.2 and leaves the gap g at its default
w/3: at a crossing a strip of half-width w/2 + g about the line above is
cut from the band below, so that a gap g separates the edge of the band
above from the cut ends of the band below; the dashed lines are the
lines of the pattern.

Checks: on fourteen patterns the distance from the line above to the
nearest vertex of the band below within distance L of a crossing, L the
half-length of the cut, equals w/2 + g to within 2 × 10⁻⁸, a few steps
of the grid to which polyclip rounds the coordinates, and 0 crossings
fail the test that the band above contains the crossing and the band
below does not.

![Three views of one octagon and square star pattern: its lines with red
crossing points, its faces in two alternating colours with a thick
stroke at every crossing, and the woven bands over the coloured
faces](gallery/interlace_checkerboard.webp)

#### Checkerboard rule of an interlace

7 December 2026

interlace() on hankin(angle = 67.5) of the tiling 4.8.8: the faces of
the pattern take two colours by the parity of the lines crossed from a
far point, and at every crossing the band above is the one whose line,
turned counterclockwise onto the other, sweeps the red sectors.

Checks: on fourteen patterns (the eleven Archimedean ones, a two-point
and a collinear variant, and a Penrose patch) the alternation read from
the arc lengths fails 0 times, the line above read from the bands sweeps
sectors of one colour along every strand, and the count of regions
equals c + 1 − k/2 from Euler's formula, c the crossings and k the loose
ends.

![Three interlaces on dark blue ground with bands in several colours:
closed loops on the trihexagonal tiling, straight lines and zigzags on
the elongated triangular tiling, and two zigzag families on the octagon
and square tiling](gallery/interlace_strands.webp)

#### Strands of three periodic interlaces

7 December 2026

interlace(width = 0.14) on 3.6.3.6 at 60 degrees, whose strands close in
loops, on 3.3.3.4.4 at 60 degrees, with straight lines of period 1 and
zigzags, and on 4.8.8 at 67.5 degrees.

Checks: every closed and periodic class of strands of the eleven
Archimedean patterns has an even number of crossings per loop or per
period, the loops of 3.6.3.6 have length 9 and 12 crossings, and on the
three regular tilings the length per period equals 4ℓ(θ) to 1.3 × 10⁻¹⁵.

![An octagon and square interlace with blue, red and gold regions beside
a plain weave of cream bands on dark blue](gallery/interlace_weave.webp)

#### Interlace of a star pattern and plain weave

7 December 2026

Left: interlace(width = 0.12) on hankin(angle = 67.5) of 4.8.8, regions
coloured by type. Right: the collinear rule on the square tiling at 45
degrees draws a grid of straight lines, whose interlace is the plain
weave of textiles.

Checks: identify_symmetry() reads p4m for both patterns and p4 for the
first interlace, p4g for the weave; 136 of 136 symmetries tested on
twelve patterns preserve the interlace exactly when they preserve
orientation and the shading, or reverse orientation and exchange the
colours.

![Close view of an interlace on a Penrose rhomb tiling with cream bands
over regions in blue, gold, red, lilac and
green](gallery/interlace_penrose.webp)

#### Interlace on a Penrose rhomb tiling

7 December 2026

Centre of interlace(width = s/14) on hankin(angle = 72) of five
generations of penrose_tiling("P3"), s the median edge; the whole patch
has 1,080 crossings on 125 strands.

Checks: every crossing is clear at the default width s/12; the cut of an
X at 36 degrees, of half-length 2.498 w, reaches a second crossing of
the same two strands at distance s sin 18° and removes its upper pass
only above w = s/8.08, confirmed by 100 and 280 unclear crossings at
s/8.05 and none at s/8.1 on four and five generations.

## 13 Colour symmetry

![Forty-six small square panels of flag-shaped motifs in dark blue and
gold, each labelled with a pair of plane group
names](gallery/colour_types_wallpaper.webp)

#### The 46 types of two-colour wallpaper patterns

7 December 2026

One representative of each type from two_colourings(), labelled G / H
with G the group of the outlines and H the colour group, a subgroup of
index 2.

Checks: the subgroups of index 2 of the 17 groups, 2^(d) − 1 for each,
fall into 46 orbits under the affine normaliser, searched over integer
matrices of determinant ±1 and quarter-cell shifts, the count of
Washburn and Crowe; d agrees with the rank read from the orbifold
presentation reduced modulo 2 for 17 of 17 groups.

![Seventeen strips of flag-shaped motifs in dark blue and gold, each
labelled with a pair of frieze group
names](gallery/colour_types_frieze.webp)

#### The 17 types of two-colour friezes

7 December 2026

One representative of each type from two_colourings() on the seven
frieze groups, labelled G / H.

Checks: the 21 subgroups of index 2 of the seven frieze groups fall into
17 orbits under the reflections in the two axes and the shifts along the
strip, the count of Washburn and Crowe.

![Seven square panels of one pattern of small corner motifs, each
coloured differently in dark blue and gold](gallery/colour_p4m.webp)

#### Perfect two-colourings of p4m

7 December 2026

plot(two_colourings("p4m")): one panel per subgroup of index 2, each the
colour group of a perfect colouring of the pattern of symmetrize().

Checks: colour_permutations() finds every colouring perfect and
identify_symmetry(colour = TRUE) reads a colour group of index 2; the
seven subgroups form five types.

![Four Nasrid tilings in their historical colours: hueso in white,
black, honey and green; avión in black and white; pajarita in blue and
white; pétalo in green and white](gallery/colour_nasrid.webp)

#### Historical Nasrid colourings

7 December 2026

nasrid_mosaic(colouring = "historical") for the hueso, avión, pajarita
and pétalo, with the group of the outlines and the colour group.

Checks: the avión, pajarita and pétalo colourings are perfect, of types
p4g / cmm, p6 / p3 and cm / pm with halved translations; on the hueso 2
of 10 generators, the identity among them, induce a permutation of its
four colours.

## 14 Hyperbolic ornament

![Six Poincaré disks of regular tilings whose polygons shrink toward the
rim: octagons in three colours, twelve-gons in three, pentagons in two,
hexagons in four, squares in five and triangles in
seven](gallery/hyperbolic_perfect_colourings.webp)

#### Perfect colourings of six regular hyperbolic tilings

7 December 2026

hyperbolic_tiling(p, q, colours = k) for {8, 3}, {12, 3} and {5, 4} in
3, 3 and 2 colours and for {6, 4}, {4, 5} and {3, 7} in 4, 5 and 7
colours, where {p, q} denotes the tiling by regular p-gons with q at
each vertex, drawn in the Poincaré disk without the tiles of Euclidean
size below 0.003. Each colouring is a permutation representation of the
group of orientation-preserving symmetries on the colours, so every
orientation-preserving symmetry of the tiling permutes the colours, and
neighbouring tiles differ in colour.

Checks: for eight tilings the inradius and the circumradius of the drawn
central polygon agree with their closed forms to 6.7 × 10⁻¹⁶, and its
area by quadrature with 2,001 points per edge agrees with the
Gauss-Bonnet area (p − 2)π − 2πp/q to 6.1 × 10⁻⁷ in relative terms. The
search up to seven colours finds no perfect colouring of {7, 3}, while
its dual {3, 7} has one in seven, and none in two colours for q = 3, 5
or 7, whose vertices are surrounded by odd cycles of tiles.

![One star pattern of blue, gold and green eight-pointed stars with
cream rosettes, shown in a Poincaré disk, in a Klein disk with straight
bands, in an upper half-plane and in a horizontal
band](gallery/hyperbolic_models_83.webp)

#### Hyperbolic star pattern in four models

7 December 2026

hankin(hyperbolic_tiling(8, 3, colours = 3), angle = 67.5), with the
stars in the perfect 3-colouring of the tiles, taken by
hyperbolic_model() from a point z of the Poincaré disk to the Klein disk
by z ↦ 2z/(1 + \|z\|²), to the upper half-plane by z ↦ i(1 + z)/(1 − z)
and to the band model by z ↦ (2/π)log((1 + z)/(1 − z)). Geodesics become
straight chords in the Klein disk, which distorts angles, whereas the
half-plane and the band are conformal.

Checks: on 2,000 random pairs of points within Euclidean radius 0.95,
where hyperbolic distances reach 6.6, the Klein and half-plane distances
of the images equal the disk distances to 3.1 × 10⁻¹⁴ and 8.7 × 10⁻¹⁵ in
relative terms; in the Klein image of the tiling {8, 3} of octagons,
three at each vertex, the edge points of 40 tiles lie within 3.8 × 10⁻¹⁶
of the chords through their ends.

![Six Poincaré disks of motifs with cream bands: eight-, six-, five-,
twelve- and ten-pointed stars and a pattern of squares, in blues, golds,
greens, reds and black, shrinking toward the
rim](gallery/hyperbolic_star_patterns.webp)

#### Hyperbolic star patterns by Hankin's method

7 December 2026

hankin(hyperbolic_tiling(p, q, colours = k), angle) on {8, 3} at 67.5
degrees, {6, 4} at 60, {5, 4} at 72, {12, 3} at 75, {4, 5} at 45 and
{10, 3} at 72, where {p, q} denotes the tiling by regular p-gons with q
at each vertex: geodesic rays leave every edge midpoint at the contact
angle θ and stop where they meet, the stars take the perfect colouring
of their tiles, and the band width is proportional to 1 − \|z\|² at the
point z of the disk, so that the bands shrink toward the rim with the
tiles.

Checks: on 56 patterns, eight tilings at seven contact angles from 15 to
85 degrees, the measured angles and lengths agree with the closed forms
of Hankin's construction to 2.6 × 10⁻¹³, and the six patterns drawn
agree to 1.1 × 10⁻¹³; the star angle turns reflex at 28.42 degrees on
{8, 3}, against 22.5 on the Euclidean octagon.

## 15 Spherical ornament

![Eighteen shaded polyhedra in three rows, from the tetrahedron to the
truncated icosidodecahedron, with faces coloured blue, gold, green,
sand, red and violet by their number of
sides](gallery/platonic_archimedean_solids.webp)

#### The five Platonic and thirteen Archimedean solids

7 December 2026

plot(polyhedron(name)) for every solid of polyhedra(), each built by
Wythoff's construction as the orbit of one point of the fundamental
triangle of a reflection group (2, 3, n), n = 3, 4, 5, generated by the
reflections in the sides of the spherical triangle with angles π/2, π/3
and π/n, and drawn in orthographic projection with one colour per number
of sides; the two snub solids come from the rotation subgroup.

Checks: the vertex configurations read from the computed faces agree
with the classical list for 18 of the 18 solids, every solid has V − E +
F = 2 for its V vertices, E edges and F faces, its edges have one length
to 4.1 × 10⁻¹⁵ on the unit circumsphere, and the angular defects sum to
4π to 4.3 × 10⁻¹⁴. The three reflection groups have the orders 24, 48
and 120 that the area of their triangle predicts.

![Three shaded globes covered by curved tiles in red, sand, gold, blue
and green, above three square views of curved tilings in gold and sand,
green and blue, and green and sand](gallery/spherical_tilings.webp)

#### Six spherical tilings

7 December 2026

plot(spherical_tiling(name), projection): the radial projections of the
truncated cuboctahedron, snub cube and rhombicosidodecahedron in
orthographic view, and of the truncated octahedron, icosidodecahedron
and truncated icosahedron in stereographic projection from the point
opposite the centre of a tile with the most sides, which is conformal
and draws the great-circle edges as circular arcs. The 60 edges of the
icosidodecahedron lie on six great circles.

Checks: over the 18 tilings the tile areas sum to 4π to 4.1 × 10⁻¹⁴ and
the angles at a vertex sum to 360 degrees to 5.7 × 10⁻¹⁴ degrees; on the
truncated icosahedron the spherical pentagons and hexagons have the
angles 111.3813 and 124.3094 degrees, against 108 and 120 for the planar
faces.

![Six shaded globes covered by star patterns with cream bands: stars in
gold, blue, green and red among pale grey
rosettes](gallery/spherical_star_patterns.webp)

#### Star patterns on the sphere

7 December 2026

plot(hankin(spherical_tiling(name), angle)) on the truncated icosahedron
and the snub dodecahedron at 60 degrees, the rhombicosidodecahedron at
55, the truncated cuboctahedron at 67.5, the icosidodecahedron at 54 and
the dodecahedron at 72: rays along great circles leave each edge
midpoint at the contact angle, the stars are coloured by the number of
sides of their tile, and the band width is proportional to the depth
toward the viewer.

Checks: over the 18 tilings and the contact angles 20, 35, 50, 65 and 80
degrees, 170 measurements of the contact angle, the segment length and
the star angle agree with the closed forms to 3.5 × 10⁻¹², and the six
patterns drawn agree to 7.7 × 10⁻¹³; on the dodecahedron the star angle
turns reflex at 31.717 degrees, below the Euclidean 36, and passes from
179.049 to 180.951 degrees between half a degree below and half a degree
above it.

![Two square views of star patterns in stereographic projection: gold
and blue stars with cream rosettes growing away from a central hexagon,
and green and blue regions with cream rosettes around a central
pentagon](gallery/spherical_star_stereographic.webp)

#### Spherical star patterns in stereographic projection

7 December 2026

plot(pattern, projection = "stereographic", radius = 1.6) for the
truncated icosahedron at 60 degrees, centred on a hexagon, and the
icosidodecahedron at 54 degrees, centred on a pentagon; the projection
is conformal, so the bands cross at the contact angles of the sphere
while the stars grow away from the centre.

Checks: the rotation by 72 degrees about a five-fold axis maps the 180
meeting points of the truncated icosahedron pattern onto meeting points
to 2.7 × 10⁻¹⁵; on that solid the star angle turns reflex at 34.866
degrees on the pentagons and 28.340 degrees on the hexagons, below the
Euclidean 36 and 30.

## 16 Symmetric chaos

![Eight round chaotic attractors in blue with gold and red ridges, in
two rows, with five-, six-, seven- and nine-fold rotational symmetry,
some with mirror lines and some twisted](gallery/chaos_icons.webp)

#### Eight symmetric icons

7 December 2026

plot(symmetric_icon(lambda, alpha, beta, gamma, omega, n, n_iter = 4e6,
res = 600)): the density of an orbit of four million steps of the map
F(z) = (λ + α\|z\|² + β Re(z^(n)) + iω) z + γ z̅^(n−1), which commutes
with the rotation by 2π/n for every choice of the parameters and with
complex conjugation only when ω = 0, coloured from blue to gold and red
by the logarithm of the visits; each title gives the group detected from
the moments of the orbit and the largest Lyapunov exponent.

Checks: for n from 3 to 9, one step of the compiled kernel commutes with
the rotation to 1.1 × 10⁻¹⁵ on 200 random points, with conjugation
exactly when ω = 0, and the defect F(z̅) − conj(F(z)) equals 2iωz̅ to 2.4
× 10⁻¹⁶; the exponent estimator reproduces log\|0.6 + 0.5i\| and log 0.7
on two linear maps to 1.6 × 10⁻¹⁵.

![Six frames: two thin crosses, then blue and gold lobes on four sides
that grow and touch, a frame of scattered dots, and two dark green
diamonds where the colours have
merged](gallery/chaos_collision_frames.webp)

#### Collision of conjugate attractors

7 December 2026

Six frames of the animation of the symmetric-chaos article, for λ from
−2.30 to −2.50 in the D₄ family with α = 2.648, β = 0.5092 and γ =
−0.602: two orbits that start at z₀ and at its rotation by π/2 reach two
attractors with the group D₂, drawn in blue and gold, until the
attractors meet near λ = −2.40 and merge into one attractor with the
group D₄, where both colours overlap into green; at λ = −2.42 the orbits
are periodic.

Checks: before the collision the density at λ = −2.38 lies at the
relative L¹ distance 2.000 from its rotation by π/2, the largest
possible, so the two attractors are disjoint; the change lies between λ
= −2.4025 and −2.4000 on a grid of step 0.0025, and at λ = −2.46 the
density differs from its rotation by 0.032, as much as the densities of
two orbits of 10⁶ points from different starts.

![Eight square periodic patterns in blue with gold ridges: four on the
square lattice with crosses, circles and swirls, four on the hexagonal
lattice with rosettes, six-pointed stars and
pinwheels](gallery/chaos_quilts.webp)

#### Eight symmetric quilts

7 December 2026

plot(symmetric_quilt(lattice, weights, omega, m, shift, n_iter = 6e6,
res = 400), cells = 2): the density of an orbit of a map of the torus
built from the gradients of invariant potentials of the square and
hexagonal lattices, repeated over a window of two cells; the title gives
the wallpaper group of the map, p4m and p6m for ω = 0 and p4 and p6 when
the rotational term ω breaks the mirrors.

Checks: on 200 random points the rotation commutes with the map modulo
the lattice to 6.1 × 10⁻¹⁵ and the reflection to 5.1 × 10⁻¹⁶ when ω = 0;
the Fourier distance of each density from its image under a symmetry of
its map falls from 0.0178–0.0318 at 2 × 10⁵ points to 0.0030–0.0110 at 4
× 10⁶, while for the broken reflection it stays above 0.54.

![Six square panels of basins of Newton's method in gold, blue, green,
sand and red, with white dots at the roots and fractal boundaries of
beads and petals, one with black disks and two with twisted
spirals](gallery/chaos_newton_basins.webp)

#### Basins of Newton's method

7 December 2026

plot(newton_basins(roots, res = 800, relax = a, maxit = 120)) for z³ −
1, z⁵ − 1, z³ − 2z + 2, z(z⁷ − 1), and z³ − 1 and z⁴ − 1 with the
complex relaxation factors 1 + 0.6i and 0.9 − 0.45i: each point is
coloured by the root that it reaches and darkened with the number of
steps, the roots are white circles, and the black disks of z³ − 2z + 2
form the basin of the superattracting cycle {0, 1}.

Checks: from 1.1, the step relaxed by a = 1/2 takes 27 steps to the
tolerance 10⁻⁹, against 26.6 from linear convergence at the rate 1/2; on
a 400 × 400 grid the four basins of z⁴ − 1 hold 0.2488 of the grid each
and the rotation by π/2 maps each basin onto the next at 99.986 percent
of the points, all disagreements on the boundary.

## 17 Circles and Kleinian groups

![Four round Apollonian packings of tangent circles in blue, gold,
green, grey and red, each filling a bounding circle with ever smaller
circles in the gaps](gallery/apollonian_packings.webp)

#### Four Apollonian packings

7 December 2026

plot(apollonian_gasket(root, max_curvature = 600 \|k₁\|), palette) for
the root quadruples (−1, 2, 2, 3), (−2, 3, 6, 7), (−3, 5, 8, 8) and
three equal circles of curvature 1 + 2/√3 inside a circle of curvature
−1: each circle is created from three tangent ones by the replacement k′
= 2(k₁ + k₂ + k₃) − k of the Descartes relation, and coloured by the
logarithm of its curvature.

Checks: enumerated to the curvature 10⁴, the 183,210 circles of five
packings hold the Descartes relation to 8.3 × 10⁻¹⁶, none appears twice,
the slope of log N(K) lies within 0.0026 of the dimension 1.305688, and
the uncovered area falls by 4.90 to 4.97 per decade against 10^(2−δ) =
4.948; the curvatures of (−1, 2, 2, 3) fill the residue classes 2, 3, 6,
11, 14, 15, 18 and 23 modulo 24, and no uncovered point lies farther
than 0.945/K from a circle of curvature at most K.

![Two sets of four large disks in blue, gold, green and red, each
holding chains of smaller lighter and darker disks nested inside one
another along an arc](gallery/schottky_nested_disks.webp)

#### Nested disks of two Schottky groups

7 December 2026

plot(schottky_group(1, r, depth = 7)) for r = 0.6 and 0.7: the
generators a(z) = 1 − r²/(z + 1) and b(z) = i + r²/(z + i), each an
inversion in a circle followed by a reflection, pair the circles about
−1 and 1 and about −i and i, and the disks of the 4 · 3^(n−1) reduced
words of length n nest inside the disks of length n − 1, coloured by the
first letter of the word.

Checks: the generators equal the inversions followed by the reflections
to 9.9 × 10⁻¹⁶, their traces equal 2/r exactly, every disk lies inside
its parent with a positive margin computed from the exact image of a
circle, and every disk is orthogonal to the invariant circle \|z\| = √(1
− r²) to 1.1 × 10⁻¹⁵, on which the limit set is a Cantor set.

![Six frames of four coloured disks that grow from small separate disks
to large disks almost touching, with inner chains of nested disks
growing with them](gallery/schottky_radius_sweep.webp)

#### Schottky groups from r = 0.30 to 0.705

7 December 2026

Six frames of the animation of the circles article: the disks of the
words of length 1 to 6 as the radius of the four circles grows toward
c/√2 ≈ 0.7071, where neighbouring circles touch; the chains of nested
disks spread along the invariant circle as the gaps between the four
circles close.

Checks: at r = 0.3 the largest disk shrinks by a factor of 0.050 from
length 6 to length 7, at r = 0.7 by 0.738, and the nesting margin at
length 7 is positive at r = 0.3, 0.5, 0.6, 0.7 and 0.705.

![Nine limit sets drawn as thin lines in blue, gold, green and red: an
Apollonian gasket, a pair of tangent circles, a single circle, and six
lacy curves of tangent circles and
spirals](gallery/kleinian_limit_sets.webp)

#### Limit sets of nine groups with a parabolic commutator

7 December 2026

plot(kleinian_group(ta, tb, epsilon = 0.002)): the generators of
Grandma's recipe of Mumford, Series and Wright, whose commutator has
trace −2 because t_(ab) solves t_(ab)² − t_(a)t_(b)t_(ab) + t_(a)² +
t_(b)² = 0, and the depth-first search over reduced words that maps
fixed points of words into the limit set, with real traces in the first
row, one complex trace in the second and complex-conjugate traces in the
third.

Checks: the traces and determinants agree with their prescribed values
to 3 × 10⁻¹⁵; the images of 2,000 points of each set under the four
generators lie within 1.97ε of the set at the 99th percentile; for t_(a)
= t_(b) = 2 no point lies inside a disk of the (−1, 2, 2, 3) packing
(−5.8 × 10⁻¹⁵) and every circle of curvature up to 50 has points within
0.58ε; for t_(a) = t_(b) = 3 the points lie on the unit circle to 9.3 ×
10⁻¹⁵.

## 18 Tiles, knots and curves

![Three square patches: blue and red regions bounded by wavy
quarter-circle curves, the same curves drawn as coloured ribbons with
small gold rings, and a patch of blue and red
triangles](gallery/ornaments_smith_truchet.webp)

#### Smith and Truchet tilings

7 December 2026

plot(truchet_tiling(20, seed = 3)) with the regions coloured by the
parity of the lattice corners they contain, the same tiling with one
colour per curve, and truchet_tiling(20, style = "triangle", seed = 5)
with the half-coloured tile of Truchet's memoir of 1704 in its four
orientations.

Checks: on a 60 × 40 tiling the parity colour changes across all 4,800
arcs and agrees across all 40,000 sampled pairs of points on the sides
of the tiles; 100 = n₁ + n₂ curves are open and the arcs of the 324
curves add up to 4,800.

![Log-log density of loop length against radius of gyration following a
red line of slope 7/4, beside a square of grey curves with eight long
fractal curves in red, blue, gold, green, purple, orange, teal and
brown](gallery/ornaments_percolation_hulls.webp)

#### Percolation hulls of random Smith tilings

7 December 2026

Closed loops of four tilings truchet_tiling(1500, seed = 1:4) at p =
1/2, number of arcs against radius of gyration with the line of slope
7/4, and the eight longest curves of a 150 × 150 tiling. Every tile
opens one bond of the even corner lattice, in the direction (1, 1) with
probability p and (1, −1) with 1 − p, so the tiling is critical bond
percolation for every 0 \< p \< 1.

Checks: pooled slope 1.757 over radii 4 to 187.5 and 1.749 (95 %
interval 1.732 to 1.767) from radius 8; single tilings 1.747 to 1.773;
at p = 0.2 slopes 1.754 to 1.779; no slope departs from 7/4 by more than
0.029.

![Four panels of interlaced bands: a blue plain plait, a symmetric knot
in red, gold, blue and green, a blue knot with two green strands, and a
pale knot with its grid of blue edges, gold contracted edges and dashed
red deleted edges](gallery/ornaments_celtic_knots.webp)

#### Celtic knots and the graph of a knot

7 December 2026

plot(celtic_knot(6, 4)), celtic_knot(7, 5, p_break = 0.22, seed = 8) and
celtic_knot(8, 5, p_break = 0.3, symmetric = FALSE, seed = 4); lower
right, the grid of the symmetric knot, whose breaks contract the edges
along their walls and delete the edges across them, so the knot is the
medial graph of the minor H.

Checks: the plain plait on P × Q cells has gcd(P + 1, Q + 1) strands on
all 48 grids up to 8 × 6, proved by unfolding the strands to lines of
slope 1 on a torus; the bicycle-space count 1 + rank N − rank NN^(T)
agrees with the traced count on 293 of 293 random knots; 40 of 40 knots
drawn with interlace() have every crossing clear and alternate along
every strand.

![A disc of coloured florets in blue, gold, green and red arranged in
spirals, beside the same florets joined by blue and gold segments into
two crossing families of spirals](gallery/ornaments_phyllotaxis.webp)

#### Florets and parastichies at the golden angle

7 December 2026

plot(phyllotaxis(1500)) with florets coloured by their index modulo the
rim parastichy number, and the parastichies of the two families joining
each floret to its neighbours at the two parastichy offsets.

Checks: the record returns of sα_(g)/360 to the nearest integer for s ≤
20,000 fall exactly at the Fibonacci numbers 1, 2, 3, 5, …, 17,711; the
florets within radius r number ⌊r²/c²⌋ for the scale c; in eight rings
of phyllotaxis(5000) the parastichy numbers are consecutive Fibonacci
numbers from 21 and 34 to 144 and 233.

![A jagged blue curve of packing efficiency against divergence angle
from 135 to 140 degrees with a gold dashed line at its highest peak,
above three florets discs at 137.3 degrees, the golden angle and 137.6
degrees](gallery/ornaments_packing_efficiency.webp)

#### Packing efficiency against the divergence angle

7 December 2026

Minimum nearest-neighbour distance of florets 300 to 3000 divided by the
hexagonal spacing c√(2π/√3), at steps of 0.01 degrees, and
phyllotaxis(1500) at 137.3 degrees, the golden angle and 137.6 degrees.

Checks: the largest efficiency of the 502 angles, 0.880, falls at the
golden angle 137.5078 degrees; the next is 0.860 at 136.87 degrees; 135
= 360 · 3/8 and 137.14 = 360 · 8/21 degrees give 0.038 and 0.101, and
0.1 degrees away from the golden angle the efficiency drops by at least
24 %.

![Six frames of florets in blue, gold, green and purple: tight spirals,
separate spiral arms, a nearly uniform disc at the golden angle,
coloured spiral arms and radial
spokes](gallery/ornaments_phyllotaxis_sweep.webp)

#### Vogel's spiral from 137 to 138 degrees

7 December 2026

Six frames of the animation of the ornaments article, phyllotaxis(1200,
angle) coloured by the index modulo 34 at 137.0, 137.2, 137.4, 137.5078,
137.7 and 138.0 degrees: away from the golden angle the florets gather
into spiral arms and spokes whose number is the denominator of a nearby
rational turn.

Checks: the frames use the same constructor as the efficiency curve,
whose value at the golden angle is the largest of the sweep.

![A grid of thirty roses in thin coloured lines: circles, four-, three-
and many-petalled flowers and overlapping loops, rows n = 1 to 6 and
columns d = 1 to 5](gallery/ornaments_roses.webp)

#### Roses r = cos(nθ/d)

7 December 2026

plot(rose_curve(n, d)) for n = 1 to 6 and d = 1 to 5, coloured along one
period; an index that is not in lowest terms repeats the reduced rose.

Checks: least period dπ for nd odd and 2dπ otherwise, n or 2n petals,
symmetry D_(m) and signed area T/4 proved and checked on eight roses:
closure at most 7.3 × 10⁻¹⁶, every shorter candidate period displaces
the curve by at least 1.732, shoelace areas within 6.9 × 10⁻⁶ relative,
rotations by 2π/m within 0.054 sampling steps and finer rotations off by
at least 31.7 steps.

![Ten curves in thin coloured lines: cardioid, nephroid, astroid,
deltoid, ellipse, three star-shaped hypotrochoids and two looped
epitrochoids](gallery/ornaments_trochoids.webp)

#### Ten trochoids

7 December 2026

plot(trochoid(R, r, d)) for the cardioid, nephroid, astroid, deltoid,
the ellipse R = 2r, three hypotrochoids and two epitrochoids, coloured
along one period.

Checks: with ρ = r, h = d and g = gcd(R, r), least period 2πρ/g,
symmetry D_(R/g) and signed areas (πρ/g)((R &mnplus; ρ)² &mnplus; (R
&mnplus; ρ)h²/ρ) proved, the upper signs for the hypotrochoid; the
closed form gives the classical areas 6π, 12π, 6π, 2π and 3π with no
difference in double precision; closure at most 5.9 × 10⁻¹⁵ and shoelace
areas within 6.9 × 10⁻⁶ relative of the closed form.

## 19 Rendering and export

![Interlocking three-armed tiles with curved edges in dark blue and
gold, outlined in ivory, filling the square edge to
edge](gallery/render_art_pajarita.webp)

#### Pajarita mosaic rendered as art

7 December 2026

render_art(nasrid_mosaic("pajarita", window = 6), width = 1600, palette
= "embajadores", ink = "#F5F0E6", window = c(-2.5, 2.5, -2.5, 2.5)): the
figure of the plot method without titles, axes or legend, drawn edge to
edge on the window, with equal scales on both axes.

Checks: the PNG has 1600 x 1600 pixels; write_stl() extrudes the tiles
of the same mosaic, of up to 396 vertices each, into closed prisms whose
enclosed volume equals the sum of height times tile area to a relative
error below 1e-15.

![Animated rhomb tiling of thick blue and thin gold rhombs in which
groups of rhombs flip as the animation
plays](gallery/animate_phason.webp)

#### Phason shift of a pentagrid

7 December 2026

animate_tiling() of multigrid_tiling(5, radius = 4.5, gamma) along the
loop γ(t) = 0.2 + (sin 2πt, −sin 2πt, 0, 0, 0)/2 for 48 values of t in
\[0, 1), at 12 frames per second, in one window shared by all frames.
The sum of the five shifts stays equal to 1, an integer, so every frame
is the dual of a pentagrid with integer sum of the shifts, a Penrose
rhomb tiling; as the shifts move, the tiling changes only by flips of
rhombs.

Checks: the GIF lasts 4.0 s, the duration of 48 frames of 1/12 s. The 48
tilings all differ, but 14 consecutive pairs of rendered frames are
pixel-identical, since between those values of t the rhombs change only
outside the window; gifski merged some of these pairs into longer
frames, which leaves 40 frames in the file.

## 20 Application

![Four screenshots of a dashboard with a dark purple sidebar: a home
page with an eight-pointed star in an octagon and four counters, a
Penrose rhomb tiling, blue and white pajarita tiles, and a hyperbolic
tiling in a disc, each with result and accuracy boxes
below](gallery/app_tabs_home_penrose_nasrid_hyperbolic.webp)

#### shinyAlhamRa(): home, Penrose, Nasrid and hyperbolic tabs

7 December 2026

Headless screenshots of the application at 1500 x 1100 pixels. Each
computational tab has controls, the figure, the result printed by
summary(), an accuracy block, the call that reproduces it and an
explanation.

Checks: the ratio of thick to thin rhombs at six generations is 1.5909,
against φ = 1.6180; the pajarita outlines are detected as p6, as the
type IH90 requires, and the historical colouring as p3, of index 2; the
Gauss-Bonnet area of a tile of {6, 4} is π, and the 487 tiles drawn
cover 0.9899 of the disc. Zero MathJax errors and zero output errors on
every tab.

![Two screenshots of the dashboard: gold eight-pointed interlaced stars
on dark blue with red regions, and Newton basins of z cubed minus one in
gold, blue and green with three white
roots](gallery/app_tabs_stars_newton.webp)

#### shinyAlhamRa(): star patterns and Newton basins

7 December 2026

The star patterns tab draws Hankin's method on any Archimedean tiling as
lines, interlace or filled interlace; the Newton tab colours the basins
of z^(n) − 1 with relaxation η.

Checks: the interlace of the truncated square tiling at 67.5 degrees
alternates; the window \[−2, 2\]² is symmetric about the real axis, and
the basins of the two complex-conjugate roots of z³ − 1 have equal
fractions, 0.3236 each.

![Four screenshots of the dashboard: a two-colour isohedral tiling with
irregular edges, a notation table with constructions, a session script
of R calls, and an about page with references and the hex
logo](gallery/app_tabs_isohedral_theory_record_about.webp)

#### shinyAlhamRa(): isohedral, theory, reproducibility and about tabs

7 December 2026

The isohedral tab draws any of the 81 types with random, wave, zigzag or
straight edges; the theory tab opens with a notation table; the
reproducibility tab collects every call of the session as one script.

Checks: IH1 with random edges is detected as p1, its generic group,
while wave and zigzag edges, which are symmetric shapes, give cm; the
eight references of the about tab were verified against Crossref or by
ISBN.
