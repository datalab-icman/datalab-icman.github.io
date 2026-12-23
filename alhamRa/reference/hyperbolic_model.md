# Hyperbolic tilings and star patterns in other models

Carries a hyperbolic tiling, a Circle Limit tiling or a hyperbolic star
pattern from the Poincaré disk to the Klein disk, the upper half-plane
or the band model.

## Usage

``` r
hyperbolic_model(x, model = c("poincare", "klein", "half-plane", "band"))
```

## Arguments

- x:

  An object of class `hyperbolic_tiling` (including
  `circle_limit_tiling`) or `hyperbolic_star_pattern`, in the Poincaré
  disk.

- model:

  One of `"poincare"`, `"klein"`, `"half-plane"` and `"band"`.

## Value

An object of the same class with every coordinate mapped to the model,
the tile centres `cx`, `cy` mapped with them, a column `cf` of the tiles
with the length-scale factor of the model at the centre of each tile,
and `meta$model` set to `model`.

## Details

With \\z\\ a point of the Poincaré disk, the Klein disk takes it to
\\2z/(1 + \|z\|^2)\\, in which geodesics are straight chords and angles
are not kept; the upper half-plane takes it to \\i(1 + z)/(1 - z)\\, a
conformal map under which geodesics become half-circles centred on the
real axis and vertical half-lines, and the point 1 of the boundary goes
to infinity; the band model takes it to \\(2/\pi)\log((1 + z)/(1 -
z))\\, conformal, with the strip \\\|\mathrm{Im}\\ w\| \< 1\\ as image
and the geodesic from \\-1\\ to 1 as its axis. The scale factor `cf` is
\\(1 - \|z\|^2)\|F'(z)\|/\|F'(0)\|\\ for the conformal maps \\F\\ and
\\(1 - \|z\|^2)/(1 + \|z\|^2)\\, the factor along circles about the
centre, for the Klein disk.

## References

Anderson, J. W. (2005). *Hyperbolic Geometry*. Second edition. Springer,
London.
[doi:10.1007/1-84628-220-9](https://doi.org/10.1007/1-84628-220-9)

## See also

[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md),
[`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`plot.hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_tiling.md),
[`plot.hyperbolic_star_pattern()`](https://robustecologies.github.io/alhamRa/reference/plot.hyperbolic_star_pattern.md)

## Examples

``` r
h <- hyperbolic_tiling(8, 3, colours = 3, min_size = 0.01)
k <- hyperbolic_model(h, "klein")
plot(k)

plot(hyperbolic_model(h, "half-plane"))

```
