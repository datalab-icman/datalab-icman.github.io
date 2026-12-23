# Motifs for Escherization

Returns a closed outline, with interior features, that
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)
turns into a tile of the plane: original fish and bird silhouettes drawn
for this package, and two Nasrid tiles of the Alhambra whose outlines
tile the plane exactly.

## Usage

``` r
escher_motif(
  name = c("fish", "bird", "pajarita", "hueso"),
  outline = NULL,
  features = NULL
)
```

## Arguments

- name:

  Character: `"fish"`, `"bird"`, `"pajarita"` (the Nasrid bird tile), or
  `"hueso"` (the Nasrid bone tile). Ignored when `outline` is given.

- outline:

  Optional user outline: a complex vector, a two-column matrix or a data
  frame with `x` and `y`, listing the vertices of a simple closed
  polygon.

- features:

  Optional list of features for a user outline, each a list with `kind`
  (`"line"` or `"eye"`), `z` (complex points of a polyline, or the
  centre of an eye) and, for an eye, `r` (its radius).

## Value

An object of class `escher_motif`: a list with `name`, `outline`
(complex, counter-clockwise) and `features`.

## Details

The fish and the bird are periodic cubic splines through control points
chosen for this package; they are not taken from any work of Escher. The
pajarita is built on an equilateral triangle of side \\L\\: the half of
each side from a vertex to the midpoint \\M\\ becomes an arc of radius
\\L/(2\sqrt3)\\ and central angle \\120^\circ\\ bulging inwards, the
other half is its reflection through \\M\\, and the sides are related by
rotations of \\120^\circ\\; each side is then centrally symmetric about
its midpoint, and the tile tiles the plane with the symmetry group
\\p6\\. The hueso is the square \\\[0, s\]^2\\ from which the trapezoid
with corners \\(0,0), (s,0), (3s/4, s/4), (s/4, s/4)\\ is cut and pasted
on the right side after a rotation of \\-90^\circ\\ about \\(s, 0)\\,
and the trapezoid with corners \\(0, s), (s, s), (3s/4, 3s/4), (s/4,
3s/4)\\ is cut from the top and pasted on the left after a rotation of
\\-90^\circ\\ about \\(0, s)\\; it has area \\s^2\\ and tiles the plane
with the group \\p4g\\. Because both Nasrid outlines are exact isohedral
tiles, Escherization recovers them with zero error up to sampling, which
is the test used for
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md).

## References

Kaplan, C. S. and Salesin, D. H. (2000). Escherization. *Proceedings of
the 27th Annual Conference on Computer Graphics and Interactive
Techniques (SIGGRAPH 2000)*, 499-510.
[doi:10.1145/344779.345022](https://doi.org/10.1145/344779.345022)

## See also

[`print.escher_motif()`](https://robustecologies.github.io/alhamRa/reference/print.escher_motif.md),
[`plot.escher_motif()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_motif.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md),
[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md)

## Examples

``` r
m <- escher_motif("fish")
m
#> ℹ Escherization motif: Fish
#>   Outline points: 400; area 1.051; features: 5
plot(m)

plot(escher_motif("pajarita"))

```
