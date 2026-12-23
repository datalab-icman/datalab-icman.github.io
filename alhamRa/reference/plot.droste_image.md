# Plot a Droste image

Plot a Droste image

## Usage

``` r
# S3 method for class 'droste_image'
plot(x, ...)
```

## Arguments

- x:

  An object of class `droste_image`.

- ...:

  Ignored.

## Value

The `grob` drawn, invisibly.

## See also

[`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md),
[`print.droste_image()`](https://robustecologies.github.io/alhamRa/reference/print.droste_image.md)

## Examples

``` r
plot(droste(array(runif(3 * 40 * 40), c(40, 40, 3)), width = 60, height = 60))

```
