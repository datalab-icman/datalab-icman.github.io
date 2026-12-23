# Girih tiles

Builds the five girih tiles of Lu and Steinhardt (2007): the regular
decagon, the regular pentagon, the elongated hexagon, the bowtie and the
rhombus, all with one edge length and with every corner angle a multiple
of 36 degrees.

## Usage

``` r
girih_tiles(
  type = c("decagon", "pentagon", "hexagon", "bowtie", "rhombus"),
  edge = 1,
  gap = 0.4,
  centre = NULL,
  angle = 0
)
```

## Arguments

- type:

  Character vector, a subset of `"decagon"`, `"pentagon"`, `"hexagon"`,
  `"bowtie"` and `"rhombus"`.

- edge:

  Positive number, the common edge length.

- gap:

  Non-negative number, the space left between consecutive tiles when
  several are requested and `centre` is `NULL`, in units of `edge`.

- centre:

  `NULL`, or the centres of the tiles as a complex vector or a
  two-column matrix, one per tile; `type` and `angle` are recycled to
  its length.

- angle:

  Numeric vector, the rotation of each tile from its reference position
  in degrees, counterclockwise.

## Value

An object of class `tiling` whose tiles have the columns `id`, `type`,
`cx`, `cy` (the centre), `angle` (the rotation from the reference
position, in degrees), `edge` and `part` (`"whole"`). With
`centre = NULL` a single tile is centred at the origin and several tiles
are laid in a row along the real axis, in the order given; otherwise the
tiles are placed at `centre`, and they should not overlap if the result
is to be subdivided.

## Details

With unit edges the corner angles are \\144^\circ\\ for the decagon,
\\108^\circ\\ for the pentagon, \\72^\circ, 144^\circ, 144^\circ\\
(twice) for the hexagon, \\72^\circ, 72^\circ, 216^\circ\\ (twice) for
the bowtie and \\72^\circ, 108^\circ\\ (twice) for the rhombus. In the
reference position every edge is parallel to \\e^{i k \pi / 5}\\ for an
integer \\k\\: the decagon has its vertices at \\\tau e^{i k \pi / 5}\\,
with \\\tau = (1 + \sqrt{5}) / 2\\, the hexagon its two \\72^\circ\\
corners at \\\pm \tau^2 / 2\\, the bowtie its two \\216^\circ\\ corners
at \\\pm (1/2 - \cos 72^\circ)\\ and the rhombus its two \\72^\circ\\
corners at \\\pm \cos 36^\circ\\. The areas are \\\frac{5}{2} \cot
18^\circ\\ for the decagon, \\\frac{5}{4} \cot 36^\circ\\ for the
pentagon, \\2 \sin 36^\circ (1 + \cos 36^\circ)\\ for the hexagon, \\2
\sin 72^\circ (1 - \cos 72^\circ)\\ for the bowtie and \\\sin 72^\circ\\
for the rhombus. The strap lines of
[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md)
cross every edge at its midpoint.

## References

Lu, P. J. and Steinhardt, P. J. (2007). Decagonal and quasi-crystalline
tilings in medieval Islamic architecture. *Science*, 315(5815),
1106-1110.
[doi:10.1126/science.1135491](https://doi.org/10.1126/science.1135491)

Cromwell, P. R. (2016). Modularity and hierarchy in Persian geometric
ornament. *Nexus Network Journal*, 18(1), 7-54.
[doi:10.1007/s00004-015-0280-6](https://doi.org/10.1007/s00004-015-0280-6)

## See also

[`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md),
[`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md),
[`tile_geometry()`](https://robustecologies.github.io/alhamRa/reference/tile_geometry.md)

## Examples

``` r
g <- girih_tiles()
g
#> ℹ Tiling: girih tiles
#>   Construction: girih prototiles with corner angles in multiples of 36 degrees
#>   Tiles: 5 (bowtie 1, decagon 1, hexagon 1, pentagon 1, rhombus 1)
#>   Bounding box: x [-1.618, 10.07], y [-1.539, 1.539]
plot(g, fill = "type")

plot(girih_pattern(g))

# A decagon and a bowtie that share an edge.
tau <- (1 + sqrt(5)) / 2
pair <- girih_tiles(c("decagon", "bowtie"),
                    centre = c(0, 1i * (tau * cos(pi / 10) + sin(2 * pi / 5))))
plot(girih_pattern(pair))

```
