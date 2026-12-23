# Print the summary of a Kleinian group

Print the summary of a Kleinian group

## Usage

``` r
# S3 method for class 'summary.kleinian_group'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.kleinian_group`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/summary.kleinian_group.md),
[`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)

## Examples

``` r
print(summary(kleinian_group(2, 2, epsilon = 0.02)))
#> ℹ Kleinian group with parabolic commutator
#>   Trace of a: 2+0i (required 2+0i)
#>   Trace of b: 2+0i (required 2+0i)
#>   Trace of ab: 2-2i (required 2-2i)
#>   Trace of abAB: -2+0i (required -2+0i)
#> ✔ Largest difference of traces and determinants from the recipe 0; words of length 5 to 101 in the limit set
```
