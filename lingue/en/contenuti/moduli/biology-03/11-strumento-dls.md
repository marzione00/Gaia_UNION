---
id: m11
titolo: Measuring vesicles that cannot be seen
sottotitolo: Dynamic light scattering and the ways it deceives
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: vesicle; liposome; micelle; critical micelle concentration; bilayer
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapter 34; I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; A. D. Bangham, M. M. Standish, J. C. Watkins, Diffusion of Univalent Ions across the Lamellae of Swollen Phospholipids, Journal of Molecular Biology 13 (1965) 238-252; Book of the galaxy, chapter “Membranes and protocells”, section “Micelles, bilayers and vesicles”
---

## The problem {#problema}

Vesicles have diameters between fifty nanometres and twenty micrometres, so most of them lie below the limit of the optical microscope.

A method is needed that measures sizes without seeing them, and the one the station uses exploits Brownian motion.

## The principle {#principio}

A particle suspended in a liquid moves by thermal agitation, with a diffusion coefficient given by the Stokes-Einstein relation:

$$D = \frac{k_B T}{6\pi\eta r} .$$

Small particles move fast, large ones slowly.

When the suspension is lit with a laser beam, the light scattered by the particles interferes, and the intensity at one point fluctuates as the particles move.

The rate of the fluctuations measures the diffusion coefficient, and from this one obtains the radius.

The instrument records the intensity every microsecond and calculates its autocorrelation function, which decays with a characteristic time

$$\tau = \frac{1}{Dq^2} , \qquad q = \frac{4\pi n}{\lambda}\sin\frac{\theta}{2} ,$$

with $n$ the refractive index of the medium, $\lambda$ the wavelength of the laser and $\theta$ the angle of observation.

## A numerical example {#esempio}

The station’s instrument uses a laser at 633 nanometres and observes at ninety degrees, in water at twenty-five degrees.

The scattering vector is

$$q = \frac{4\pi \times 1.33}{633\times10^{-9}} \sin 45° = 1.87\times10^{7} \ \text{m}^{-1} .$$

For a vesicle 100 nanometres in diameter, the diffusion coefficient is

$$D = \frac{1.38\times10^{-23} \times 298}{6\pi \times 8.9\times10^{-4} \times 5.0\times10^{-8}} = 4.9\times10^{-12} \ \text{m}^2/\text{s} ,$$

and the decorrelation time

$$\tau = \frac{1}{4.9\times10^{-12} \times (1.87\times10^{7})^2} = 5.8\times10^{-4} \ \text{s} ,$$

that is, a little less than a millisecond.

For a vesicle of one micrometre the time rises to 5.8 milliseconds, that is, ten times as much, because the diffusion coefficient is ten times smaller.

## The three deceptions {#inganni}

The notebook of boundaries lists three ways in which the instrument misleads, and the station meets them all.

**The intensity weighs by the sixth power.** The light scattered by a particle that is small compared with the wavelength is proportional to the radius raised to the sixth. A single vesicle of one micrometre scatters as much as a million vesicles of a hundred nanometres, so a trace of large aggregates dominates the measurement.

**The distribution is deduced.** The instrument measures a decay curve and obtains the size distribution from it with an ill-conditioned mathematical inversion. Two different distributions can give almost equal curves.

**The result is a hydrodynamic radius.** The instrument measures the radius of a sphere that would diffuse in the same way, so for a non-spherical vesicle the value is an average of uncertain meaning.

## How the station defends itself {#difende}

Three measures, which Jun-ho Pak introduced after the third inconsistent result.

**Filter first.** The suspension passes through a 5-micrometre filter, which eliminates the large aggregates without touching most of the vesicles.

**Compare with the count.** One sample in five is also observed under the microscope with staining, and the mean size under the microscope is compared with that of the instrument.

**Report the polydispersity.** The instrument supplies a polydispersity index, and a value above 0.3 indicates a distribution too wide for the mean radius to have a meaning.

The table gives a series of measurements with the three checks applied.

