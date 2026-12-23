---
id: m03
titolo: Threshold, growth and division
sottotitolo: Critical micelle concentration and vesicles that multiply
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: base
concetti: critical micelle concentration; fatty acids; phospholipids; vesicle; growth and division of vesicles; protocell
fonti: I. A. Chen, P. Walde, From Self-Assembled Vesicles to Protocells, Cold Spring Harbor Perspectives in Biology 2 (2010) a002170; I. A. Chen, J. W. Szostak, Membrane Growth Can Generate a Transmembrane pH Gradient in Fatty Acid Vesicles, PNAS 101 (2004) 7965-7970; P. Walde, Surfactant Assemblies and Their Various Possible Roles for the Origin(s) of Life, Origins of Life and Evolution of Biospheres 36 (2006) 109-150; J. N. Israelachvili, Intermolecular and Surface Forces, 3rd edition, Academic Press, 2011, chapters 19 and 20; Book of the galaxy, chapter “Membranes and protocells”, sections “Micelles, bilayers and vesicles” and “Growing and dividing without proteins”
---

## The threshold {#soglia}

Amphiphilic molecules in water behave in two different ways, according to the concentration.

Below a certain threshold they stay dissolved one by one. Above it they form aggregates, and the concentration of the free molecules stays constant at the threshold value: everything that is added goes into the aggregates.

The threshold is called the critical micelle concentration, and is abbreviated to cmc.

The behaviour is easily measured, because many properties of the solution change abruptly at the threshold: the surface tension stops falling, the conductivity changes slope, the scattering of light increases.

