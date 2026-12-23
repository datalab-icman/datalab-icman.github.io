# Metamorphosis tilings

Lays an isohedral or Escher tiling along a strip in which the tile
changes continuously from the plain polygon of its isohedral type into
the full motif, in the manner of Escher's Metamorphosis prints: every
copy still fits its neighbours exactly, because the change is a property
of the edges and not of the tiles.

## Usage

``` r
escher_metamorphosis(
  x,
  length = 16,
  height = 4,
  from = 0.15,
  to = 0.85,
  angle = 0
)
```

## Arguments

- x:

  An object of class `escherization` or `isohedral_prototile`.

- length, height:

  Numeric. Size of the strip, in units of the square root of the tile
  area.

- from, to:

  Numeric between 0 and 1: the fractions of the length at which the
  change starts and ends.

- angle:

  Numeric. Direction of the strip in radians, in the frame of the
  tiling.

## Value

An object of class
`c("metamorphosis_tiling", "escher_tiling", "tiling")` with tile columns
`lambda` (the deformation at the tile centre, from 0 to 1) and `type`,
`aspect`, `i`, `j`, `colour`, and the features of the motif (for an
escherization) with a column `alpha` for their fading in.

## Details

Let \\e_k\\ be edge \\k\\ of the prototile, with straight chord \\S_k(s)
= p_k + (q_k - p_k)s\\ and deformed shape \\D_k(s)\\ for \\0 \le s \le
1\\. In tile \\m\\, the image of the prototile under the affine map
\\A_m\\, the edge is drawn as \$\$A_m\big(S_k + \lambda(D_k -
S_k)\big),\$\$ with \\\lambda = \sigma(\langle A_m((p_k + q_k)/2),
u\rangle)\\ evaluated at the midpoint of the chord in the plane, for the
direction \\u\\ of the strip and a smooth step \\\sigma\\ from 0 (at
`from`) to 1 (at `to`). Two tiles that share an edge see the same chord,
hence the same midpoint and the same \\\lambda\\; and since the shared
edge matches for \\\lambda = 0\\ (a common chord) and for \\\lambda =
1\\ (the isohedral tiling) and \\A_m\\ is affine, it matches for every
\\\lambda\\. The vertices of the tiling do not move, so the strip is an
exact tiling throughout. The motif's features fade in over \\0.75 \le
\lambda \le 1\\.

## References

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`plot.metamorphosis_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.metamorphosis_tiling.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)

## Examples

``` r
p <- isohedral_prototile("IH41", edges = isohedral_edges("IH41", seed = 3))
m <- escher_metamorphosis(p, length = 14, height = 3)
m
#> ℹ Tiling: Metamorphosis of IH41
#>   Construction: edge deformation from 0 to 1 between 0.15 and 0.85 of the strip
#>   Tiles: 80
#>   Bounding box: x [-1, 15.26], y [-1.202, 4.025]
plot(m)

```
