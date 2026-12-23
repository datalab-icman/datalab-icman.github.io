# Interactive application of alhamRa

Opens a dashboard over the main constructors of the package: Penrose,
substitution and multigrid tilings; wallpaper groups and symmetry
detection; star patterns, interlace and Nasrid mosaics; isohedral,
hyperbolic and spherical tilings; symmetric icons and Newton basins;
Apollonian packings and Schottky groups; Truchet tilings, phyllotaxis
and roulettes.

## Usage

``` r
shinyAlhamRa(launch.browser = TRUE, port = NULL)
```

## Arguments

- launch.browser:

  Logical. Passed to
  [`shiny::runApp()`](https://rdrr.io/pkg/shiny/man/runApp.html). With
  `TRUE`, the default, the dashboard opens in the system browser; with
  `FALSE` it is served without opening one, as a remote or headless
  session needs.

- port:

  Integer or `NULL`. The port of the server; `NULL` lets Shiny choose
  one.

## Value

Called for its side effect, the running application; returns `NULL`
invisibly when the application stops.

## Details

Every computational tab has the same six parts: controls with a compute
button, the figure, the result printed by
[`print()`](https://rdrr.io/r/base/print.html) or
[`summary()`](https://rdrr.io/r/base/summary.html), an accuracy block
that compares a computed quantity with its closed form or tabulated
value and lists the checks that the summary reports, the call that
reproduces the tab, and an explanation with the mathematics. The button
"Script" downloads that call as an R script, and the tab
"Reproducibility" collects every call of the session in order.

The tabs compute on opening with their default controls. A computation
that stops with an error shows the message in place of the figure.

The application needs the packages shiny and shinydashboard, which are
suggested and not imported.

## References

Grünbaum, B. and Shephard, G. C. (1987). *Tilings and Patterns*. W. H.
Freeman, New York. ISBN 978-0-7167-1193-3.

Conway, J. H., Burgiel, H. and Goodman-Strauss, C. (2008). *The
Symmetries of Things*. A K Peters, Wellesley. ISBN 978-1-56881-220-5.

## See also

[`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md),
[`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md),
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md),
[`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md),
[`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md),
[`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md)

## Examples

``` r
if (interactive()) {
  shinyAlhamRa()
}
```
