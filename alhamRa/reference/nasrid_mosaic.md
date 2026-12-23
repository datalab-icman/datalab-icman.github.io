# Nasrid mosaics

Builds the single-tile mosaic of an isohedral type on a regular
triangle, square or hexagon, with edges cut by straight segments in the
manner of the Nasrid tilework.

## Usage

``` r
nasrid_mosaic(
  type,
  cut = c("notch", "zigzag", "step", "arc"),
  depth = NULL,
  window = 3,
  colouring = c("perfect", "historical")
)
```

## Arguments

- type:

  Integer or string such as `"IH73"`: a type listed by
  [`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md);
  or the name of a historical tile with exact edges: `"hueso"`,
  `"avion"`, `"pajarita"` or `"petalo"`.

- cut:

  Character: the shape of the cuts, `"notch"` (trapezoids and broken
  lines), `"zigzag"`, `"step"` (right-angled steps) or `"arc"` (smooth
  arcs).

- depth:

  Numeric or `NULL`. Scale of the cuts as a fraction of the side: the
  edge classes of a type receive 1, 0.78 and 1.18 times it, and arcs
  reach up to about 2.5 times it. `NULL` uses 0.14 on the triangle, 0.25
  on the square and 0.22 on the hexagon.

- window:

  Numeric: half-width of the square window, in units of the square root
  of the tile area.

- colouring:

  Character: `"perfect"` for Tactile's perfect colouring of the type, or
  `"historical"` (named tiles only) for the colours reported for the
  panels.

## Value

An object of class `c("nasrid_mosaic", "tiling")` whose tiles have the
columns `aspect`, `i`, `j` and `colour` (the colour class); the metadata
holds the prototile, the polygon, the wallpaper group, the cut and its
depth (reduced when the outline would cross itself or would have a
corner or a gap that is too narrow), and, for the historical colouring,
`palette` and `colour_names`.

## Details

The tile is the regular polygon of
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md)
for the type, and every class of edges receives its own cut, so that the
mosaic keeps the symmetry group of the type: the cuts of distinct
classes differ in position and depth, and each cut has the symmetry that
its class requires (none, a mirror in the perpendicular bisector, or a
half-turn about the midpoint). The named tiles have their exact edges,
in the frame of a side from 0 to 1. The hueso of the Salón de Comares is
IH73 on the square, each side cut by the trapezoid through \\1/4 + i/4\\
and \\3/4 + i/4\\ (depth a quarter of the side, legs at 45 degrees). The
avión of the tacas of the Salón de Comares is IH71 on the square, each
side cut by the right triangle with hypotenuse the side and right angle
at \\1 - \cos(3\pi/8) e^{3\pi i/8}\\, so that its angles are 22.5 and
67.5 degrees, the octagon construction of the tile. The pajarita is IH90
on the equilateral triangle whose half sides are arcs of radius
\\1/(2\sqrt 3)\\ and central angle 120 degrees, each half the point
reflection of the other through the midpoint of the side. The pétalo of
the teaching tradition, whose location in the Alhambra is not
documented, is IH68 on the rhombus of two equilateral triangles, two
sides bulging outwards in arcs of radius equal to the side and the other
two inwards.

The historical colourings follow the reports on the panels. The hueso of
the Salón de Comares is white, black, green and honey in the proportions
4:2:1:1 with coloured group \\pmm\\: one orientation of the bone is
white, and the placement of black, green and honey on the other
orientation is a reconstruction with those proportions and that group.
The avión (the panel called Día y noche) is black and white, the
four-fold rotations exchanging the colours and the mirrors keeping them,
coloured group \\cmm\\. The pajarita is white and blue with coloured
group \\p3\\, as on the hexagonal tile MA 1295 of the Museo de la
Alhambra. The pétalo, whose panel is not documented, takes the perfect
colouring. The colour values are interpretive.

The cuts of the edge classes of a type have depths of 1, 0.78 and 1.18
times `depth` times the side, and arcs reach up to about 2.5 times
`depth`. The cuts are made shallower, by the factor that removes a
crossing of the outline when there is one and by 0.85 otherwise, until
the outline crosses nowhere, no corner of the tile or of the gap between
tiles is sharper than 15 degrees, and no two parts of the outline come
closer than 4 percent of the side, with at most 20 reductions; the depth
used is stored in the metadata.

## References

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`plot.nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/plot.nasrid_mosaic.md),
[`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md),
[`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)

## Examples

``` r
m <- nasrid_mosaic("IH73")
m
#> ℹ Tiling: Nasrid mosaic IH73
#>   Construction: regular square with notch cuts, wallpaper group p4g
#>   Tiles: 49
#>   Bounding box: x [-3.25, 4.25], y [-3.25, 4.25]
plot(m)

plot(nasrid_mosaic("IH90", cut = "arc"), palette = "alhambra_blues")

# The avion of the Dia y noche panel in its two colours.
plot(nasrid_mosaic("avion", colouring = "historical"), labels = TRUE)

```
