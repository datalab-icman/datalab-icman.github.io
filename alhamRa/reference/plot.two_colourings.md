# Plot the two-colourings of a plane group

Plot the two-colourings of a plane group

## Usage

``` r
# S3 method for class 'two_colourings'
plot(
  x,
  colours = c("#1F3A5F", "#C9A227"),
  border = "grey20",
  ncol = NULL,
  background = "#F5F0E6",
  ...
)
```

## Arguments

- x:

  An object of class `two_colourings`, from
  [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md).

- colours:

  Two fill colours, by default a dark blue and a gold that both stand
  out against the default background.

- border:

  Outline colour of the motifs.

- ncol:

  Number of columns of panels.

- background:

  Background colour.

- ...:

  Unused.

## Value

A `ggplot` object with one panel per subgroup of index 2, returned
invisibly, labelled by the type of the subgroup, with a title naming the
group, a subtitle with the number of subgroups and the dimension of
\\\mathrm{Hom}(G, \mathbb{Z}\_2)\\, and a caption.

## Details

The panels share the pattern of
[`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md)
and differ only in the colouring; the label of a panel is the
colour-preserving subgroup, followed by "half the translations" when its
lattice has index 2 in the lattice of the group.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

## See also

[`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md),
[`print.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/print.two_colourings.md),
[`summary.two_colourings()`](https://robustecologies.github.io/alhamRa/reference/summary.two_colourings.md)

## Examples

``` r
plot(two_colourings("p2"))
```
