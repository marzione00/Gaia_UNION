---
id: m13
titolo: The silence of the outpost
sottotitolo: A case study at the abandoned outpost near the pole, closed after an accident that happened during a long interruption of communications, and a comparison of the four solutions that the flight controller weighs up for reopening it
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: synchronous orbit; low orbits; elliptic, parabolic and hyperbolic orbits; Kepler's third law; orbital period; perturbations and the three-body problem
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Artificial satellites and space missions”; A. C. Clarke, “Extra-Terrestrial Relays”, Wireless World, October 1945; the case is invented
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-th: acos(R/rs)*180/pi
c-el: atan((cos(75*pi/180)-R/rs)/sin(75*pi/180))*180/pi
c-dl: 2*(rs-R)/299792
c-tm: dayH/2
c-am: rs*0.5^(2/3)
c-rp: R+500
c-ra: 2*am-rp
c-ha: ra-R
c-ee: (ra-rp)/(ra+rp)
c-fn: 100*(1-(acos(ee)-ee*sqrt(1-ee^2))/pi)
c-ds: 2*sqrt(2*R*1000*50)/1000
c-nt: 8000/ds
c-t8: 2*pi*sqrt(((R+800)*1000)^3/(g*(R*1000)^2))/60
---
## The case {#caso}

The Valo outpost stands far to the north, around the seventy-fifth parallel, in a hollow of dark rock where the layers of ice beneath the surface promised water for the base. It was built in the founding years: three living modules, a store, a drill and an aerial. Today it is abandoned. The modules are sealed, the drill is still, and the aerial still points south, towards a point of the sky just above the ridge of the hollow.

The outpost was closed after an accident. During a meteorite shower, a fragment pierced the store and slightly injured one of the four technicians. The wound was treated on the spot, and nobody was in serious danger; but for seven hours the outpost remained without contact with {{colonia}}, and nobody at the base knew what had happened. The report of the commission of inquiry concluded that the outpost had been built in a place where communications were interrupted for a large part of every day, and recommended closing it until the problem was solved.

Now the base needs the water of Valo again, and Sigrid Holm, flight controller, has been given the task of finding a solution.

## Why the outpost remained silent {#silenzio}

In the founding years the base communicated with distant regions through a single satellite in synchronous orbit, at about {{rs|0}} km from the centre of the planet, still in the sky above a point of the equator. A satellite so high up sees a very wide cap of the planet: the angle between the point below the satellite and the satellite’s horizon, measured from the centre, is

$$\theta = \arccos\frac{R}{r_s} \approx {{th|1}}°.$$

At the edges of this cap, however, the satellite is seen skimming the horizon. From the outpost, at a latitude of 75 degrees and at the same longitude as the satellite, its elevation above the horizon is obtained with a little trigonometry:

$$\tan e = \frac{\cos\varphi - R/r_s}{\sin\varphi},$$

which for $\varphi = 75°$ gives $e \approx {{el|1}}°$. The ridge of the hollow, seen from the aerial, rises by almost ten degrees. From Valo, the synchronous satellite was behind the rock.

Communications therefore passed through a small satellite at a height of 100 km on a polar orbit, which entered the sky of the outpost a few times a day and stayed there for a few minutes. For the rest of the time the outpost was mute. On the day of the accident, the fragment struck shortly after a passage of the satellite, and the next one came seven hours later.

## Four solutions {#soluzioni}

Sigrid puts four proposals on the table, and does the calculations for each of them.

**A second synchronous satellite.** It is the simplest solution to build, and the least useful. All the synchronous satellites that are still in the sky are above the equator, and from Valo they are all seen low on the horizon. In October 1945 the writer Arthur C. Clarke proposed, in an article for a radio engineering magazine, three synchronous stations 120 degrees apart to connect the whole Earth; from stations of that kind, however, the polar regions are always seen low on the horizon, or remain hidden.

