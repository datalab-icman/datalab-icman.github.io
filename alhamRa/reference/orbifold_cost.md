# Cost of an orbifold symbol

Evaluates the cost of an orbifold symbol in Conway's notation, whose
value is 2 for the wallpaper and frieze groups (Conway's magic theorem),
below 2 for the groups of the sphere and above 2 for the groups of the
hyperbolic plane.

## Usage

``` r
orbifold_cost(symbol)
```

## Arguments

- symbol:

  Character string. An orbifold symbol written with `o` (handle), `*`
  (mirror boundary), `x` (cross-cap), positive integers (cone points
  before the first star, corner points after it) and the infinity sign
  U+221E (written `"\u221e"` in R code) for a point of infinite order.
  Without spaces every digit is read as one number; a symbol with an
  order above 9 separates its numbers by spaces, as in `"*12 12"`.

## Value

A single number, the cost of the symbol.

## Details

Each `o` costs 2, each `*` and each `x` costs 1, a cone point of order
\\n\\ costs \\(n - 1)/n\\ and a corner point of order \\n\\ costs \\(n -
1)/(2n)\\, with cost 1 and 1/2 for \\n = \infty\\. The Euler
characteristic of the orbifold is \\\chi = 2 - \mathrm{cost}\\. A group
of the Euclidean plane has \\\chi = 0\\, so its cost is 2. A finite
group of the sphere of order \\\|G\|\\ has \\\chi = 2/\|G\|\\: the
rosette groups \\C_n\\ and \\D_n\\, seen as groups of the sphere fixing
two poles, have the symbols \\nn\\ and \\{\*}nn\\, of cost \\2 - 2/n\\
and \\2 - 1/n\\.

## References

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md),
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md),
[`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md)

## Examples

``` r
orbifold_cost("*632")
#> [1] 2
orbifold_cost("4*2")
#> [1] 2
orbifold_cost("22\u221e")
#> [1] 2
# The rosette group D6 as a group of the sphere: order 2 / (2 - cost) = 12.
2 / (2 - orbifold_cost("*66"))
#> [1] 12
```
