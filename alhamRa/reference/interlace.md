# Interlaced strapwork from a star pattern

Turns the lines of a star pattern into bands that pass alternately over
and under one another at their crossings, as in the strapwork (lacería)
of Nasrid and Mudéjar ornament.

## Usage

``` r
interlace(x, width = NULL, gap = NULL)
```

## Arguments

- x:

  An object of class `star_pattern`, from
  [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md).

- width:

  Numeric or `NULL`. Width of the bands, in the units of the tiling;
  `NULL` takes 1/12 of the median edge length of the substrate.

- gap:

  Numeric or `NULL`, at least 0. Gap left on each side of a band where
  it passes over another; `NULL` takes a third of the width.

## Value

An object of class `interlace`: a list with `bands` (a data frame of
band polygons with columns `x`, `y`, `piece`, `ring` (a ring of a piece,
for polygons with holes) and `strand`), `strands` (a data frame with
columns `strand`, `closed`, `length` and `crossings`), `crossings` (a
data frame with columns `x`, `y`, `over` and `under`, the strands that
pass over and under, `angle`, the crossing angle in degrees, `s_over`,
`s_under`, the arc lengths at which the crossing lies along the two
strands, and `clear`, `TRUE` when the crossing lies in the band above
and outside the band below), `pattern` and `meta` (with `width`, `gap`,
`consistent`, `TRUE` when the alternation holds at every crossing, and
`unclear`, the number of crossings that are not clear).

## Details

A strand is a maximal chain of segments that continue each other:
through the meeting point of a path inside a tile, through a contact
point shared by two tiles (where the classical pattern crosses itself in
an X, whose two lines are paired by straightness) and through crossings
inside a tile. Along every strand the crossings, sorted by arc length,
are assigned over and under alternately; at a crossing the two strands
take opposite states. These constraints form a graph whose 2-colourings
are the alternating assignments, and a breadth-first search finds one.
For the closed diagram of a pattern that covers the plane the graph is
bipartite, since every crossing of a planar 4-regular diagram admits the
checkerboard rule (an alternating diagram exists for every knot
projection); on a finite patch the cut strands keep the graph bipartite.
Each strand is offset to a band of the given width with `polyclip`, and
where it passes under, the band of the strand above, widened by the gap,
is cut from it. The cut is a strip of half-width \\h + g\\ around the
line above, \\h\\ the half width and \\g\\ the gap, and of half-length
\\(h + g + h\|\cos \alpha\|)\|\cos\alpha\|/\max(\sin\alpha, 0.2) +
h\sin\alpha + h\\ along it, \\\alpha\\ the crossing angle. When
\\\sin\alpha \ge 0.2\\ (crossing angles of at least about 11.5 degrees)
the first two terms sum to \\((h + g)\|\cos\alpha\| + h)/\sin\alpha\\,
the exact reach along the line above of the points of the band below
within \\h + g\\ of it, and the last term is a margin; for smaller
angles the length is capped. Where a strand crosses itself, its upper
pass is drawn again inside the cut. Every crossing is then tested: the
band above must contain it and the band below must not. Bands too wide
for the spacing of the crossings fail this test where the cut of one
crossing reaches a neighbouring one, and a warning gives the number of
such crossings.

## References

Kaplan, C. S. (2005). Islamic star patterns from polygons in contact.
*Proceedings of Graphics Interface 2005*, 177-185.

Bonner, J. (2017). *Islamic Geometric Patterns: Their Historical
Development and Traditional Methods of Construction*. Springer, New
York.
[doi:10.1007/978-1-4419-0217-7](https://doi.org/10.1007/978-1-4419-0217-7)

## See also

[`print.interlace()`](https://robustecologies.github.io/alhamRa/reference/print.interlace.md),
[`summary.interlace()`](https://robustecologies.github.io/alhamRa/reference/summary.interlace.md),
[`plot.interlace()`](https://robustecologies.github.io/alhamRa/reference/plot.interlace.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md)

## Examples

``` r
p <- hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)
il <- interlace(p, width = 0.12)
il
#> ℹ Interlace: Interlace of the star pattern on the truncated square tiling 4.8^2
#>   Band width 0.12, gap 0.04
#>   Strands: 54 (0 closed); crossings 71
#>   ✔ Over and under alternate along every strand
summary(il)
#> ℹ Summary of interlace: Interlace of the star pattern on the truncated square tiling 4.8^2
#>   Strands 54 (0 closed), crossings 71
#>   Strand length: median 1.3066, range 0.7654 to 16.89
#>   Crossing angles (degrees): 45 x 71
#>   ✔ Alternating
plot(il)

```