**A chain of relays on the ground.** The radio waves used for communications travel in a straight line, and the curvature of the surface hides one aerial from another. Two towers 50 metres tall see each other up to a distance of about {{ds|0}} km. Valo is about 8000 km from {{colonia}}, which stands near the equator, and about {{nt|0}} towers would be needed, each with its own power plant, scattered over ground struck by meteorites. The solution is safe as long as all the towers work, and it is interrupted at the first failure.

**A constellation of low satellites.** Satellites on polar orbits at a height of 800 km, with a period of about {{t8|0}} minutes, pass above the pole at every turn. Each of them stays in view for about ten minutes, and for a continuous link several are needed, distributed over several orbital planes. The solution has an advantage: the reduced distance makes the signal strong and the delay small. It also has a cost: every satellite has to be launched, and the low height exposes it to the fragments of meteorites that build up around the planet.

**Two satellites on highly elliptical orbits.** It is the solution that the Earth adopted in 1965 with the Soviet Molniya satellites, to serve the northern regions of the Soviet Union, poorly served by synchronous satellites. A satellite on a very elongated orbit moves quickly near the pericentre and slowly near the apocentre, by Kepler’s second law. If the apocentre is above the northern hemisphere, the satellite spends almost all its time up there, high in the sky of the polar regions.

## The calculations for the elliptical orbit {#conti}

Sigrid chooses a period equal to half the planet’s day, {{tm|2}} hours, so that the track of the satellite repeats itself identically every day. By Kepler’s third law, the semi-major axis is the synchronous radius multiplied by $(1/2)^{2/3}$:

$$a = r_s \left(\tfrac{1}{2}\right)^{2/3} \approx {{am|0}}\ \text{km}.$$

With the pericentre at a height of 500 km, that is at {{rp|0}} km from the centre, the apocentre is at {{ra|0}} km from the centre, at a height of about {{ha|0}} km. The eccentricity is about {{ee|2}}. With the apocentre above the north, the satellite stays in the northern hemisphere as long as it is in the half of the orbit far from the pericentre, and Kepler’s equation gives the fraction of the period that it spends there: about {{fn|0}} per cent. Two satellites on orbits of this kind, half a period out of phase, guarantee that one of the two is always high in the sky of Valo.

One detail remains, which the designers of the Molniya satellites knew well. The planet is a little flattened at the poles, and the flattening makes the ellipse rotate slowly in its plane: in a few years the apocentre would slide towards the equator. The rotation vanishes for a particular inclination, about 63.4 degrees, called the critical inclination, which holds for any degree of flattening. Sigrid adopts it. The two moons, which perturb all the high orbits, will require a few corrections a year with the engines.

## The decision {#decisione}

In the final report Sigrid recommends the fourth solution, with one reservation: an emergency aerial for the old polar satellite, for the rare moments when one of the two satellites will be under maintenance. The delay of the signal grows a little, because the satellite at the apocentre is farther away than the synchronous one, but it stays below half a second; for the synchronous satellite, the path from the base to the satellite and back to the ground takes about {{dl|2}} seconds. For the rest, the outpost will have what it had lacked: a voice always available.

## Check questions {#controllo}

::: esercizio The visible cap [base]
Why does a satellite in low orbit see a much smaller portion of the planet than a synchronous satellite?
>>> soluzione
Because the angle $\theta$ between the point below the satellite and its horizon, with $\cos\theta = R/r$, grows with the radius of the orbit: a few kilometres from the surface $R/r$ is close to 1 and $\theta$ is small.
:::

::: esercizio The track that repeats itself [medio]
Why does Sigrid choose a period exactly equal to half the planet’s day?
>>> soluzione
Because in one day the satellite completes exactly two turns while the planet completes one, and its track on the ground passes again over the same points: the two apocentres are every day above the same longitudes.
:::

::: esercizio The delay of the signal [medio]
A signal goes from the base to the satellite at the apocentre, at a height of about {{ha|0}} km, and from there to the outpost. Estimate the delay, neglecting the slant of the paths.
>>> soluzione
The path is about twice the height, $2 \times {{ha|0}}$ km, and at the speed of light, about 300,000 km/s, it takes about a third of a second.
:::
