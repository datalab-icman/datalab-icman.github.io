# Apply a plane transformation to a tiling

Apply a plane transformation to a tiling

## Usage

``` r
transform_tiling(x, g)
```

## Arguments

- x:

  An object of class `tiling`.

- g:

  An object of class `isometry` (an isometry or a similarity), as built
  by
  [`rotation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`translation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
  [`glide_reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md)
  or
  [`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md).

## Value

An object of class `tiling` with transformed vertices; the metadata
gains the flag `transformed = TRUE`.

## Details

A map \\z \mapsto a z + b\\ or \\z \mapsto a \bar z + b\\ of the complex
plane is applied to every vertex; an orientation-reversing map reverses
the sign of every tile's signed area.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[`rotation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`reflection()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`translation()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`similarity()`](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`apply_isometry()`](https://robustecologies.github.io/alhamRa/reference/apply_isometry.md)

## Examples

``` r
t <- penrose_tiling("P3", generations = 3)
t2 <- transform_tiling(t, rotation(pi / 5))
plot(combine_tilings(t, transform_tiling(t, translation(c(2.2, 0)))))
```
