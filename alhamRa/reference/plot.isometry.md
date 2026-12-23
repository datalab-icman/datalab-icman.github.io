# Plot an isometry

Draws an asymmetric flag motif, its image under the map and the
geometric elements of the map (centre, mirror or glide axis, vector).

## Usage

``` r
# S3 method for class 'isometry'
plot(x, ...)
```

## Arguments

- x:

  An object of class `isometry`.

- ...:

  Unused.

## Value

A `ggplot` object, invisibly.

## Details

The motif is a flag whose only symmetry is the identity, so the image
reveals whether the map preserves or reverses orientation. A rotation
centre is drawn as a point; a mirror as a solid line; the axis of a
glide reflection as a dashed line with the glide vector.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`print.isometry()`](https://robustecologies.github.io/alhamRa/reference/print.isometry.md),
[`summary.isometry()`](https://robustecologies.github.io/alhamRa/reference/summary.isometry.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
plot(rotation(2 * pi / 3, center = c(1, 0)))

plot(glide_reflection(pi / 6, 1.5))
```
