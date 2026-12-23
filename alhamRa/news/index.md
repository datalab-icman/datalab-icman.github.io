# Changelog

## alhamRa 0.1.0

First release. The package is rewritten from scratch; no code of the
unreleased drafts of January 2026 is kept. Every class of object that
the package defines has [`print()`](https://rdrr.io/r/base/print.html),
[`summary()`](https://rdrr.io/r/base/summary.html) and
[`plot()`](https://rdrr.io/r/graphics/plot.default.html) methods, with
three exceptions: `escher_motif` and `droste_image` have no
[`summary()`](https://rdrr.io/r/base/summary.html), and
`tiling_topology` has only
[`print()`](https://rdrr.io/r/base/print.html). Every
[`plot()`](https://rdrr.io/r/graphics/plot.default.html) method returns
a ggplot2 object, except the one for `droste_image`, which draws the
raster and returns its grid grob; all 37 methods draw the figure and
return it invisibly, and with `options(alhamRa.draw = FALSE)` they build
it without drawing, for composites. The orbifold symbols of the frieze
groups contain the infinity sign, which titles and captions draw as the
plotmath symbol `infinity`, so that every graphics device,
[`pdf()`](https://rdrr.io/r/grDevices/pdf.html) included, can draw them.

  

### Aperiodic order

- [`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
  builds the Penrose tilings P2 and P3 by substitution of Robinson
  half-tiles, from a named seed or from any vertex star of
  [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md);
  [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md)
  names the seven vertex stars of the kite and dart tiling with Conway’s
  names sun, star, ace, deuce, jack, queen and king, which also serve as
  seeds.
- [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md)
  iterates any rule of
  [`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md)
  (Penrose P3 and P2, Ammann-Beenker, chair, sphinx, half-hex, pinwheel,
  domino, Danzer’s sevenfold triangles, the Tübingen triangles and
  Socolar’s dodecagonal hexagon, square and 30-degree rhombus) or a rule
  written with
  [`substitution_rule()`](https://robustecologies.github.io/alhamRa/reference/substitution_rule.md);
  [`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md)
  is a shortcut. The pinwheel rule follows Conway’s decomposition, so
  the number of tile orientations grows without bound. Socolar’s rule is
  read from Fig. 1(c) of his 1989 paper; its children cross the boundary
  of their parent, each is assigned to the parent that contains its
  centroid, and `substitution_rule(dissection = FALSE)` marks such a
  rule, for which [`summary()`](https://rdrr.io/r/base/summary.html)
  reports the area differences of the children without flagging them.
- [`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md)
  and
  [`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md)
  build the aperiodic monotiles from the metatile substitutions of
  Kaplan’s hatviz and spectreviz, ported under the BSD 3-Clause License
  (see `inst/COPYRIGHTS`).
- [`multigrid_lines()`](https://robustecologies.github.io/alhamRa/reference/multigrid_lines.md)
  and
  [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md)
  implement de Bruijn’s multigrid duality for any number of directions
  and any shifts of the grids.
- [`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
  [`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
  [`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md)
  and
  [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
  build model sets from their windows and compute their diffraction. The
  structure factor runs in C++ with OpenMP; the option `alhamRa.threads`
  sets the number of threads.

  

### Plane symmetry

- [`rotation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`translation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`glide_reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`identity_isometry()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`apply_isometry()`](https://robustecologies.github.io/alhamRa/reference/apply_isometry.md),
  [`isometries_equal()`](https://robustecologies.github.io/alhamRa/reference/isometries_equal.md)
  and
  [`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)
  work with plane isometries, stored as complex maps that send z to az +
  b (direct isometries) or to a times the conjugate of z plus b
  (opposite isometries), with \|a\| = 1; `*` composes them,
  [`solve()`](https://rdrr.io/r/base/solve.html) inverts them and
  [`as.matrix()`](https://rdrr.io/r/base/matrix.html) returns the
  homogeneous matrix.
- [`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md),
  [`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md),
  [`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md)
  and
  [`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md)
  construct the rosette, frieze and wallpaper groups with their
  lattices, point groups, orbifold symbols and fundamental domains;
  [`orbifold_cost()`](https://robustecologies.github.io/alhamRa/reference/orbifold_cost.md)
  evaluates Conway’s cost of an orbifold symbol, and
  [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
  repeats a motif under a group.
- [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
  finds the group of a tiling, a set of polygons or a set of points, by
  the isohedral route for isohedral tilings and by a generic route in
  C++ for any other pattern; with `colour = TRUE` it finds the group of
  a coloured tiling. The threshold below which
  [`summary()`](https://rdrr.io/r/base/summary.html) counts a glide as a
  reflection follows the tolerance `tol` of the call.

  

### Islamic ornament

- [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
  draws star patterns on any polygon tiling by Hankin’s method of
  polygons in contact, with the pairing rules `"shortest"` and
  `"collinear"`, and two-point patterns through `delta`;
  [`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)
  returns the regions between the lines.
- [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
  turns a star pattern into strapwork with alternating crossings, bands
  and gaps.
- [`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md),
  [`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
  and
  [`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md)
  give the five girih tiles with their strap lines and the subdivision
  rules of Lu and Steinhardt.
- [`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md),
  [`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md)
  and
  [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
  enumerate the 56 isohedral types whose tile can be a regular triangle,
  square or hexagon, 53 of which admit deformed edges, and build the
  named tiles of the Alhambra (hueso, avión, pajarita and pétalo) with
  their historical colourings.

  

### Tilings and colourings

- [`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md),
  [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
  [`archimedean_tilings()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tilings.md),
  [`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md),
  [`vertex_atlas()`](https://robustecologies.github.io/alhamRa/reference/vertex_atlas.md),
  [`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)
  and
  [`tiling_topology()`](https://robustecologies.github.io/alhamRa/reference/tiling_topology.md)
  build and describe periodic tilings.
- [`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md),
  [`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
  [`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md)
  and
  [`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)
  cover the 81 isohedral tiling types, after Kaplan’s Tactile (BSD
  3-Clause).
- [`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md),
  [`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md),
  [`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)
  and
  [`combine_tilings()`](https://robustecologies.github.io/alhamRa/reference/combine_tilings.md)
  edit tilings; negative indices in
  [`subset_tiling()`](https://robustecologies.github.io/alhamRa/reference/subset_tiling.md)
  drop tiles.
- [`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
  tests whether a colouring is perfect and returns the permutations of
  the colours, and
  [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md)
  enumerates the two-colourings of the rosette, frieze and wallpaper
  groups.

  

### Escher’s mathematics

- [`escher_motif()`](https://robustecologies.github.io/alhamRa/reference/escher_motif.md),
  [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)
  and
  [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)
  fit an isohedral tile to a motif and tile the plane with it;
  [`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md)
  lays a tiling along a strip in which the tile changes from the plain
  polygon of its isohedral type into the full motif.
- [`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md)
  draws conformal spirals of a tiling, and
  [`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)
  applies the Droste map to an image, read in image coordinates, with a
  counterclockwise or clockwise twist (`sense`).
- [`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)
  and
  [`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md)
  give lozenge tilings of hexagons seen as stacked cubes, with
  MacMahon’s count.
- [`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)
  and
  [`escher_palettes()`](https://robustecologies.github.io/alhamRa/reference/escher_palettes.md)
  return palettes chosen for the drawings, with the columns `hues` and
  `source`.

  

### Non-Euclidean ornament

- [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
  builds the tilings `{p, q}` from the triangle reflection group in the
  Poincaré disc, with perfect colourings;
  [`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md)
  maps them to the Klein disc, the upper half-plane and the band model,
  and
  [`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md)
  draws tilings in the manner of Escher’s Circle Limit prints.
- [`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md)
  and
  [`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md)
  give the 5 Platonic and 13 Archimedean solids, and
  [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md)
  projects their faces onto the circumscribed sphere.
- [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
  also draws star patterns on hyperbolic and spherical tilings.

  

### Dynamics and inversion

- [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md)
  and
  [`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md)
  iterate the equivariant maps of Field and Golubitsky, and
  [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md)
  colours the basins of Newton’s method.
- [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md),
  [`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md)
  and
  [`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)
  build circle packings and the limit sets of groups of Möbius maps.

  

### Tiles, knots and curves

- [`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md)
  (Smith and triangle styles),
  [`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md),
  [`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md),
  [`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md)
  and
  [`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md),
  each with its invariants in closed form in
  [`summary()`](https://rdrr.io/r/base/summary.html).

  

### Rendering and export

- [`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)
  draws any object of the package without titles, axes or legend, edge
  to edge, and writes it to a PNG, JPEG, TIFF, PDF or SVG file of a
  given size;
  [`animate_tiling()`](https://robustecologies.github.io/alhamRa/reference/animate_tiling.md)
  renders a list of objects, or a function of a parameter, as an
  animated GIF or a video on one shared window.
- [`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md)
  writes the tiles of a tiling as SVG paths with exact coordinates,
  [`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md)
  extrudes them into closed prisms in the STL format of 3D printing,
  triangulated by ear clipping, and
  [`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md)
  converts them to an `sf` data frame of polygons. The packages gifski,
  av, svglite and sf are suggested and not imported.

  

### Palettes and application

- [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md),
  [`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md),
  [`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md),
  [`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)
  and
  [`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)
  (alias
  [`scale_color_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md))
  give thirty palettes inspired by the monument, with values shared with
  the koloRo package; they are not measurements of its pigments.
- [`shinyAlhamRa()`](https://robustecologies.github.io/alhamRa/reference/shinyAlhamRa.md)
  opens an interactive application over the main constructors.
- The hex logo is a honeycomb of 37 small hex logos, each drawn from a
  figure of the package (star patterns, Nasrid tiles, aperiodic,
  hyperbolic and spherical tilings, symmetric chaos, Truchet tiles, a
  Celtic knot and phyllotaxis), cut by the hexagonal frame, in the
  embajadores palette.

  

### Documentation

- The vignette “Get started with alhamRa” and 19 articles on the
  website: one per family, each with its validations and verified
  references, one on the history and architecture of the Alhambra and
  the Nasrids, and one on the architecture and API contracts of the
  package.
