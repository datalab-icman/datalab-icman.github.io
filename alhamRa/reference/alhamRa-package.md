# alhamRa: Penrose tilings, symmetry groups and Islamic geometric ornament

Constructs the geometric objects behind mathematical ornament, as a
homage to the Nasrid palaces of the Alhambra in Granada. Every generator
returns an object of class `tiling` (a set of polygons) or `ornament` (a
set of strands), each equipped with `print`, `summary` and `plot`
methods, so a Penrose tiling, a wallpaper pattern and a hyperbolic
tessellation are coloured, combined, exported and decorated with star
patterns through the same functions.

## Options

- `alhamRa.draw`:

  Logical, default `TRUE`. Every `plot` method draws its figure and
  returns the `ggplot` object invisibly. With
  `options(alhamRa.draw = FALSE)` the methods build the figures without
  drawing them, so that several can be composed, for example with
  patchwork.

- `alhamRa.threads`:

  Integer, default 2. Number of OpenMP threads of the structure factor
  in
  [`diffraction()`](https://robustecologies.github.io/alhamRa/reference/diffraction.md)
  and of
  [`newton_basins()`](https://robustecologies.github.io/alhamRa/reference/newton_basins.md).

## See also

Useful links:

- <https://github.com/robustecologies/alhamRa>

- <https://robustecologies.github.io/alhamRa>

- Report bugs at <https://github.com/robustecologies/alhamRa/issues>

## Author

**Maintainer**: Pablo Almaraz <pablo.almaraz@csic.es>
([ORCID](https://orcid.org/0000-0003-1416-2695))

Authors:

- Pablo Almaraz <pablo.almaraz@csic.es>
  ([ORCID](https://orcid.org/0000-0003-1416-2695))
