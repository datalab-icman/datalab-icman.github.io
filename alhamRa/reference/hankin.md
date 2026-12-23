# Islamic star patterns by Hankin's polygons-in-contact method

Grows a star pattern from a tiling: two rays enter every tile from the
midpoint of each edge, at the contact angle with the edge, and the rays
of a tile are paired into paths by the shortest-length rule of Kaplan
(2005). With the tiling removed, the paths form the pattern.

## Usage

``` r
hankin(
  x,
  angle = 60,
  delta = 0,
  pairing = c("shortest", "collinear"),
  inside = TRUE,
  n = 32L
)
```

## Arguments

- x:

  An object of class `tiling` (the substrate, Hankin's network), for
  example from
  [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
  [`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md),
  [`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md)
  or
  [`tiling()`](https://robustecologies.github.io/alhamRa/reference/tiling.md);
  a
  [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)
  with geodesic edges in the Poincaré disk; or a
  [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md).

- angle:

  Contact angle in degrees, strictly between 0 and 90: one number; a
  named numeric vector with one angle per tile type; or a function of
  the coordinates `(x, y)` of the edge midpoints returning angles, which
  varies the pattern across the plane (the Islamic parquet deformations
  of Kaplan, 2005).

- delta:

  Numeric, at least 0 and below the shortest edge: distance between the
  two origins of the rays on each edge. `0` gives the classical pattern,
  in which the rays cross at the midpoint; a positive value gives
  Bonner's two-point patterns.

- pairing:

  Character. `"shortest"` (the default) applies the greedy rule to every
  pair of rays; `"collinear"` first pairs rays that lie on one line and
  point at each other, so that straight lines run across a tile from
  midpoint to midpoint: on a regular \\n\\-gon at the angle \\180j/n\\
  degrees, \\2 \le j \< n/2\\, they are the chords of the star polygon
  \\\\n/j\\\\ through the midpoints, a compound of polygons when \\n\\
  and \\j\\ have a common divisor. The girih decagon of
  [`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
  stops the chords of \\\\10/3\\\\ at their second crossings.

- inside:

  Logical. Whether a pair is accepted only when its meeting point lies
  inside the tile and its paths do not cross the boundary.

- n:

  Integer. Points per segment on a hyperbolic or spherical tiling, whose
  segments are arcs of geodesics; ignored on a Euclidean tiling.

## Value

An object of class `star_pattern`: a list with `segments` (a data frame
with columns `x`, `y`, `xend`, `yend` of every segment, `tile` (the tile
that contains it), `pair` (the path to which it belongs) and `edge` (the
edge of the tile from which its ray starts)), `tiling` (the substrate)
and `meta` (a list with `angle`, `angle_desc` (the contact angle in
degrees, or `"varying"` or `"by tile type"` when `angle` is a function
or a named vector), `delta`, `pairing`, `inside`, `unmatched` (the
number of rays left unpaired), `unmatched_by_tile` (the same for each
tile) and `name`). On a hyperbolic tiling, an object of class
`hyperbolic_star_pattern`: a list with `lines` (columns `g`, `tile`,
`segment`, `x`, `y`: the geodesic segments sampled at `n` points),
`regions` (columns `g`, `tile`, `kind`, `x`, `y`: the star at the centre
of each tile and the `p` kites around its vertices), `tiling` and `meta`
(with `name`, `p`, `q`, `angle`, `contact_length`, `meeting_angle` (the
angle of the star at each meeting point, in degrees), `inradius`,
`centre_distance`, `circumradius`, `n`, `model` and `central` (the edge
midpoints, vertices and meeting points of the central tile)). On a
spherical tiling, an object of class `spherical_star_pattern`: a list
with `lines` (columns `g`, `tile`, `x`, `y`, `z`), `regions` (columns
`id`, `tile`, `kind`, `vertex` (the vertex of a kite), `x`, `y`, `z`),
`meeting` (the meeting point of the two rays at each corner of each
tile, with columns `tile`, `vertex`, `x`, `y`, `z`), `tiling` and
`meta`.

## Details

Let \\e\\ be an edge of a tile, from \\v_0\\ to \\v_1\\, with unit
direction \\u\\ and midpoint \\m\\, and let \\R\_\phi\\ denote the
rotation by \\\phi\\ toward the interior of the tile. The ray leaning
toward \\v_1\\ starts at \\m - (\delta/2) u\\ with direction \\R\_\theta
u\\, and the ray leaning toward \\v_0\\ starts at \\m + (\delta/2) u\\
with direction \\R\_{-\theta}(-u)\\, where \\\theta\\ is the contact
angle; with \\\delta = 0\\ the two rays of the tiles on both sides of an
edge continue each other, so that the pattern crosses every edge in an
X; with \\\delta \> 0\\ the two rays of an edge cross just inside the
tile and run on, so that each of the two contact points of an interior
edge is the corner of a V formed by the rays of the two tiles. For every
pair of rays of a tile that start on different edges and meet, the cost
is the sum of the lengths of both rays to the meeting point (for two
collinear rays that point at each other, the distance between their
origins); the pairs are accepted in increasing order of cost when
neither ray is yet used (Kaplan, 2005, section 3). On a regular
\\n\\-gon of circumradius \\R\\ the rays leaning toward a common vertex
meet on its bisector at distance \$\$\ell(\theta) = \frac{R \sin(\pi/n)
\cos(\pi/n)}{\cos(\theta - \pi/n)}\$\$ from their midpoints, and at
distance \\(1 + \delta/s)\\\ell(\theta)\\ from their origins when
\\\delta \> 0\\, where \\s = 2R\sin(\pi/n)\\ is the edge length. For
\\\theta \> \pi/n\\ the motif is an \\n\\-pointed star with its points,
of angle \\\pi - 2\theta\\, at the edge midpoints and its inner corners
on the bisectors of the vertices, at distance \\\rho = R -
R\sin(\pi/n)\sin\theta / \cos(\theta - \pi/n)\\ from the centre; at
\\\theta = \pi/n\\ the rays of adjacent edges are collinear and the
motif is the polygon of the midpoints, and for \\\theta \< \pi/n\\ it is
a convex \\2n\\-gon. The tests check this length and the area of the
star. The computation of the rays and their pairing runs in C++.

## Hyperbolic tilings

On a regular tiling \\\\p, q\\\\ of the Poincaré disk the rays are
geodesics. In the hyperbolic triangle formed by the centre of a tile, an
edge midpoint and the meeting point of the two rays that lean toward one
vertex, the angles are \\\pi/p\\, \\\pi/2 - \theta\\ and \\\gamma\\,
with \\\cos\gamma = \cos(\pi/q)\cos\theta - \cos(\pi/p)\sin\theta\\, and
the side from the centre to the midpoint is the inradius \\\rho\\,
\\\cosh\rho = \cos(\pi/q)/\sin(\pi/p)\\; the law of sines gives the
length \\\ell\\ of each segment, \\\sinh\ell =
\sin(\pi/p)\sinh\rho/\sin\gamma\\. Since \\\cos\gamma\\ decreases in
\\\theta\\ from \\\cos(\pi/q)\\ at \\\theta = 0\\, the two rays meet for
every contact angle. The motif of the central tile is mapped to the
others by the Möbius maps of the tiling; the half-turn about an edge
midpoint maps each ray to the continuation of the ray of the neighbour,
so the lines run on across the edges. Only the pairing `"shortest"`, a
single angle and `delta = 0` are available.

On a spherical tiling the rays are great circles and the same
construction holds with \\\cos\\ and \\\sin\\ in place of \\\cosh\\ and
\\\sinh\\, and with half the interior angle of the tile in place of
\\\pi/q\\;
[`summary.spherical_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.spherical_star_pattern.md)
checks the closed forms on each size of tile.

## References

Hankin, E. H. (1925). *The Drawing of Geometric Patterns in Saracenic
Art*. Memoirs of the Archaeological Survey of India, 15. Government of
India Central Publication Branch, Calcutta.

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

Bonner, J. (2017). *Islamic Geometric Patterns: Their Historical
Development and Traditional Methods of Construction*. Springer, New
York.
[doi:10.1007/978-1-4419-0217-7](https://doi.org/10.1007/978-1-4419-0217-7)

Kaplan, C. S. and Salesin, D. H. (2004). Islamic star patterns in
absolute geometry. *ACM Transactions on Graphics*, 23(2), 97-119.
[doi:10.1145/990002.990003](https://doi.org/10.1145/990002.990003)

## See also

[`print.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.star_pattern.md),
[`summary.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.star_pattern.md),
[`plot.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.star_pattern.md),
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md),
[`summary.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.hyperbolic_star_pattern.md)

## Examples

``` r
t <- archimedean_tiling("4.8.8", window = 4)
p <- hankin(t, angle = 67.5)
p
#> ℹ Star pattern: Star pattern on the Truncated square tiling 4.8^2
#>   Contact angle: 67.5 degrees; delta 0; pairing shortest
#>   Tiles: 31; segments 392; total length 227.944
#>   ✔ Every ray is paired
summary(p)
#> ℹ Summary of star pattern: Star pattern on the Truncated square tiling 4.8^2
#>   Octagon        tiles 18, segments 288, motif length 10.452504
#>   Square         tiles 13, segments 104, motif length 3.061467
#>   Total length 227.94414; crossings inside tiles 0
plot(p)

# A two-point pattern and a parquet deformation
plot(hankin(t, angle = 45, delta = 0.3))

plot(hankin(archimedean_tiling("6.6.6", window = 6),
            angle = function(x, y) 30 + 4 * (x + 6)), show_tiling = FALSE)

# A star pattern in the hyperbolic plane
plot(hankin(hyperbolic_tiling(8, 3, colours = 3, min_size = 0.02), angle = 67.5))

```
