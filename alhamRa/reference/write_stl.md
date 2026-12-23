# Write the tiles of a tiling as a solid in STL format

Extrudes every tile of a tiling into a prism and writes the prisms as
one triangulated surface in the STL format of 3D printing, for reliefs,
tiles and moulds.

## Usage

``` r
write_stl(x, file, height = 1, scale = 1, binary = TRUE, name = "alhamRa")
```

## Arguments

- x:

  An object of class `tiling`.

- file:

  Path of the STL file to write.

- height:

  Numeric. Height of the prisms: one value, or one per tile.

- scale:

  Numeric. Factor applied to the coordinates of the tiling before the
  extrusion; `height` is not scaled.

- binary:

  Logical. Whether to write the binary format (smaller) or the ASCII
  format.

- name:

  Character. Name of the solid, written in the header.

## Value

`file`, invisibly, with the attributes `triangles` (the number of
facets) and `volume` (the volume enclosed by the facets, computed from
them by the divergence theorem).

## Details

Each tile \\P\\ with \\n\\ vertices, in counterclockwise order, becomes
the prism \\P \times \[0, h\]\\. Its bottom and top are triangulated by
ear clipping, which applies to every simple polygon, convex or not
(Meisters, 1975): a vertex whose two neighbours make a strictly convex
turn and whose triangle contains no other vertex is cut off, until three
vertices remain, which gives \\n - 2\\ triangles. Vertices on a straight
edge are kept, so the caps and the walls share every edge, and each
prism is a closed surface with \\4n - 4\\ triangles: \\n - 2\\ on each
cap and two on each of the \\n\\ walls. The facets are oriented with the
normal pointing out of the prism by the right-hand rule. The enclosed
volume \$\$V = \frac{1}{6} \sum\_{\triangle} v_1 \cdot (v_2 \times
v_3),\$\$ summed over the facets with vertices \\v_1, v_2, v_3\\, equals
\\\sum_P h_P \\ \mathrm{area}(P)\\ for closed, outward oriented prisms,
and is returned as a check. In the binary format the coordinates are
written as 32-bit floats, so they keep about seven significant digits.
The prisms of neighbouring tiles touch along their walls and are not
merged.

## References

Meisters, G. H. (1975). Polygons have ears. *The American Mathematical
Monthly*, 82(6), 648-651.
[doi:10.1080/00029890.1975.11993898](https://doi.org/10.1080/00029890.1975.11993898)

## See also

[`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md),
[`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md),
[`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md)

## Examples

``` r
t <- archimedean_tiling("4.8.8", window = 2)
f <- tempfile(fileext = ".stl")
s <- write_stl(t, f, height = ifelse(t$tiles$type == "octagon", 0.4, 0.2))
attr(s, "triangles")
#> [1] 284
attr(s, "volume")
#> [1] 16.45097
```
