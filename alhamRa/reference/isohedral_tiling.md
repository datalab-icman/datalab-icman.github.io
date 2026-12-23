# Isohedral tilings

Lays copies of an isohedral prototile over a rectangular window, with
the colouring of the type from Tactile.

## Usage

``` r
isohedral_tiling(type, params = NULL, edges = NULL, window = NULL, clip = TRUE)
```

## Arguments

- type:

  Integer or string such as `"IH7"`, or an object of class
  `isohedral_prototile` (then `params` and `edges` are ignored).

- params:

  Numeric vector of tiling-vertex parameters, or `NULL` for the
  defaults.

- edges:

  Edge shapes as in
  [`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md).

- window:

  Numeric: `c(xmin, xmax, ymin, ymax)`, or one number \\r\\ for the
  square \\\[-r, r\]^2\\, or `NULL` for a square of about four lattice
  cells on each side of the origin.

- clip:

  Logical. Whether to keep only the tiles whose bounding box meets the
  window (`TRUE`) or every tile of the enumerated lattice range.

## Value

An object of class `tiling` whose tile table has columns `type`
(`"IH<n>"`), `aspect`, `i`, `j` (the lattice translation \\i t_1 + j
t_2\\) and `colour` (an integer from 1 to the number of colours of the
colouring). The metadata holds the prototile.

## Details

Tile \\(i, j, k)\\ is the image of the prototile under aspect \\A_k\\
followed by the translation \\i t_1 + j t_2\\. The colouring is
Tactile's: each aspect has a colour, and a step along \\t_1\\ or \\t_2\\
permutes the colours by a fixed permutation, so that every translation
of the tiling permutes the colours, and for the colourings in the tables
tiles that share an edge receive different colours. The other symmetries
need not permute the colours: the colourings of IH22, IH26, IH28, IH29
and IH30, among others, are not perfect, and
[`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md)
tests a given tiling.

## References

Grünbaum, B. and Shephard, G. C. (1977). The eighty-one types of
isohedral tilings in the plane. *Mathematical Proceedings of the
Cambridge Philosophical Society*, 82(2), 177-196.
[doi:10.1017/S0305004100053810](https://doi.org/10.1017/S0305004100053810)

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`isohedral_edges()`](https://robustecologies.github.io/alhamRa/reference/isohedral_edges.md),
[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md),
[`plot.tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.tiling.md)

## Examples

``` r
t <- isohedral_tiling("IH41", edges = isohedral_edges("IH41", seed = 7))
#> Warning: ⚠ Edge deformations were shrunk by 0.8 so that the outline does not cross itself.
t
#> ℹ Tiling: Isohedral tiling IH41
#>   Construction: 1 aspect per translational unit, 2-colouring
#>   Tiles: 100
#>   Bounding box: x [-5.03, 5.193], y [-5.03, 5.404]
summary(t)
#> ℹ Summary of tiling: Isohedral tiling IH41
#>   Tiles: 100; total area 100
#>   IH41           count 100, frequency 1.000000, area fraction 1.000000
#>   Edge multiplicities: 1 x 1,280, 2 x 5,760
#>   Interior vertex degrees: 2:5,580, 4:81
#>   ✔ Edge-to-edge: every edge lies in at most two tiles and no vertex lies inside an edge
plot(t, fill = "colour", palette = "zellige")

```
