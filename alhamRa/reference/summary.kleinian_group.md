# Summarise a Kleinian group

Summarise a Kleinian group

## Usage

``` r
# S3 method for class 'kleinian_group'
summary(object, ...)
```

## Arguments

- object:

  An object of class `kleinian_group`.

- ...:

  Ignored.

## Value

An object of class `summary.kleinian_group`: a list with `traces` (a
data frame with the word, the trace computed from the matrices and the
trace required by the recipe), `determinants`, the largest
`trace_error`, `depth` (the range of word lengths in the limit set),
`capped` (the number of pieces stopped by `max_depth`), `capped_gap`
(the largest distance between consecutive points of such a piece, 0 when
there is none) and the metadata.

## Details

Near a parabolic fixed point the images of the three points of a word
approach each other only as the inverse of the word length, so the
pieces there may stop at `max_depth` with points farther apart than
`epsilon`; `capped_gap` bounds the error of the drawing there.

## See also

[`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md),
[`print.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/print.kleinian_group.md),
[`plot.kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/plot.kleinian_group.md)

## Examples

``` r
summary(kleinian_group(2, 2, epsilon = 0.02))
#> ℹ Kleinian group with parabolic commutator
#>   Trace of a: 2+0i (required 2+0i)
#>   Trace of b: 2+0i (required 2+0i)
#>   Trace of ab: 2-2i (required 2-2i)
#>   Trace of abAB: -2+0i (required -2+0i)
#> ✔ Largest difference of traces and determinants from the recipe 0; words of length 5 to 101 in the limit set
```
