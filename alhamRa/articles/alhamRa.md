# Get started with alhamRa

![The Alhambra from the north, with the Generalife at the left, the
Nasrid palaces before the Palace of Charles V at the centre, the
Alcazaba at the right and Sierra Nevada behind; photograph by Pablo
Almaraz, 31 December 2025.](figures/alhambra_panorama.jpg)

The Alhambra from the north, with the Generalife at the left, the Nasrid
palaces before the Palace of Charles V at the centre, the Alcazaba at
the right and Sierra Nevada behind; photograph by Pablo Almaraz, 31
December 2025.

alhamRa constructs the geometric objects behind mathematical ornament,
as a homage to the Nasrid palaces of the Alhambra in Granada: aperiodic
tilings by substitution, by de Bruijn’s multigrid duality and by
cut-and-project sets; the rosette, frieze and wallpaper groups, with the
detection of the group of a pattern; Islamic star patterns, girih tiles
and interlaced strapwork; the single-tile mosaics of the Nasrid palaces;
the 81 isohedral tiling types and the mathematics of Escher’s art; and
hyperbolic, spherical and chaotic ornament. This vignette runs one
constructor of each family and shows the methods that every object of
the package shares. The mathematics of each family, its validation
against closed forms and published values, and its references are given
in the articles of the package website, listed in the last section.

  

## 1 Objects and methods

The constructors return objects of S3 classes with three methods:
[`print()`](https://rdrr.io/r/base/print.html) writes a short
description, [`summary()`](https://rdrr.io/r/base/summary.html) computes
the invariants of the object (counts, frequencies, areas, groups) and
[`plot()`](https://rdrr.io/r/graphics/plot.default.html) draws it and
returns a ggplot2 object, which can be modified with the layers, scales
and themes of ggplot2 and combined with patchwork. The exceptions, three
classes without a [`summary()`](https://rdrr.io/r/base/summary.html)
method and the raster drawn for a Droste image, are listed in the
article on the architecture of the package. Every constructor of a plane
tiling returns an object of class `tiling`, a set of polygons with the
attributes of their construction, and the functions that act on tilings
(symmetry detection, star patterns, colourings, clipping and
transformation) accept any of them.

  

## 2 A Penrose tiling

The rhomb tiling P3 of Penrose is built by repeated substitution of
Robinson triangles, each generation multiplying the number of tiles by
about \\\varphi^2\\, where \\\varphi = (1 + \sqrt{5})/2\\ is the golden
ratio.

``` r
p3 <- penrose_tiling("P3", generations = 6)
p3
#> ℹ Tiling: Penrose rhomb tiling (P3)
#>   Construction: substitution rule 'Penrose P3', inflation 1.618034
#>   Tiles: 1,140 (thick 700, thin 440)
#>   Generations: 6
#>   Bounding box: x [-0.9511, 0.9511], y [-1, 1]
summary(p3)
#> ℹ Summary of tiling: Penrose rhomb tiling (P3)
#>   Tiles: 1,140; total area 2.8707267
#>   thick          count 700, frequency 0.614035, area fraction 0.720213
#>   thin           count 440, frequency 0.385965, area fraction 0.279787
#>   Count ratio thick / thin: 1.590909
#>   Edge multiplicities: 1 x 140, 2 x 2,210
#>   Interior vertex degrees: 3:575, 4:100, 5:301, 6:35, 7:60
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
```

In the infinite tiling the ratio of thick to thin rhombs equals
\\\varphi \approx 1.6180\\. A finite patch only approaches it, because
the half-rhombs left unpaired on its boundary are dropped and the
boundary weighs less as the patch grows; the ratio is computed below for
four to nine generations, together with its distance from \\\varphi\\.

``` r
phi <- (1 + sqrt(5)) / 2
ratio <- sapply(4:9, function(g) {
  type <- penrose_tiling("P3", generations = g)$tiles$type
  sum(type == "thick") / sum(type == "thin")
})
data.frame(generations = 4:9, thick_to_thin = round(ratio, 4), distance_to_phi = signif(abs(ratio - phi), 2))
#>   generations thick_to_thin distance_to_phi
#> 1           4        1.6667          0.0490
#> 2           5        1.6061          0.0120
#> 3           6        1.5909          0.0270
#> 4           7        1.6061          0.0120
#> 5           8        1.6139          0.0042
#> 6           9        1.6147          0.0033
```

The distance falls from 0.049 to 0.0033 over these generations, although
not monotonically, since each substitution changes the shape of the
boundary. The last line of the summary checks that every edge lies in at
most two tiles.

``` r
plot(p3)
```

![](figure/alhamRa/penrose-plot-1.png)

  

## 3 Symmetry groups of a pattern

The seventeen wallpaper groups are constructed by
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
with their lattice, point group, orbifold symbol of Conway and
fundamental domain, and the group of a given pattern is found by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md).
The truncated square tiling \\4.8^2\\, with a square and two octagons at
each vertex, has the group \\p4m\\, of orbifold symbol \\\*442\\.

``` r
wallpaper_group("p4g")
#> ℹ Wallpaper group p4g (p4gm)
#>   Orbifold symbol: 4*2, cost 2
#>   Lattice: square
#>   Point group: D4 of order 8
#>   Coset representatives: 8
#>   Area of the fundamental domain: 0.125
t488 <- archimedean_tiling("4.8.8", window = 8)
identify_symmetry(t488)
#> ℹ Wallpaper group p4m (orbifold *442)
#>   Route: generic
#>   Maximal rotation order: 4
#>   Point group order: 8 (with reflections)
#>   Lattice basis: -1.707-1.707i,  1.707-1.707i
```

  

## 4 Star patterns and interlace

Hankin’s method of polygons in contact draws, from the midpoint of every
edge of a tiling, two rays into each adjacent tile at a fixed contact
angle with the edge, and stops each ray where it meets a ray from
another edge of the same tile;
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md)
implements it on any tiling and
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md)
turns the resulting lines into strapwork that passes alternately over
and under at its crossings. On the truncated square tiling with a
contact angle of 67.5 degrees the method draws an eight-pointed star in
every octagon, shown at the left over the tiling and at the right as
strapwork with its regions filled from the palette `embajadores`.

``` r
stars <- hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)
stars
#> ℹ Star pattern: Star pattern on the Truncated square tiling 4.8^2
#>   Contact angle: 67.5 degrees; delta 0; pairing shortest
#>   Tiles: 31; segments 392; total length 227.944
#>   ✔ Every ray is paired
if (has_patchwork) {
  patchwork::wrap_plots(plot(stars), plot(interlace(stars), regions = TRUE, palette = "embajadores"), ncol = 2)
} else {
  plot(interlace(stars), regions = TRUE, palette = "embajadores")
}
```

![](figure/alhamRa/star-1.png)

  

## 5 Nasrid mosaics

The single-tile mosaics of the Alhambra are deformations of the regular
triangle, square and hexagon by the isohedral tiling types of Grünbaum
and Shephard;
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
lists the 56 types that the package enumerates and
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)
builds the named tiles of the monument, the hueso, the avión, the
pajarita and the pétalo, with their historical colourings. The pajarita
has the outlines of the group \\p6\\, and its colouring in white and
blue, that of a tile of the Museo de la Alhambra, lowers the group to
\\p3\\, as
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
finds when the colours are taken into account.

