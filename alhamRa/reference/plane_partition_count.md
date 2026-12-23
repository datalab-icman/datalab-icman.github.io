# Number of plane partitions in a box

Evaluates MacMahon's product for the number of plane partitions in an
\\a \times b \times c\\ box, or its \\q\\-analogue, the generating
function of their volumes.

## Usage

``` r
plane_partition_count(a, b = a, c = a, q = 1, log = FALSE)
```

## Arguments

- a, b, c:

  Integers. Sides of the box.

- q:

  Positive numeric; 1 gives the number of plane partitions.

- log:

  Logical. Whether to return the natural logarithm.

## Value

A numeric value.

## Details

\$\$\sum\_{\pi} q^{\|\pi\|} = \prod\_{i=1}^{a} \prod\_{j=1}^{b}
\prod\_{k=1}^{c} \frac{1 - q^{i+j+k-1}}{1 - q^{i+j+k-2}},\$\$ with each
factor read as \\(i+j+k-1)/(i+j+k-2)\\ at \\q = 1\\. The value is
computed in logarithms.

## References

Cohn, H., Larsen, M. and Propp, J. (1998). The shape of a typical boxed
plane partition. *New York Journal of Mathematics*, 4, 137-165.

## See also

[`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md),
[`summary.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/summary.lozenge_tiling.md),
[`plot.lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/plot.lozenge_tiling.md)

## Examples

``` r
plane_partition_count(2, 2, 2)
#> [1] 20
plane_partition_count(3, 3, 3)
#> [1] 980
plane_partition_count(10, 10, 10, log = TRUE)
#> [1] 78.21156
```
