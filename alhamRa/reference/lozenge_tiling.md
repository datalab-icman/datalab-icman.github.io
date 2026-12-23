# Random lozenge tilings of a hexagon

Draws an exact sample of a plane partition in an \\a \times b \times c\\
box, uniform or weighted by \\q^{\mathrm{volume}}\\, by monotone
coupling from the past, and returns the lozenge tiling of the hexagon
with sides \\a, b, c, a, b, c\\ that it projects to: the stacked cubes
of the tumbling-block pattern, read as a random surface, with frozen
corners and a disordered centre.

## Usage

``` r
lozenge_tiling(a, b = a, c = a, q = 1, max_doublings = 30, seed = NULL)
```

## Arguments

- a, b, c:

  Integers. Sides of the box.

- q:

  Positive numeric. Weight per unit cube; 1 gives the uniform
  distribution.

- max_doublings:

  Integer. Maximum number of doublings of the coupling time before
  giving up.

- seed:

  Optional integer seed; by default the seed is drawn from R's random
  number generator, so
  [`set.seed()`](https://rdrr.io/r/base/Random.html) makes the result
  reproducible.

## Value

An object of class `c("lozenge_tiling", "tiling")` with tiles of type
`"top"`, `"left"` and `"right"`, and the elements `partition` (the \\a
\times b\\ integer matrix of stack heights), `box`, `q`, `steps` (the
coupling time \\T\\ in single-site moves) and `volume`.

## Details

A plane partition is an array \\\pi\_{ij}\\, \\1 \le i \le a\\, \\1 \le
j \le b\\, with entries in \\\\0, \dots, c\\\\, non-increasing along
rows and columns; stacking \\\pi\_{ij}\\ unit cubes over cell \\(i, j)\\
and projecting the surface along \\(1, 1, 1)\\ gives a tiling of the
hexagon by \\ab + bc + ca\\ lozenges, and the map is a bijection.
MacMahon's formula counts them, \$\$\sum\_{\pi} q^{\|\pi\|} =
\prod\_{i=1}^{a} \prod\_{j=1}^{b} \prod\_{k=1}^{c} \frac{1 -
q^{i+j+k-1}}{1 - q^{i+j+k-2}},\$\$ 20 for the \\2 \times 2 \times 2\\
box at \\q = 1\\.

The sampler runs the single-site heat-bath chain, whose move at cell
\\(i, j)\\ redraws \\\pi\_{ij}\\ from its conditional law, which is
proportional to \\q^h\\ on \\\[\max(\pi\_{i+1,j}, \pi\_{i,j+1}),
\min(\pi\_{i-1,j}, \pi\_{i,j-1})\]\\, by inverting its distribution
function at a uniform \\U\\. The move preserves the partial order of
plane partitions, so chains started at time \\-T\\ from the empty and
the full box bound every other chain driven by the same moves; when they
agree at time 0 the common state is an exact sample (Propp and Wilson
1996). \\T\\ starts at \\4ab\\ and doubles, the moves of earlier times
being regenerated from stored seeds.

For the uniform measure on a large hexagon, Cohn, Larsen and Propp
(1998) proved that the region in which all three orientations of lozenge
occur with positive density tends to the interior of the ellipse
inscribed in the hexagon, the inscribed circle when \\a = b = c\\;
outside it the tiling is frozen, with lozenges of one orientation only.
That the boundary of the frozen region stays close to the ellipse with
high probability is their Conjecture 6.2 (the arctic ellipse
conjecture).

## References

Propp, J. G. and Wilson, D. B. (1996). Exact sampling with coupled
Markov chains and applications to statistical mechanics. *Random
Structures and Algorithms*, 9(1-2), 223-252.
[doi:10.1002/(SICI)1098-2418(199608/09)9:1/2\<223::AID-RSA14\>3.0.CO;2-O](https://doi.org/10.1002/%28SICI%291098-2418%28199608/09%299%3A1/2%3C223%3A%3AAID-RSA14%3E3.0.CO%3B2-O)

Cohn, H., Larsen, M. and Propp, J. (1998). The shape of a typical boxed
plane partition. *New York Journal of Mathematics*, 4, 137-165.

## See also

[`summary.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.lozenge_tiling.md),
[`plot.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.lozenge_tiling.md),
[`plane_partition_count()`](https://robustecologies.github.io/alhamRa/reference/plane_partition_count.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`escher_palette()`](https://robustecologies.github.io/alhamRa/reference/escher_palette.md)

## Examples

``` r
set.seed(1)
z <- lozenge_tiling(8, 8, 8)
z
#> ℹ Tiling: Lozenge tiling of the hexagon 8, 8, 8
#>   Construction: plane partition in a 8 x 8 x 8 box, uniform, coupling from the past
#>   Tiles: 192 (left 64, right 64, top 64)
#>   Bounding box: x [-6.928, 6.928], y [-8, 8]
summary(z)
#> ℹ Lozenge tiling of the hexagon 8, 8, 8
#>   Weight per cube q = 1
#>   Volume: 264 (uniform mean 256)
#>   Lozenges: top 64, left 64, right 64
#>   Coupling time: 16,384 single-site moves
#>   Number of tilings: exp(49.9747)
plot(z)

```
