# Print a symmetry group

Print a symmetry group

## Usage

``` r
# S3 method for class 'symmetry_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `symmetry_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`summary.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/summary.symmetry_group.md),
[`plot.symmetry_group()`](https://robustecologies.github.io/alhamRa/reference/plot.symmetry_group.md)

## Examples

``` r
print(identify_symmetry(isohedral_tiling("IH1")))
#> ℹ Wallpaper group p6m (orbifold *632)
#>   Route: isohedral
#>   Maximal rotation order: 6
#>   Point group order: 12 (with reflections)
#>   Lattice basis: 0.866-0.5i, 0.000+1.0i
```
