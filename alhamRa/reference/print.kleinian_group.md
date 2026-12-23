# Print a Kleinian group

Print a Kleinian group

## Usage

``` r
# S3 method for class 'kleinian_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `kleinian_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md),
[`summary.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/summary.kleinian_group.md),
[`plot.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/plot.kleinian_group.md)

## Examples

``` r
print(kleinian_group(2, 2, epsilon = 0.02))
#> ℹ Kleinian group with parabolic commutator: tr a = 2+0i, tr b = 2+0i
#>   Limit set 12,258 points in 4,086 pieces, epsilon 0.02
```
