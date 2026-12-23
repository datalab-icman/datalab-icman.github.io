# Plot an isohedral prototile

Draws the prototile with its tiling vertices, its edges coloured by edge
shape, and the translation vectors.

## Usage

``` r
# S3 method for class 'isohedral_prototile'
plot(x, ...)
```

## Arguments

- x:

  An object of class `isohedral_prototile`.

- ...:

  Ignored.

## Value

A `ggplot` object, invisibly.

## See also

[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`print.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/print.isohedral_prototile.md),
[`summary.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/summary.isohedral_prototile.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md)

## Examples

``` r
plot(isohedral_prototile("IH21", edges = isohedral_edges("IH21", seed = 5)))

```
