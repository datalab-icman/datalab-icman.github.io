# Edge shapes for an isohedral type

Builds one canonical path for each edge shape of an isohedral type, with
the symmetry that the type imposes on it, for use in
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md)
and
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md).

## Usage

``` r
isohedral_edges(
  type,
  style = c("random", "wave", "zigzag", "straight"),
  amplitude = 0.18,
  harmonics = 4,
  n = 31,
  seed = NULL
)
```

## Arguments

- type:

  Integer or string such as `"IH7"`: the isohedral type.

- style:

  Character: `"random"` (random smooth Fourier curves), `"wave"` (one
  sine arch or S curve per edge), `"zigzag"` (a broken line) or
  `"straight"`.

- amplitude:

  Numeric. Size of the deformation, as a fraction of the edge length.

- harmonics:

  Integer. Number of Fourier terms for `style = "random"`.

- n:

  Integer. Number of interior sample points on each path; it is rounded
  up to an odd number so that the midpoint is a sample.

- seed:

  Integer or `NULL`. Seed for `style = "random"`.

## Value

A list of complex vectors, one per edge shape, each running from 0 to 1
with `n + 2` points; attributes `shapes` (the letters J, U, S, I) and
`type`.

## Details

An edge path is written \\w(t) = t + g(t) + i f(t)\\, \\0 \le t \le 1\\,
with \\f(0) = f(1) = g(0) = g(1) = 0\\. Its symmetry constrains \\f\\
and \\g\\: a U path satisfies \\w(1 - t) = 1 - \overline{w(t)}\\, so
\\f(1-t) = f(t)\\ and \\g(1-t) = -g(t)\\, which the series \\f =
\sum\_{k \text{ odd}} c_k \sin k\pi t\\ and \\g = \sum\_{k \text{ even}}
d_k \sin k\pi t\\ satisfy; an S path satisfies \\w(1-t) = 1 - w(t)\\, so
\\f\\ and \\g\\ are both odd about \\t = 1/2\\ and only even \\k\\
occur; a J path takes every \\k\\; an I path is straight. Random
coefficients are drawn as \\c_k \sim N(0, (a/k)^2)\\ with \\a\\ the
amplitude, and tangential terms at a quarter of that size. The paths are
checked by
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
which shrinks them if the outline crosses itself.

## References

Kaplan, C. S. (2009). *Introductory Tiling Theory for Computer
Graphics*. Synthesis Lectures on Computer Graphics and Animation. Morgan
and Claypool.
[doi:10.2200/S00207ED1V01Y200907CGR011](https://doi.org/10.2200/S00207ED1V01Y200907CGR011)

## See also

[`isohedral_types()`](https://robustecologies.github.io/alhamRa/reference/isohedral_types.md),
[`isohedral_prototile()`](https://robustecologies.github.io/alhamRa/reference/isohedral_prototile.md),
[`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md),
[`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md)

## Examples

``` r
e <- isohedral_edges("IH7", style = "random", seed = 1)
attr(e, "shapes")
#> [1] "J" "J" "J"
plot(Re(e[[1]]), Im(e[[1]]), type = "l", asp = 1)

```
