# Print the summary of a symmetry group found in a pattern

Print the summary of a symmetry group found in a pattern

## Usage

``` r
# S3 method for class 'summary.symmetry_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.symmetry_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md),
[`print.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/print.symmetry_group.md)

## Examples

``` r
print(summary(identify_symmetry(nasrid_mosaic("pajarita"))))
#> ℹ Wallpaper group p6 (orbifold 632)
#>   Route: isohedral
#>   Maximal rotation order: 6
#>   Point group order: 6 (rotations only)
#>   Lattice basis: 1.5+0.866i, 0.0+1.732i
#> ℹ Coset representatives
#>   1. Identity
#>   2. Rotation by 180.0 degrees about (0.25, 0.433)
#>   3. Rotation by 120.0 degrees about (0, 0)
#>   4. Rotation by -120.0 degrees about (0, 0)
#>   5. Rotation by -60.0 degrees about (1, 0)
#>   6. Rotation by 60.0 degrees about (1, 0)
```
