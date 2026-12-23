# Print an isometry

Print an isometry

## Usage

``` r
# S3 method for class 'isometry'
print(x, ...)
```

## Arguments

- x:

  An object of class `isometry`.

- ...:

  Unused.

## Value

`x`, invisibly.

## Details

Prints the complex form of the map and its type.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[isometries](https://robustecologies.github.io/alhamRa/reference/isometries.md),
[`summary.isometry()`](https://robustecologies.github.io/alhamRa/reference/summary.isometry.md),
[`plot.isometry()`](https://robustecologies.github.io/alhamRa/reference/plot.isometry.md)

## Examples

``` r
rotation(pi / 4)
#> ℹ Plane isometry: rotation
#>   Map: z -> (0.707107+0.707107i) z + (0+0i)
```
