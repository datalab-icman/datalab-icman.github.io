# alhamRa

[![R: ≥
4.1.0](https://img.shields.io/badge/R-%E2%89%A5%204.1.0-276DC3?logo=r&logoColor=white)](https://www.r-project.org/)
[![C++](https://img.shields.io/badge/C%2B%2B-00599C?logo=cplusplus&logoColor=white)](https://isocpp.org/)
[![Rcpp: R and C++
interface](https://img.shields.io/badge/Rcpp-R%20and%20C%2B%2B%20interface-3E6E9E)](https://CRAN.R-project.org/package=Rcpp)
[![OpenMP: shared-memory
parallel](https://img.shields.io/badge/OpenMP-shared--memory%20parallel-00838F)](https://www.openmp.org/)

[![lifecycle:
experimental](https://img.shields.io/badge/lifecycle-experimental-FE7D37)](https://lifecycle.r-lib.org/articles/stages.html#experimental)
[![exported functions:
94](https://img.shields.io/badge/exported%20functions-94-A52C60?labelColor=2a1766)](https://robustecologies.github.io/alhamRa/reference/index.html)
[![S3 methods:
133](https://img.shields.io/badge/S3%20methods-133-5b3fb0?labelColor=2a1766)](https://robustecologies.github.io/alhamRa/reference/index.html)
[![help topics:
208](https://img.shields.io/badge/help%20topics-208-c24d10?labelColor=2a1766)](https://robustecologies.github.io/alhamRa/reference/index.html)
[![vignettes:
20](https://img.shields.io/badge/vignettes-20-FB9E07?labelColor=2a1766)](https://robustecologies.github.io/alhamRa/articles/index.html)
[![docs:
pkgdown](https://img.shields.io/badge/docs-pkgdown-1F6E8C?labelColor=2a1766)](https://robustecologies.github.io/alhamRa)
[![theme:
RElabSkins](https://img.shields.io/badge/theme-RElabSkins-EE6A24?labelColor=2a1766)](https://robustecologies.github.io/RElabSkins/)

  

## Penrose tilings, symmetry groups and Islamic geometric ornament

![Panorama of the Alhambra from the north, with Sierra Nevada
behind](reference/figures/alhambra_panorama.jpg)

**alhamRa** constructs the geometric objects behind mathematical
ornament, as a homage to the Nasrid palaces of the Alhambra in Granada.
Its 94 exported functions build aperiodic tilings by substitution, by de
Bruijn’s multigrid duality and by cut-and-project sets, with their
diffraction; the rosette, frieze and wallpaper groups, and the detection
of the group of a pattern; Islamic star patterns by Hankin’s method,
girih tiles and interlaced strapwork; the single-tile mosaics of the
Nasrid palaces; the 81 isohedral tiling types and the mathematics of
Escher’s art; and hyperbolic, spherical and chaotic ornament. The heavy
computations run in C++; the objects have
[`print()`](https://rdrr.io/r/base/print.html),
[`summary()`](https://rdrr.io/r/base/summary.html) and
[`plot()`](https://rdrr.io/r/graphics/plot.default.html) methods, and
every plot except the raster of a Droste image is a ggplot2 object. The
19 articles of the [website](https://robustecologies.github.io/alhamRa)
give the mathematics of each family, its validation against closed forms
and published values, and the history of the Alhambra and the Nasrids.

  

## Installation

Install the development version from GitHub. A C++ compiler is needed.

``` r
# install.packages("remotes")
remotes::install_github("robustecologies/alhamRa")
```

  

## Example

The chunk below builds four objects, one from each of four families, and
draws them side by side: a Penrose rhomb tiling after seven
substitutions, the pajarita of the Nasrid palaces in its historical
colouring, the eight-pointed stars that Hankin’s method draws on the
truncated square tiling, as interlaced strapwork, and the hyperbolic
tiling \\\\6, 4\\\\ in the Poincaré disc.

``` r
library(alhamRa)
p3 <- penrose_tiling("P3", generations = 7, radius = 1)
pajarita <- nasrid_mosaic("pajarita", window = 3, colouring = "historical")
stars <- hankin(archimedean_tiling("4.8.8", window = 4), angle = 67.5)
disc <- hyperbolic_tiling(6, 4)
patchwork::wrap_plots(plot(p3), plot(pajarita),
                      plot(interlace(stars), regions = TRUE, palette = "embajadores"),
                      plot(disc), nrow = 1)
```

![Four square panels: a Penrose rhomb tiling in blue and gold, blue and
white pajarita tiles, gold eight-pointed interlaced stars on dark blue,
and a hyperbolic tiling of hexagons in blue and gold inside a
disc](reference/figures/README-showcase-1.png)

Every object reports its invariants through
[`summary()`](https://rdrr.io/r/base/summary.html), and the group of a
pattern is found by
[`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md):
the white and blue colouring of the pajarita lowers the group \\p6\\ of
its outlines to \\p3\\.

``` r
identify_symmetry(nasrid_mosaic("pajarita", window = 9, colouring = "historical"), colour = TRUE)
#> ℹ Wallpaper group p3 (orbifold 333) of the 2-coloured tiling (outlines p6, index 2)
#>   Route: isohedral
#>   Maximal rotation order: 3
#>   Point group order: 3 (rotations only)
#>   Lattice basis:  0.0+1.732i, -1.5-0.866i
```

  

## Contents of the package

| Family                  | Main functions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|:------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Aperiodic order         | [`penrose_tiling()`](https://robustecologies.github.io/alhamRa/reference/penrose_tiling.md), [`substitution_tiling()`](https://robustecologies.github.io/alhamRa/reference/substitution_tiling.md), [`substitution_rules()`](https://robustecologies.github.io/alhamRa/reference/substitution_rules.md), [`hat_tiling()`](https://robustecologies.github.io/alhamRa/reference/hat_tiling.md), [`spectre_tiling()`](https://robustecologies.github.io/alhamRa/reference/spectre_tiling.md), [`ammann_beenker_tiling()`](https://robustecologies.github.io/alhamRa/reference/ammann_beenker_tiling.md), [`multigrid_tiling()`](https://robustecologies.github.io/alhamRa/reference/multigrid_tiling.md), [`cut_project()`](https://robustecologies.github.io/alhamRa/reference/cut_project.md), [`bragg_peaks()`](https://robustecologies.github.io/alhamRa/reference/bragg_peaks.md), [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md) |
| Plane symmetry          | [`rosette_group()`](https://robustecologies.github.io/alhamRa/reference/rosette_group.md), [`frieze_group()`](https://robustecologies.github.io/alhamRa/reference/frieze_group.md), [`wallpaper_group()`](https://robustecologies.github.io/alhamRa/reference/wallpaper_group.md), [`plane_groups()`](https://robustecologies.github.io/alhamRa/reference/plane_groups.md), [`identify_symmetry()`](https://robustecologies.github.io/alhamRa/reference/identify_symmetry.md), [`symmetrize()`](https://robustecologies.github.io/alhamRa/reference/symmetrize.md), [`classify_isometry()`](https://robustecologies.github.io/alhamRa/reference/classify_isometry.md)                                                                                                                                                                                                                                                                                                      |
| Islamic ornament        | [`hankin()`](https://robustecologies.github.io/alhamRa/reference/hankin.md), [`star_regions()`](https://robustecologies.github.io/alhamRa/reference/star_regions.md), [`interlace()`](https://robustecologies.github.io/alhamRa/reference/interlace.md), [`girih_tiles()`](https://robustecologies.github.io/alhamRa/reference/girih_tiles.md), [`girih_pattern()`](https://robustecologies.github.io/alhamRa/reference/girih_pattern.md), [`girih_subdivide()`](https://robustecologies.github.io/alhamRa/reference/girih_subdivide.md), [`nasrid_types()`](https://robustecologies.github.io/alhamRa/reference/nasrid_types.md), [`nasrid_atlas()`](https://robustecologies.github.io/alhamRa/reference/nasrid_atlas.md), [`nasrid_mosaic()`](https://robustecologies.github.io/alhamRa/reference/nasrid_mosaic.md)                                                                                                                                                      |
| Tilings and colourings  | [`archimedean_tiling()`](https://robustecologies.github.io/alhamRa/reference/archimedean_tiling.md), [`laves_tiling()`](https://robustecologies.github.io/alhamRa/reference/laves_tiling.md), [`isohedral_tiling()`](https://robustecologies.github.io/alhamRa/reference/isohedral_tiling.md), [`two_colourings()`](https://robustecologies.github.io/alhamRa/reference/two_colourings.md), [`colour_permutations()`](https://robustecologies.github.io/alhamRa/reference/colour_permutations.md), [`clip_tiling()`](https://robustecologies.github.io/alhamRa/reference/clip_tiling.md), [`transform_tiling()`](https://robustecologies.github.io/alhamRa/reference/transform_tiling.md)                                                                                                                                                                                                                                                                                  |
| Escher’s mathematics    | [`escher_tiling()`](https://robustecologies.github.io/alhamRa/reference/escher_tiling.md), [`escherize()`](https://robustecologies.github.io/alhamRa/reference/escherize.md), [`escher_metamorphosis()`](https://robustecologies.github.io/alhamRa/reference/escher_metamorphosis.md), [`conformal_tiling()`](https://robustecologies.github.io/alhamRa/reference/conformal_tiling.md), [`droste()`](https://robustecologies.github.io/alhamRa/reference/droste.md), [`lozenge_tiling()`](https://robustecologies.github.io/alhamRa/reference/lozenge_tiling.md)                                                                                                                                                                                                                                                                                                                                                                                                           |
| Non-Euclidean ornament  | [`hyperbolic_tiling()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_tiling.md), [`hyperbolic_model()`](https://robustecologies.github.io/alhamRa/reference/hyperbolic_model.md), [`circle_limit_tiling()`](https://robustecologies.github.io/alhamRa/reference/circle_limit_tiling.md), [`spherical_tiling()`](https://robustecologies.github.io/alhamRa/reference/spherical_tiling.md), [`polyhedron()`](https://robustecologies.github.io/alhamRa/reference/polyhedron.md), [`polyhedra()`](https://robustecologies.github.io/alhamRa/reference/polyhedra.md)                                                                                                                                                                                                                                                                                                                                                                                         |
| Dynamics and inversion  | [`symmetric_icon()`](https://robustecologies.github.io/alhamRa/reference/symmetric_icon.md), [`symmetric_quilt()`](https://robustecologies.github.io/alhamRa/reference/symmetric_quilt.md), [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md), [`apollonian_gasket()`](https://robustecologies.github.io/alhamRa/reference/apollonian_gasket.md), [`schottky_group()`](https://robustecologies.github.io/alhamRa/reference/schottky_group.md), [`kleinian_group()`](https://robustecologies.github.io/alhamRa/reference/kleinian_group.md)                                                                                                                                                                                                                                                                                                                                                                                         |
| Tiles, knots and curves | [`truchet_tiling()`](https://robustecologies.github.io/alhamRa/reference/truchet_tiling.md), [`celtic_knot()`](https://robustecologies.github.io/alhamRa/reference/celtic_knot.md), [`phyllotaxis()`](https://robustecologies.github.io/alhamRa/reference/phyllotaxis.md), [`rose_curve()`](https://robustecologies.github.io/alhamRa/reference/rose_curve.md), [`trochoid()`](https://robustecologies.github.io/alhamRa/reference/trochoid.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Palettes                | [`alhambra_palette()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palette.md), [`alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/alhambra_palettes.md), [`show_alhambra_palettes()`](https://robustecologies.github.io/alhamRa/reference/show_alhambra_palettes.md), [`scale_fill_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md), [`scale_colour_alhambra()`](https://robustecologies.github.io/alhamRa/reference/scale_alhambra.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Rendering and export    | [`render_art()`](https://robustecologies.github.io/alhamRa/reference/render_art.md), [`animate_tiling()`](https://robustecologies.github.io/alhamRa/reference/animate_tiling.md), [`write_svg()`](https://robustecologies.github.io/alhamRa/reference/write_svg.md), [`write_stl()`](https://robustecologies.github.io/alhamRa/reference/write_stl.md), [`as_sf()`](https://robustecologies.github.io/alhamRa/reference/as_sf.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

The thirty palettes are inspired by the monument and share their values
with the [koloRo](https://robustecologies.github.io/koloRo) package;
they are a choice of colours for drawing and not measurements of the
pigments of the Alhambra. The interactive application
[`shinyAlhamRa()`](https://robustecologies.github.io/alhamRa/reference/shinyAlhamRa.md)
exposes the constructors with their parameters.

  

## Images

The panorama of the Alhambra is a photograph by the author, taken on 31
December 2025. The historical plans and engravings shown in the article
on the Alhambra and the Nasrids are in the public domain, and their
sources are given in that article.

  

## Citation

If you use **alhamRa** in published work, please cite it as:

Almaraz P (2026). *alhamRa: Penrose Tilings, Symmetry Groups and Islamic
Geometric Ornament*. R package version 0.1.0,
<https://github.com/robustecologies/alhamRa>.

``` bibtex
@Manual{,
  title = {alhamRa: Penrose Tilings, Symmetry Groups and Islamic Geometric Ornament},
  author = {Pablo Almaraz},
  year = {2026},
  note = {R package version 0.1.0},
  url = {https://github.com/robustecologies/alhamRa},
}
```

  

## License

**alhamRa** is free software released under the GNU General Public
License, version 3 or any later version (`GPL (>= 3)`). The full text is
in [LICENSE.md](https://robustecologies.github.io/alhamRa/LICENSE.md).

  

## Disclaimer

This package is the original creation of the author in all conceptual,
theoretical, and design aspects. Implementation was assisted by
Anthropic’s Claude Code (Opus 5.5/Fable 5.1) and OpenAI’s Codex
(GPT-6.1sol, GPT-Astra 6) to streamline package development. All
original ideas, creativity, and scientific contributions belong to the
author, who maintains full responsibility for the package’s correctness
and reliability. While all code has been thoroughly reviewed and tested,
users are encouraged to report any issues through the package’s [issue
tracker](https://github.com/robustecologies/alhamRa/issues).
