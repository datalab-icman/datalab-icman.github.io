# Print the summary of a roulette

Print the summary of a roulette

## Usage

``` r
# S3 method for class 'summary.roulette'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.roulette`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.roulette()`](https://robustecologies.github.io/alhamRa/reference/summary.roulette.md),
[`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md),
[`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md)

## Examples

``` r
print(summary(rose_curve(3, 4)))
#> ℹ Rose r = cos(3/4 theta)
#>   Period 8 pi: closure 9.8e-16, smallest displacement over the shorter candidate periods 2
#>   Signed area 6.283185 (shoelace of the sampled curve 6.283074)
#>   Symmetry D6: rotated and reflected curves within 0.0417 and 5.18e-13 sampling steps; finer rotations off by 23.7 steps
```