| Sample | Radius from the instrument (nm) | Polydispersity index | Radius under the microscope (nm) |
|---|---|---|---|
| laboratory vesicles, extruded | 102 | 0.08 | n/a, below the limit |
| pool of the second terrace | 1,540 | 0.42 | 1,400 |
| side pool | 2,800 | 0.51 | 2,650 |
| filtered suspension | 680 | 0.19 | 710 |

The rows with high polydispersity are those in which the microscope is of use, because the vesicles are large enough to be seen; in the first row the microscope is useless and the instrument is reliable.

The two methods complete each other, and the notebook prescribes using them together.

## The station’s second instrument {#secondo}

Beside dynamic light scattering, the station uses an impedance counter, which counts and measures the particles one by one.

The principle is simple. The suspension is made to pass through a hole of fifty micrometres, across which a potential difference is applied.

Every particle that passes through the hole increases its electrical resistance, because it takes up volume that the electrolyte no longer occupies, and it produces a voltage pulse.

The amplitude of the pulse is proportional to the volume of the particle, and so to the cube of the radius, and the number of pulses gives the concentration.

| Characteristic | Dynamic light scattering | Impedance counter |
|---|---|---|
| interval of sizes | 1 nm - 5 μm | 1 - 30 μm |
| quantity measured | hydrodynamic radius | volume |
| counts the particles | no | yes |
| weight of the large ones | radius to the sixth | volume, that is, radius cubed |
| time of a measurement | 2 minutes | 1 minute |
| sample required | 1 mL | 10 mL in electrolyte |

The row of the weight is the one that makes the two instruments complementary: the counter overestimates the large particles much less, so on a wide distribution it gives a more representative mean.

The row of the interval shows the limit: below a micrometre the counter is blind, because the pulse is lost in the noise.

## How the station combines the two {#combina}

The procedure has three steps, which Jun-ho Pak worked out after the episode of the inconsistent results.

**First.** One measures with the counter, which gives the number of particles above a micrometre and their distribution in volume.

**Second.** One filters at one micrometre and measures the filtrate with light scattering, which gives the distribution below that threshold without being disturbed by the large ones.

**Third.** One combines the two distributions, weighting them with their respective counts.

The result is a complete distribution from ten nanometres to thirty micrometres, which neither of the two instruments would supply by itself.

For the vesicles of the second terrace the combined distribution shows two maxima: one at 0.2 micrometres, with ninety-three per cent of the particles, and one at 3.1 micrometres, with the rest.

The second maximum, however, contains ninety-nine per cent of the total volume, because the large particles weigh with the cube of the radius.

The notebook of boundaries gives the moral: according to whether one counts the particles or weighs the volume, the same suspension seems to be made of small vesicles or of large ones, and the question decides which answer is right.

## Questions {#esercizi}

::: esercizio The principle [base]
How does the instrument manage to measure the size without seeing the particles?
>>> soluzione
It measures the rate of the fluctuations of the scattered light, which depends on the diffusion coefficient of the particles, linked to the radius by the Stokes-Einstein relation.
:::

::: esercizio The sixth power [avanzato]
Why does a trace of large aggregates dominate the measurement?
>>> soluzione
Because the intensity scattered by a particle that is small compared with the wavelength is proportional to the radius raised to the sixth. A particle ten times larger scatters a million times more.
:::

::: esercizio The decorrelation time [avanzato]
Calculate the decorrelation time for a vesicle 100 nm in diameter, with $q = 1.87\times10^{7}$ m⁻¹.
>>> soluzione
$D = k_BT/(6\pi\eta r) = 1.38\times10^{-23} \times 298/(6\pi \times 8.9\times10^{-4} \times 5.0\times10^{-8}) = 4.9\times10^{-12}$ m²/s; $\tau = 1/(Dq^2) = 1/(4.9\times10^{-12} \times 3.50\times10^{14}) = 5.8\times10^{-4}$ seconds.
:::

::: esercizio The two methods [medio]
Why does the station use the instrument and the microscope together?
>>> soluzione
Because the instrument is reliable on small vesicles, which the microscope does not resolve, and unreliable on wide distributions, where the microscope instead measures directly.
:::
