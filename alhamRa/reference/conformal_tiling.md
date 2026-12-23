# Spiral and conformal images of periodic tilings

Carries an isohedral or Escher tiling by the exponential map that wraps
one lattice vector around the origin, which gives the self-similar
spirals of Escher's late prints (a tiling of the punctured plane by
similar copies of one tile), and by other conformal maps.

## Usage

``` r
conformal_tiling(
  x,
  wrap = c(6, 1),
  radii = c(0.02, 1),
  map = c("spiral", "disk"),
  h = 0.03,
  insets = 0,
  inset_step = 0.045
)
```

## Arguments

- x:

  An object of class `isohedral_prototile`, `escherization` or
  `escher_tiling`.

- wrap:

  Integer vector \\(m, n)\\: the lattice vector \\L = m t_1 + n t_2\\
  that is wrapped once around the origin.

- radii:

  Numeric vector of length 2: inner and outer radius of the annulus
  drawn.

- map:

  Character: `"spiral"` for \\w = \exp(2\pi i z / L)\\, or `"disk"` for
  the same map followed by the Cayley-type map \\w \mapsto (w - 1)/(w +
  1)\\, which sends the circles \\\|w\| = \rho\\ to the Apollonius
  circles of \\-1\\ and \\1\\ (the circle \\\|w\| = 1\\ to the imaginary
  axis), so that the annulus becomes the region between two such circles
  and the spiral similarities become loxodromic maps that fix \\-1\\ and
  \\1\\.

- h:

  Numeric. Maximum segment length, in tile units, before mapping;
  smaller values give smoother curves.

- insets, inset_step:

  Inset contours, as in
  [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md).

## Value

An object of class `c("conformal_tiling", "escher_tiling", "tiling")`
whose coordinates are the mapped tiles, with features mapped in the same
way and tile column `scale` (the local magnification \\\|w'(z)\|\\ at
the tile centre: \\\|s e^{sz}\|\\ for the spiral and \\\|2 s e^{sz} /
(e^{sz} + 1)^2\|\\ for the disk map).

## Details

The map \\w = \exp(sz)\\, \\s = 2\pi i / L\\, is conformal and satisfies
\\\exp(s(z + L)) = \exp(sz)\\, so a tiling invariant under translation
by the lattice vector \\L\\ becomes a tiling of the punctured plane,
closed up after one turn, in which every tile is similar to every other
up to the distortion of the map over its extent. The other lattice
translations \\M\\ become the spiral similarities \\w \mapsto e^{sM}
w\\; if \\M\\ is not parallel to \\L\\, the tiles spiral towards the
origin and away from it, the structure of Escher's Path of Life and
Whirlpools. The Droste map of
[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md)
is the same construction applied to a raster picture.

## References

de Smit, B. and Lenstra, H. W., Jr. (2003). The mathematical structure
of Escher's Print Gallery. *Notices of the American Mathematical
Society*, 50(4), 446-451.

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`plot.conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.conformal_tiling.md),
[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)

## Examples

``` r
p <- isohedral_prototile("IH41", edges = isohedral_edges("IH41", seed = 7))
#> Warning: ⚠ Edge deformations were shrunk by 0.8 so that the outline does not cross itself.
s <- conformal_tiling(p, wrap = c(5, 1), radii = c(0.05, 1))
plot(s)

```
