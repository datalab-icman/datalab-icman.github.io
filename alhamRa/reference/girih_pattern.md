# Girih strap lines

Draws the strap lines (girih) of a tiling by girih tiles: two lines
cross every edge at its midpoint, at 54 and 126 degrees to the edge, and
run through the tile as the decorations of Lu and Steinhardt (2007, Fig.
1).

## Usage

``` r
girih_pattern(x)
```

## Arguments

- x:

  A girih tiling, from
  [`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
  or
  [`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md).

## Value

An object of class `star_pattern` (see
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md))
whose segments have the columns `x`, `y`, `xend`, `yend`, `tile`, `pair`
and `edge`; `meta$pairing` is `"girih"`. A tile cut by the boundary of a
patch (`part = "partial"`) receives the strap lines of the whole tile
clipped to the piece.

## Details

Write \\M\\ for the midpoint of an edge and \\\theta = 54^\circ\\. In
the pentagon, the hexagon, the bowtie and the rhombus the lines are
those of Hankin's method with contact angle \\\theta\\: at a
\\72^\circ\\ corner the two lines from the adjacent midpoints are
collinear and form one segment of length \\\sin 36^\circ\\; at a
\\108^\circ\\ corner they meet on its bisector after \\\sqrt{(5 +
\sqrt{5}) / 40}\\ each; at a \\144^\circ\\ corner of the hexagon after
\\\sin 36^\circ\\ each; and at the \\216^\circ\\ corners of the bowtie
they do not meet, so that in each wing the lines from the two edges at
the waist meet on the long axis after \\\sin 36^\circ / \tau\\ each. In
the decagon the line from \\M_k\\ toward the corner it shares with the
edge of \\M\_{k+1}\\ crosses the line from \\M\_{k+1}\\ on the bisector
of that corner, at distance \\\sqrt{5}/2\\ from the centre, and stops at
the point \\M\_{k+1} / \tau\\ (centre at the origin), after \\\sin
72^\circ\\. The twenty segments draw a ten-pointed star with its points
at the edge midpoints and point angle \\72^\circ\\, the star
\\\\10/3\\\\, divided into ten kites with angles \\72^\circ, 72^\circ,
144^\circ, 72^\circ\\ around a central ten-pointed star with point angle
\\108^\circ\\. These lengths, for unit edges, follow from the corner
angles and agree with the decorated tiles of Lu and Steinhardt (2007)
and Cromwell (2016). Since every line meets the edge at the same angle
and at its midpoint, the lines of adjacent tiles continue straight
across their common edge.

## References

Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and quasi-crystalline
tilings in medieval Islamic architecture. *Science*, 315(5815),
1106-1110.
[doi:10.1126/science.1135491](https://doi.org/10.1126/science.1135491)

Cromwell, P. R. (2016). Modularity and hierarchy in Persian geometric
ornament. *Nexus Network Journal*, 18(1), 7-54.
[doi:10.1007/s00004-015-0280-6](https://doi.org/10.1007/s00004-015-0280-6)

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

## See also

[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md),
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`print.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/print.star_pattern.md),
[`summary.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/summary.star_pattern.md),
[`plot.star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.star_pattern.md)

## Examples

``` r
p <- girih_pattern(girih_tiles())
p
#> ℹ Star pattern: Strap lines on the girih tiles
#>   Contact angle: 54 degrees, girih strap lines; delta 0; pairing girih
#>   Tiles: 5; segments 54; total length 35.8333
#>   ✔ Every ray is paired
plot(p)

plot(interlace(p))

```
