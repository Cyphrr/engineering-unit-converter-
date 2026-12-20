# Engineering Unit Converter

A lightweight, responsive browser-based converter for common engineering measurements. Built with plain HTML, CSS and JavaScript; no installation or build tools are required.

## Features

- 11 measurement categories: length, area, volume, mass, force, pressure, energy, power, torque, speed and temperature.
- Live conversion as values or units change.
- Swap source and target units.
- Quick-reference conversion shortcuts.
- Responsive layout for desktop and mobile.
- Runs locally in a browser; no account or server required.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.

## Project structure

```text
engineering-unit-converter/
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## Conversion notes

Linear units are converted through a common base unit using standard conversion factors. Temperature uses dedicated formulas for Celsius, Fahrenheit and kelvin. Horsepower refers to mechanical horsepower; gallons refer to US liquid gallons.

This tool is intended for learning and everyday reference. Verify safety-critical or regulated engineering calculations against authoritative standards and project specifications.

## Contributing

Issues and pull requests are welcome. Please include the conversion category, units, test values and expected result when reporting a conversion issue.

## Licence

Released under the MIT Licence. See `LICENSE`.
