# Girih subdivision of Lu and Steinhardt

Subdivides every large decagon, hexagon and bowtie of a girih tiling
into small ones by the rules of the Darb-i Imam pattern described by Lu
and Steinhardt (2007), with inflation factor \\4 + 2\sqrt{5}\\.

## Usage

``` r
girih_subdivide(x, levels = 1L, boundary = c("clip", "whole", "inside"))
```

## Arguments

- x:

  A girih tiling made of decagons, hexagons and bowties, from
  [`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md)
  or from an earlier call.

- levels:

  Positive integer, the number of subdivision steps, at most 3.

- boundary:

  Character. `"clip"` (the default) cuts the small tiles that cross the
  boundary of the region covered by `x` and keeps the pieces inside,
  marked `part = "partial"`; `"whole"` keeps them whole, so that the
  result is an edge-to-edge tiling that overhangs the region; `"inside"`
  keeps only the tiles that lie inside the region.

## Value

A girih tiling of decagons, hexagons and bowties with edge
`edge / (4 + 2 * sqrt(5))^levels` and the tile columns of
[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md);
`meta$inflation` holds the factor \\(4 + 2\sqrt{5})^{levels}\\ and
`meta$matrix` the substitution matrix.

## Details

Write \\\lambda = 4 + 2\sqrt{5} = 2\tau^3\\. A large tile of edge
\\\lambda\\ is covered by small tiles of edge 1 placed so that every
large edge is cut, in the same way for every tile, into a half hexagon
split along its long axis (length \\\tau^2\\), a half decagon split
through two opposite corners (length \\2\tau\\) and a second half
hexagon; the halves cut from two neighbouring large tiles form whole
small tiles, so the subdivision of an edge-to-edge tiling is again
edge-to-edge. Counting a half as one half, the substitution matrix,
whose entry \\(i, j)\\ is the number of small tiles of type \\i\\ in a
large tile of type \\j\\ (decagon, hexagon, bowtie), is \$\$M =
\begin{pmatrix} 36 & 10 & 6 \\ 80 & 22 & 14 \\ 80 & 22 & 14
\end{pmatrix},\$\$ with eigenvalues \\36 \pm 16\sqrt{5}\\ and 0; the
Perron-Frobenius eigenvalue is \\\lambda^2\\, the left eigenvector is
the vector of the tile areas and the right eigenvector \\(1, \sqrt{5},
\sqrt{5})\\ gives the limiting frequencies. The bowtie and decagon rules
are those of Lu and Steinhardt (2007, Fig. 3D-E); the hexagon rule,
absent from that paper, follows P. J. Lu's drawing reproduced by Tennant
(2008, Fig. 25). Pentagons and rhombi have no rule. Each step multiplies
the number of tiles by about \\\lambda^2 \approx 71.8\\, so `levels` is
capped at 3.

## References

Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and quasi-crystalline
tilings in medieval Islamic architecture. *Science*, 315(5815),
1106-1110.
[doi:10.1126/science.1135491](https://doi.org/10.1126/science.1135491)

Tennant, R. (2008). Medieval Islamic architecture, quasicrystals, and
Penrose and girih tiles: questions from the classroom. *Bridges
Leeuwarden: Mathematics, Music, Art, Architecture, Culture*, 297-304.

Cromwell, P. R. (2016). Modularity and hierarchy in Persian geometric
ornament. *Nexus Network Journal*, 18(1), 7-54.
[doi:10.1007/s00004-015-0280-6](https://doi.org/10.1007/s00004-015-0280-6)

## See also

[`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md),
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md),
[`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
d <- girih_subdivide(girih_tiles("decagon"))
d
#> ℹ Tiling: girih tiling, Lu-Steinhardt subdivision of level 1
#>   Construction: subdivision of the Darb-i Imam pattern with inflation 4 + 2 sqrt(5)
#>   Tiles: 211 (bowtie 80, decagon 41, hexagon 90)
#>   Generations: 1
#>   Bounding box: x [-1.618, 1.618], y [-1.539, 1.539]
plot(d, fill = "type")

plot(girih_pattern(d))

```
