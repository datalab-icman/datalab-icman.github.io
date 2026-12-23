# Plot an Escherization

Plot an Escherization

## Usage

``` r
# S3 method for class 'escherization'
plot(x, type = c("fit", "tiling"), ...)
```

## Arguments

- x:

  An object of class `escherization`.

- type:

  Character: `"fit"` (the target and the fitted tile overlaid) or
  `"tiling"` (the tiling of
  [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)).

- ...:

  Passed to
  [`plot.escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.escher_tiling.md)
  for `type = "tiling"`.

## Value

A `ggplot` object, invisibly.

## See also

[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`print.escherization()`](https://robustecologies.github.io/alhamRa/reference/print.escherization.md),
[`summary.escherization()`](https://robustecologies.github.io/alhamRa/reference/summary.escherization.md),
[`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md)

## Examples

``` r
# \donttest{
fit <- escherize(escher_motif("fish"), types = c(1, 4, 28, 41))
plot(fit)

plot(fit, type = "tiling")

# }
```