``` r
pajarita <- nasrid_mosaic("pajarita", window = 3, colouring = "historical")
identify_symmetry(nasrid_mosaic("pajarita", window = 9, colouring = "historical"), colour = TRUE)
#> ℹ Wallpaper group p3 (orbifold 333) of the 2-coloured tiling (outlines p6, index 2)
#>   Route: isohedral
#>   Maximal rotation order: 3
#>   Point group order: 3 (rotations only)
#>   Lattice basis:  0.0+1.732i, -1.5-0.866i
plot(pajarita)
```

![](figure/alhamRa/pajarita-1.png)

  

## 6 Hyperbolic ornament

A regular tiling \\\\p, q\\\\ by \\p\\-gons with \\q\\ at each vertex is
hyperbolic when \\(p - 2)(q - 2) \> 4\\;
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
draws it in the Poincaré disc with a colouring of the rotation group,
here the tiling \\\\6, 4\\\\ in two colours.

``` r
plot(hyperbolic_tiling(6, 4))
```

![](figure/alhamRa/hyperbolic-1.png)

  

## 7 Palettes

The thirty palettes listed by
[`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md)
are inspired by the monument and are shared with the koloRo package;
they are a choice of colours for drawing and not measurements of the
pigments of the Alhambra.
[`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md)
draws them, and
[`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)
and
[`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)
bring them to any ggplot2 figure.

``` r
alhambra_palette("nazari")
#> [1] "#1E4D8C" "#C9A227" "#F5F0E6" "#2D5A3D" "#8B3A3A"
show_alhambra_palettes()
```

![](figure/alhamRa/palettes-1.png)

  

## 8 Articles of the website

The articles of the package website
(<https://robustecologies.github.io/alhamRa>) develop each family with
its mathematics, validations and references.

| Article                                          | Functions                                                                       |
|:-------------------------------------------------|:--------------------------------------------------------------------------------|
| The Alhambra and the Nasrids                     | nasrid_mosaic(), identify_symmetry()                                            |
| Single-tile Nasrid mosaics                       | nasrid_types(), nasrid_atlas(), nasrid_mosaic()                                 |
| Islamic star patterns by Hankin’s method         | hankin(), star_regions(), archimedean_tiling(), laves_tiling()                  |
| Girih tiles and the Darb-i Imam                  | girih_tiles(), girih_pattern(), girih_subdivide()                               |
| Interlaced strapwork                             | interlace()                                                                     |
| Colour symmetry                                  | two_colourings(), colour_permutations()                                         |
| Mathematics in the manner of Escher              | isohedral_tiling(), escherize(), conformal_tiling(), droste(), lozenge_tiling() |
| Hyperbolic ornament                              | hyperbolic_tiling(), hyperbolic_model(), circle_limit_tiling()                  |
| Spherical ornament and polyhedra                 | polyhedron(), polyhedra(), spherical_tiling()                                   |
| Plane symmetry groups                            | wallpaper_group(), frieze_group(), rosette_group(), plane_groups()              |
| Symmetry detection                               | identify_symmetry(), classify_isometry()                                        |
| Penrose tilings                                  | penrose_tiling(), substitution_tiling()                                         |
| De Bruijn multigrids                             | multigrid_tiling(), multigrid_lines()                                           |
| Substitution tilings and the aperiodic monotiles | substitution_rules(), hat_tiling(), spectre_tiling()                            |
| Cut-and-project sets and their diffraction       | cut_project(), bragg_peaks(), diffraction()                                     |
| Symmetry in chaos and Newton basins              | symmetric_icon(), symmetric_quilt(), newton_basins()                            |
| Circles, inversion and Kleinian groups           | apollonian_gasket(), schottky_group(), kleinian_group()                         |
| Truchet tiles, knots, phyllotaxis and roulettes  | truchet_tiling(), celtic_knot(), phyllotaxis(), rose_curve(), trochoid()        |
| Architecture and API contracts of alhamRa        | tiling(), clip_tiling(), transform_tiling(), shinyAlhamRa()                     |
