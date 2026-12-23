# Summarise a symmetry group found in a pattern

Describes every coset representative of the group found by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md):
its type, its angle, a fixed point or a point on its axis, and its glide
length.

## Usage

``` r
# S3 method for class 'symmetry_group'
summary(object, ...)
```

## Arguments

- object:

  An object of class `symmetry_group`.

- ...:

  Ignored.

## Value

An object of class `summary.symmetry_group`: a list with the group and
`elements`, a data frame with columns `type` (`"Identity"`,
`"Rotation"`, `"Reflection"` or `"Glide reflection"`), `angle` (degrees:
the rotation angle, or the direction of the axis in \\\[0, 180)\\), `x`,
`y` (the centre of a rotation or a point of an axis, chosen near the
origin of the coordinates of the pattern) and `glide` (the length of the
glide, 0 for a reflection).

## Details

A coset of the translation subgroup that contains a reflection is
reported by that reflection, and a coset of glide reflections only by
its shortest glide. An orientation-reversing representative is reported
as a reflection when its glide is below `tol` times the shortest lattice
vector, where `tol` is the tolerance given to
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md)
(default \\10^{-3}\\). A rosette group is finite, so it contains no
glide reflection (the square of a glide reflection is a non-zero
translation) and its orientation-reversing elements are reflections in
lines through the centre.

## See also

[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`print.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/print.symmetry_group.md),
[`plot.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetry_group.md),
[`summary.plane_group()`](https://robustecologies.github.io/alhamRa/reference/summary.plane_group.md)

## Examples

``` r
g <- identify_symmetry(nasrid_mosaic("hueso"))
summary(g)
#> ℹ Wallpaper group p4g (orbifold 4*2)
#>   Route: isohedral
#>   Maximal rotation order: 4
#>   Point group order: 8 (with reflections)
#>   Lattice basis:  1+1i, -1+1i
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 90.0 degrees about (0, 0)
#>   3. Rotation by 180.0 degrees about (0, 0)
#>   4. Reflection in the axis at 0.0 degrees through (0, -0.5)
#>   5. Reflection in the axis at 90.0 degrees through (0.5, 0)
#>   6. Rotation by -90.0 degrees about (0, 0)
#>   7. Glide reflection along the axis at 135.0 degrees through (-0.25, -0.25), glide 0.7071
#>   8. Glide reflection along the axis at 45.0 degrees through (0.25, -0.25), glide 0.7071
```
