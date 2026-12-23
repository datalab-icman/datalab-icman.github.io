# Summarise an isohedral prototile

Reports the lattice, the area identity of isohedral tilings and the
kinds of isometry among the aspects.

## Usage

``` r
# S3 method for class 'isohedral_prototile'
summary(object, ...)

# S3 method for class 'summary.isohedral_prototile'
print(x, ...)
```

## Arguments

- object:

  An object of class `isohedral_prototile`.

- ...:

  Ignored.

- x:

  An object of class `summary.isohedral_prototile`.

## Value

An object of class `summary.isohedral_prototile` with `type`, `area`,
`cell_area`, `n_aspects`, `area_identity` (the relative error of
\\\text{area} = \|t_1 \times t_2\| / m\\), `crossings` (self crossings
of the outline), `aspect_kinds` (the isometry type of each aspect) and
`lattice` (lengths of \\t_1\\, \\t_2\\ and the angle between them in
degrees).

## See also

[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`print.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/print.isohedral_prototile.md),
[`plot.isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/plot.isohedral_prototile.md),
[`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)

## Examples

``` r
summary(isohedral_prototile("IH28", edges = isohedral_edges("IH28", seed = 2)))
#> ℹ Summary of isohedral prototile IH28
#>   Lattice: |t1| = 3.3461, |t2| = 3.3461, angle 90°
#>   Tile area 2.799038; cell area / aspects 2.799038
#> ✔ Area identity holds to relative error 0
#> ✔ Self-crossings of the outline: 0
#>   Aspects: translation, rotation 180°, rotation 90°, rotation -90°
```
