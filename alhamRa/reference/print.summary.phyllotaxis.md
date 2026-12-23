# Print the summary of a phyllotaxis

Print the summary of a phyllotaxis

## Usage

``` r
# S3 method for class 'summary.phyllotaxis'
print(x, ...)
```

## Arguments

- x:

  An object of class `summary.phyllotaxis`.

- ...:

  Ignored.

## Value

`x`, invisibly.

## See also

[`summary.phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/summary.phyllotaxis.md),
[`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md)

## Examples

``` r
print(summary(phyllotaxis(1500)))
#> ℹ Phyllotaxis: 1,500 florets, divergence angle 137.5078 degrees
#>   Florets 31 to 49: parastichies 13 and 21 (89 % of the neighbours)
#>   Florets 50 to 80: parastichies 13 and 21 (90 % of the neighbours)
#>   Florets 81 to 130: parastichies 21 and 34 (94 % of the neighbours)
#>   Florets 131 to 212: parastichies 21 and 34 (92 % of the neighbours)
#>   Florets 213 to 346: parastichies 34 and 55 (98 % of the neighbours)
#>   Florets 347 to 564: parastichies 34 and 55 (94 % of the neighbours)
#>   Florets 565 to 920: parastichies 55 and 89 (100 % of the neighbours)
#>   Florets 921 to 1500: parastichies 55 and 89 (94 % of the neighbours)
#> ✔ Every pair is a pair of consecutive Fibonacci numbers
```
