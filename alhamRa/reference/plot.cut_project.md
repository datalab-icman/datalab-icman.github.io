# Plot a cut-and-project set

Draws the points with the edges of their tiling in physical space beside
the internal coordinates of the points in the window, or, for a chain,
the strip of the square lattice from which the chain is projected.

## Usage

``` r
# S3 method for class 'cut_project'
plot(
  x,
  type = c("both", "physical", "internal"),
  palette = "nazari",
  ink = "#1A1A1A",
  background = "#F5F0E6",
  ...
)
```

## Arguments

- x:

  An object of class `cut_project` or `fibonacci_chain`.

- type:

  Character: `"both"` (physical and internal panels side by side, which
  needs patchwork), `"physical"` or `"internal"`. Ignored for a chain.

- palette:

  Character: a palette of
  [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md)
  for the levels.

- ink:

  Colour of edges and outlines.

- background:

  Background colour.

- ...:

  Ignored.

## Value

A `ggplot` object (a patchwork for `type = "both"`), invisibly.

## Details

In the physical panel each edge joins two points that differ by a unit
vector \\e_j\\ of the lattice. For \\n = 5\\ the points are coloured by
level \\\sum_j K_j\\, which selects the slice of the window; for other
\\n\\ by the number of edges at the point, which away from the rim of
the disc is the coordination of the vertex. In the internal panel the
windows are drawn with the internal coordinates of the same points,
which fill them uniformly; points of one coordination occupy polygonal
parts of the window. For a chain the panel shows the lattice points, the
strip \\u \in W\\, the line of slope \\\alpha\\, and the projection of
each selected point onto the line, coloured by the gap that follows it.

## See also

[`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md),
[`fibonacci_chain()`](https://robustecologies.github.io/alhamRa/reference/fibonacci_chain.md),
[`print.cut_project()`](https://robustecologies.github.io/alhamRa/reference/print.cut_project.md),
[`summary.cut_project()`](https://robustecologies.github.io/alhamRa/reference/summary.cut_project.md),
[`plot.bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/plot.bragg_peaks.md)

## Examples

``` r
plot(cut_project(5, radius = 6))

plot(fibonacci_chain(12))

```