::: figura libro-aggregazione
{"w":580,"h":305,"items":[{"t":"axes","o":[70,270],"x":[480,"total (mM)"],"y":[250,"concentration (mM)"],"sx":5.6,"sy":5.6,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"]],"yt":[[0,"0"],[20,"20"],[40,"40"]]},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,20],[65,20]],"c":"force2","w":2.4},{"t":"plot","o":[70,270],"sx":5.6,"sy":5.6,"pts":[[0,0],[20,0],[65,45]],"c":"force3","w":2.4},{"t":"text","p":[361.2,140.8],"s":"free monomers","c":"force2","size":12},{"t":"text","p":[375.6,68.4],"s":"in vesicles","c":"force3","size":12,"a":"end"},{"t":"line","p":[182,270,182,79.6],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[188,102],"s":"concentration","c":"muted","size":11,"a":"start"},{"t":"text","p":[188,118],"s":"critical","c":"muted","size":11,"a":"start"}]}
---
Simplified model of aggregation for an amphiphile with a critical concentration of $20\un{mM}$. Up to the threshold the molecules stay free; beyond the threshold the concentration of the monomers stays fixed and the excess enters the vesicles. If the solution is diluted below the threshold, the vesicles dissolve.
:::

## What it depends on {#dipende}

The critical concentration depends above all on the length of the tail, and the dependence is exponential.

| Fatty acid | Carbons | cmc (mmol/L) |
|---|---|---|
| octanoic acid | 8 | 340 |
| decanoic acid | 10 | 43 |
| dodecanoic acid | 12 | 5.4 |
| tetradecanoic acid | 14 | 0.69 |
| hexadecanoic acid | 16 | 0.086 |
| oleic acid | 18, unsaturated | 0.02 |

For every two carbons more the critical concentration is divided by about eight, that is, it falls by a factor of 2.8 per carbon.

The regularity has a thermodynamic explanation. The free energy of transfer of a methylene group from water to the interior of the aggregate is about −3.1 kilojoules per mole, and the ratio between two successive critical concentrations is

$$\frac{\mathrm{cmc}_{n+1}}{\mathrm{cmc}_n} = e^{\Delta G/RT} = e^{-3100/(8.314 \times 298)} = 0.29 ,$$

that is, a reduction to a little less than a third per carbon, in agreement with the table to within twenty per cent.

## Why the length counts so much {#lunghezza}

The practical consequence is large.

A molecule with eight carbons forms aggregates only at concentrations of hundreds of millimoles per litre, which in a natural environment are extremely rare.

A molecule with sixteen carbons forms them at 0.086 millimoles per litre, which are plausible concentrations.

The first vesicle, therefore, required molecules that were long enough, and the question of how they formed is the subject of the chapter on prebiotic synthesis.

## The problem of pH {#ph}

Fatty acids have a complication that phospholipids do not have.

The carboxyl group can be protonated, that is, neutral, or dissociated, that is, negatively charged, and the proportion depends on the pH.

Fatty acid vesicles form only when the two forms are present in similar proportions, because the neutral form and the charged one form a hydrogen bond between them that stabilises the bilayer.

The condition occurs around the pH equal to the apparent pKa, which for fatty acids in an aggregate is between 7 and 9, much higher than the pKa of the isolated molecule, which is 4.8.

| pH | Prevalent form | Aggregate |
|---|---|---|
| below 6 | neutral | oily drops, no vesicles |
| 7 - 9 | mixed | stable vesicles |
| above 10 | charged | micelles |

The pH window is narrow, and it is one of the most severe constraints on the environment in which the first membranes may have formed.

The springs of {{pianeta}} have a pH of between 7.9 and 9.4, that is, right inside the window or at its edge, and this coincidence is the reason why the pools produce vesicles.

## The growth {#crescita}

A vesicle immersed in a solution that contains free amphiphilic molecules incorporates them, and its surface grows.

The rate depends on the difference between the free concentration and the critical one. As long as the solution is above the threshold, the molecules are added.

The interesting point, discovered by Jack Szostak’s group in the early two-thousands, is that growth is competitive.

Two vesicles in the same solution both grow, and a vesicle that contains a polymer inside it grows at the expense of the others.

The mechanism is osmotic: the trapped polymer exerts osmotic pressure, the vesicle swells, the membrane is stretched, and a stretched membrane incorporates molecules faster than a relaxed one.

The result is an elementary form of competition between structures that nobody would call living: the vesicle with more contents grows more, taking material from the others.

::: figura libro-competizione
{"w":600,"h":195,"items":[{"t":"circle","p":[90,95,38],"c":"body"},{"t":"poly","pts":[[128,95],[127.5,100.9],[126.1,106.7],[123.9,112.3],[120.7,117.3],[116.9,121.9],[112.3,125.7],[107.3,128.9],[101.7,131.1],[95.9,132.5],[90,133],[84.1,132.5],[78.3,131.1],[72.7,128.9],[67.7,125.7],[63.1,121.9],[59.3,117.3],[56.1,112.3],[53.9,106.7],[52.5,100.9],[52,95],[52.5,89.1],[53.9,83.3],[56.1,77.7],[59.3,72.7],[63.1,68.1],[67.7,64.3],[72.7,61.1],[78.3,58.9],[84.1,57.5],[90,57],[95.9,57.5],[101.7,58.9],[107.3,61.1],[112.3,64.3],[116.9,68.1],[120.7,72.7],[123.9,77.7],[126.1,83.3],[127.5,89.1]],"c":"force2","w":3,"close":true},{"t":"circle","p":[100.2,117.2,2.6],"c":"force"},{"t":"circle","p":[83.2,106.5,2.6],"c":"force"},{"t":"circle","p":[69,96.4,2.6],"c":"force"},{"t":"circle","p":[69.9,97.6,2.6],"c":"force"},{"t":"circle","p":[88.6,110.1,2.6],"c":"force"},{"t":"circle","p":[83.9,79,2.6],"c":"force"},{"t":"circle","p":[77.9,71.3,2.6],"c":"force"},{"t":"circle","p":[109.4,73.3,2.6],"c":"force"},{"t":"circle","p":[91.4,109.5,2.6],"c":"force"},{"t":"circle","p":[87.8,72.3,2.6],"c":"force"},{"t":"circle","p":[97.4,118.6,2.6],"c":"force"},{"t":"circle","p":[109.2,75.4,2.6],"c":"force"},{"t":"circle","p":[93.5,111,2.6],"c":"force"},{"t":"circle","p":[119.6,96.2,2.6],"c":"force"},{"t":"circle","p":[94.7,120.1,2.6],"c":"force"},{"t":"circle","p":[67.5,89.5,2.6],"c":"force"},{"t":"circle","p":[63.1,90.4,2.6],"c":"force"},{"t":"circle","p":[76.6,85.3,2.6],"c":"force"},{"t":"circle","p":[200,95,38],"c":"body"},{"t":"poly","pts":[[238,95],[237.5,100.9],[236.1,106.7],[233.9,112.3],[230.7,117.3],[226.9,121.9],[222.3,125.7],[217.3,128.9],[211.7,131.1],[205.9,132.5],[200,133],[194.1,132.5],[188.3,131.1],[182.7,128.9],[177.7,125.7],[173.1,121.9],[169.3,117.3],[166.1,112.3],[163.9,106.7],[162.5,100.9],[162,95],[162.5,89.1],[163.9,83.3],[166.1,77.7],[169.3,72.7],[173.1,68.1],[177.7,64.3],[182.7,61.1],[188.3,58.9],[194.1,57.5],[200,57],[205.9,57.5],[211.7,58.9],[217.3,61.1],[222.3,64.3],[226.9,68.1],[230.7,72.7],[233.9,77.7],[236.1,83.3],[237.5,89.1]],"c":"force2","w":3,"close":true},{"t":"text","p":[90,160],"s":"with RNA","c":"ax","size":12},{"t":"text","p":[200,160],"s":"empty","c":"ax","size":12},{"t":"text","p":[90,178],"s":"taut membrane","c":"muted","size":11},{"t":"text","p":[200,178],"s":"relaxed membrane","c":"muted","size":11},{"t":"arrow","p":[255,95,325,95],"c":"ax","w":2,"head":9},{"t":"text","p":[290,80],"s":"fatty acids","c":"muted","size":11},{"t":"text","p":[290,118],"s":"migrate","c":"muted","size":11},{"t":"circle","p":[415,95,46],"c":"body"},{"t":"poly","pts":[[461,95],[460.4,102.2],[458.7,109.2],[456,115.9],[452.2,122],[447.5,127.5],[442,132.2],[435.9,136],[429.2,138.7],[422.2,140.4],[415,141],[407.8,140.4],[400.8,138.7],[394.1,136],[388,132.2],[382.5,127.5],[377.8,122],[374,115.9],[371.3,109.2],[369.6,102.2],[369,95],[369.6,87.8],[371.3,80.8],[374,74.1],[377.8,68],[382.5,62.5],[388,57.8],[394.1,54],[400.8,51.3],[407.8,49.6],[415,49],[422.2,49.6],[429.2,51.3],[435.9,54],[442,57.8],[447.5,62.5],[452.2,68],[456,74.1],[458.7,80.8],[460.4,87.8]],"c":"force2","w":3,"close":true},{"t":"circle","p":[427.9,123.1,2.6],"c":"force"},{"t":"circle","p":[406.4,109.6,2.6],"c":"force"},{"t":"circle","p":[388.3,96.8,2.6],"c":"force"},{"t":"circle","p":[389.5,98.3,2.6],"c":"force"},{"t":"circle","p":[413.3,114.1,2.6],"c":"force"},{"t":"circle","p":[407.3,74.8,2.6],"c":"force"},{"t":"circle","p":[399.7,65,2.6],"c":"force"},{"t":"circle","p":[439.6,67.5,2.6],"c":"force"},{"t":"circle","p":[416.8,113.4,2.6],"c":"force"},{"t":"circle","p":[412.3,66.3,2.6],"c":"force"},{"t":"circle","p":[424.3,124.9,2.6],"c":"force"},{"t":"circle","p":[439.3,70.2,2.6],"c":"force"},{"t":"circle","p":[419.4,115.3,2.6],"c":"force"},{"t":"circle","p":[452.5,96.6,2.6],"c":"force"},{"t":"circle","p":[421,126.8,2.6],"c":"force"},{"t":"circle","p":[386.6,88.1,2.6],"c":"force"},{"t":"circle","p":[381,89.2,2.6],"c":"force"},{"t":"circle","p":[398.1,82.7,2.6],"c":"force"},{"t":"circle","p":[530,95,31],"c":"body"},{"t":"poly","pts":[[561,95],[560.6,99.8],[559.5,104.6],[557.6,109.1],[555.1,113.2],[551.9,116.9],[548.2,120.1],[544.1,122.6],[539.6,124.5],[534.8,125.6],[530,126],[525.2,125.6],[520.4,124.5],[515.9,122.6],[511.8,120.1],[508.1,116.9],[504.9,113.2],[502.4,109.1],[500.5,104.6],[499.4,99.8],[499,95],[499.4,90.2],[500.5,85.4],[502.4,80.9],[504.9,76.8],[508.1,73.1],[511.8,69.9],[515.9,67.4],[520.4,65.5],[525.2,64.4],[530,64],[534.8,64.4],[539.6,65.5],[544.1,67.4],[548.2,69.9],[551.9,73.1],[555.1,76.8],[557.6,80.9],[559.5,85.4],[560.6,90.2]],"c":"force2","w":3,"close":true},{"t":"text","p":[415,160],"s":"grows","c":"ax","size":12},{"t":"text","p":[530,160],"s":"shrinks","c":"ax","size":12}]}
---
Competition between protocells. A vesicle that contains concentrated RNA is swollen by osmotic pressure and has a taut membrane; the fatty acids move from the relaxed vesicles to the taut ones, which grow. A protocell with a genome that is copied faster would accumulate more RNA and would grow at the expense of its neighbours.
:::

## Division {#divisione}

A vesicle that grows becomes unstable and divides, and there are three known mechanisms.

**Division by extrusion.** When the suspension is forced through narrow pores, the large vesicles break into smaller ones. In nature it corresponds to passing through porous rock.

**Division by filament.** A vesicle that grows rapidly stretches into a thin filament, which fragments at the slightest disturbance. The mechanism has been observed in the laboratory and requires a rapid growth of the surface compared with the volume.

**Division by drying and swelling.** Cycles of drying and rehydration fragment the vesicles and form them again, trapping new contents at every cycle.

The third mechanism is the one that the module on the case observes in the pools, because the edge of the terrace dries out and fills at every daily cycle, which here lasts {{dayH|1}} hours.

## What is still missing {#manca}

A vesicle that grows, divides and competes is not a complete protocell, and three things are missing.

**Heredity.** Division distributes the contents at random, so the daughters do not resemble the mother systematically.

**Metabolism.** Growth uses material that is ready in the environment, instead of building it.

**Coupling.** For selection to act, the contents have to influence the growth, and the growth has to replicate the contents. The link exists in one direction alone.

The chapter on the RNA world tackles the three points, and the combination of a vesicle with an internal replicator is the current model of a protocell.

## What happens when different molecules are mixed {#miscele}

Experiments use pure molecules and natural environments contain mixtures, so it is worth knowing what changes.

A mixture of amphiphiles forms aggregates at a critical concentration intermediate between those of the components, and the rule is a harmonic mean weighted by the mole fractions:

$$\frac{1}{\mathrm{cmc}_{\text{mix}}} = \sum_i \frac{x_i}{\mathrm{cmc}_i} .$$

The relation has a counterintuitive consequence: a small fraction of a molecule with a very low critical concentration lowers that of the mixture a very great deal.

With ten per cent of hexadecanoic acid, cmc 0.086 millimoles per litre, in ninety per cent of decanoic acid, cmc 43, one obtains

$$\frac{1}{\mathrm{cmc}} = \frac{0.90}{43} + \frac{0.10}{0.086} = 0.0209 + 1.163 = 1.184 ,$$

that is, a critical concentration of 0.84 millimoles per litre, fifty times lower than that of the prevalent component.

The result explains why natural environments form vesicles at concentrations much lower than those predicted from the main components.

The pools of {{pianeta}} contain fatty acids of eight to sixteen carbons, and the critical concentration measured, 2.1 millimoles per litre, is much lower than that of the most abundant components, which have ten or twelve carbons.

## The additives that stabilise {#additivi}

Some molecules improve fatty acid membranes without forming any of their own, and their role has been studied because they might have made the passage to modern membranes easier.

**Fatty alcohols.** A chain identical to that of the fatty acid with an alcohol group in place of the carboxyl. Mixed in the ratio of one to two, they widen the pH window and lower the permeability to ions by a factor of ten.

**Glycerol monoesters.** A single tail bonded to glycerol, that is, a phospholipid with one tail and no phosphate. They make vesicles stable even in the presence of magnesium up to 10 millimoles per litre.

**Polycyclic hydrocarbons.** Rigid molecules that insert themselves between the tails, like cholesterol in animal membranes. They reduce permeability and fluidity together.

| Additive | Effect on the pH window | Effect on the permeability to ions | Tolerance of magnesium |
|---|---|---|---|
| none | 7.0 - 9.0 | reference | 2 mmol/L |
| fatty alcohol, 33% | 6.0 - 10.5 | ÷10 | 4 mmol/L |
| monoester, 25% | 6.5 - 10.0 | ÷4 | 10 mmol/L |
| polycyclic, 10% | unchanged | ÷6 | unchanged |

The row of the monoester is the one the notebook of boundaries considers most interesting, because those molecules form spontaneously from the reaction between a fatty acid and glycerol in the dry phase of a drying cycle.

The cycle of the spring, therefore, produces by itself the additives that make its own vesicles better, and this is an elementary form of progressive improvement that requires nothing living.

## The life cycle of a vesicle in the laboratory {#ciclo}

Marisol Ocampo’s department follows vesicles from their formation to their disappearance, and the cycle observed has five phases, with measured characteristic times.

| Phase | Characteristic time | What happens |
|---|---|---|
| nucleation | milliseconds | unstable aggregates form |
| growth | seconds | the aggregates incorporate free molecules |
| closing | seconds | the sheets close into vesicles |
| ripening | minutes-hours | the small vesicles merge, the distribution widens |
| decay | hours-days | loss of the contents, fusion, hydrolysis |

The ripening phase deserves attention because nobody expects it.

A freshly prepared suspension contains small, numerous vesicles; after a few hours it contains large, less numerous vesicles, with the same overall mass.

The phenomenon is called Ostwald ripening and has the same cause in many systems: small structures have a greater curvature, and so a greater solubility of the molecules that make them up, and they dissolve, feeding the large ones.

The rate of the process depends on the concentration of free molecules, which for fatty acids is high, so the ripening is quick: a suspension doubles its mean radius in about four hours.

For phospholipids, whose free concentration is millions of times lower, the ripening requires months, and the suspensions stay stable.

## The link with the natural cycle {#naturale}

Ripening is a problem for experiments and an advantage for the natural cycle of the pools.

In a pool that is drying out, ripening takes the vesicles towards larger sizes, and so towards larger internal volumes, before the drying fuses them into lamellar layers.

When the pool fills, the fragments of the layers form small vesicles, and the cycle begins again.

The result is an oscillation between two states, small and numerous after rehydration, large and few before drying, with a period equal to the local day of {{dayH|1}} hours.

Anselm Weiss has measured the oscillation for six consecutive cycles, and the mean radius varies between 0.8 and 3.4 micrometres with a regularity that the notebook of boundaries calls surprising for a system without regulation.

## Questions {#esercizi}

::: esercizio The threshold [base]
What happens when amphiphilic molecules are added to a solution that is already above the critical concentration?
>>> soluzione
The concentration of the free molecules stays constant at the threshold value, and everything that is added ends up in the aggregates.
:::

::: esercizio The factor per carbon [avanzato]
Why does the critical concentration fall to about a third for every carbon added?
>>> soluzione
Because the free energy of transfer of a methylene group from water to the aggregate is about −3.1 kJ/mol, and the ratio between successive critical concentrations is $e^{\Delta G/RT} = 0.29$.
:::

::: esercizio The pH window [avanzato]
Why do fatty acid vesicles exist only in a narrow interval of pH?
>>> soluzione
Because they require similar proportions of the neutral form and of the charged one, which form a stabilising hydrogen bond between them. Below the apparent pKa the neutral form prevails and drops are formed; above it the charged one prevails and micelles are formed.
:::

::: esercizio Osmotic competition [avanzato]
Why does a vesicle with a polymer inside grow at the expense of the others?
>>> soluzione
Because the polymer exerts osmotic pressure, the vesicle swells and the membrane is stretched. A stretched membrane incorporates amphiphilic molecules faster, so it takes material from the relaxed vesicles.
:::
