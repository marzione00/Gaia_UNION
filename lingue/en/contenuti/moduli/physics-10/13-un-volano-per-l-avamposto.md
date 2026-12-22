---
id: m13
titolo: A flywheel for the outpost
sottotitolo: The case of the design of a flywheel for an abandoned outpost that the colony wants to reopen, where the maximum velocity of the rim, fixed by the material, decides between steel and carbon fibre, and where the final choice takes account of losses and safety
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: flywheels and energy storage; rotational kinetic energy; moment of inertia; notable moments of inertia; relation between angular and linear quantities; angular position and velocity
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Rotational energy and rolling”; G. Genta, Kinetic Energy Storage (Butterworths, 1985); X. Li, A. Palazzolo, “A review of flywheel energy storage systems: state of the art and opportunities”, Journal of Energy Storage 46 (2022), 103576; Engineering ToolBox, “Flywheels: Kinetic Energy”, for the design stresses of composite materials
c-wp: 2*pi/(dayH*3600)*1e5
c-tp: 10400*2*pi/(dayH*3600)
---
## The outpost to be reopened {#avamposto}

The outpost on the plain to the south of {{colonia}} was abandoned years ago, when its spring ran dry; now a new well has found water again, and the colony wants to reopen it. The energy will come from a wind turbine, but the wind of the plain arrives in gusts: the power of the turbine rises and falls in a few seconds, and the pumps of the well and the equipment of the laboratory demand a steady power. Henrik Aalto is given the task of designing a store that levels out the gusts and covers brief drops in the wind. Ravi Menon works beside him and keeps the design notebook.

## The requirements {#richieste}

The council of the outpost sets two requirements. The store must supply 10 kW for at least five minutes when the wind drops, and must absorb and give back power many times a day without wearing out. Five minutes at 10 kW are 3 MJ. A flywheel, however, gives up only a part of its energy, because below a certain speed the generator works badly. If it is made to work between its maximum speed and half of that, the usable energy is three quarters of that stored, because the energy is proportional to the square of the angular velocity. The flywheel must therefore contain about 4 MJ at its maximum speed.

## The limit of the material {#limite}

The module on the flywheel that burst in the wreck showed that a rotating disc is in tension because of the centripetal force that holds its pieces together, and that the stress grows with the square of the velocity of the rim. For a thin ring the stress is $\rho v^2$, and the material gives way when this reaches its tensile strength $\sigma$. The maximum velocity of the rim is therefore

$$ v_\text{max} = \sqrt{\sigma/\rho} , $$

and depends only on the material, regardless of the size of the flywheel. For a high-strength steel, with $\sigma$ of about 800 million pascals and a density of 7850 kg/m³, the bursting velocity of the rim is about 320 m/s. For a carbon-fibre composite, with the fibres wound along the circumference, a strength of about 2400 million pascals and a density of about 1550 kg/m³, it rises to about 1250 m/s.

From the same relation follows the maximum energy per kilogram. For a thin ring it is $\tfrac12 v_\text{max}^2 = \tfrac12\sigma/\rho$; for other shapes it is $K\sigma/\rho$, with a shape factor $K$ that is about 0.6 for a solid disc, about 0.3 for a disc with a hole at the centre mounted on a shaft, and 1 for discs of ideal profile, thicker at the centre, which are difficult to build. The energy per kilogram depends on the ratio between strength and density: the light, strong material wins.

## The steel option {#acciaio}

Henrik does not design at the breaking limit. For steel he adopts a design stress of 300 million pascals, a little more than a third of the strength. With a solid disc, the energy per kilogram is about $0.6 \times 300 \times 10^6/7850 \approx 23$ kJ/kg, and for 4 MJ about 170 kg of steel are needed. A disc 40 cm in radius and 4.4 cm thick, at about 7300 revolutions per minute, with the rim at about 300 m/s, meets the requirements. It is an object that the workshop of the colony knows how to build, but its container has to stop fragments of tens of kilograms in case of breakage.

## The composite option {#composito}

For the composite Henrik adopts a design stress of 750 million pascals, the value given for composites of carbon fibre and resin, with a density of 1550 kg/m³. With a thin ring, the energy per kilogram is about $0.5 \times 750 \times 10^6/1550 \approx 240$ kJ/kg, ten times that of steel. For 4 MJ about 17 kg of ring are enough, plus a light hub. With a radius of 30 cm and the rim at about 700 m/s, the ring spins at about 22,000 revolutions per minute.

The composite also has a safety advantage. When a fibre ring gives way, it tends to flake into fibres and small fragments, which the container stops more easily than large pieces of steel. Its drawback concerns production: in the colony there are no machines for winding the fibres, and the ring would have to be ordered with the next ship.

## The losses {#perdite}

A flywheel spinning at hundreds of metres per second in air loses energy through friction with the air itself, and the loss grows rapidly with speed. For this reason storage flywheels spin in a container under vacuum, on magnetic bearings or on precision bearings. Even so a part of the energy is lost every hour, because of residual air, of the bearings and of the electronics, and these standby losses, according to the technical reviews, are the weak point of flywheels compared with lithium batteries, which discharge by themselves much more slowly. The air of the planet, at {{pBar|2}} bar, brakes a flywheel less than the Earth’s air, but the vacuum remains indispensable.

There follows a division of tasks. The flywheel is suited to exchanging a lot of power many times a day, for seconds or minutes, without wearing out: it is the case of gusts. For hours of calm, a battery keeps energy better.

## The flywheel turns with the planet {#pianeta}

Ravi raises a doubt after the module on the gyroscope: a flywheel is a gyroscope, and its axis tends to stay fixed with respect to the stars, while the floor of the workshop turns with the planet. The bearings must therefore exert on the flywheel a torque that makes its axis turn together with the planet. The torque needed is the product of the angular momentum of the flywheel and the angular velocity with which the axis is dragged round. The steel flywheel, at maximum speed, has an angular momentum of about 10,000 kg·m²/s; the planet turns at about {{wp|1}} hundred-thousandths of a radian per second, and the torque required is at most about {{tp|1}} N·m, a negligible load for the bearings.

The situation changes for a flywheel mounted on a vehicle that takes a bend: a cart that turns through ninety degrees in ten seconds makes the axis rotate at about 0.16 rad/s, and the torque required rises to about 1600 N·m. For this reason flywheels for vehicles are mounted on gimbals, or in pairs that spin in opposite directions, so that their angular momenta cancel.

## The decision {#decisione}

The final design combines the two things. A steel flywheel, built in the colony, mounted in a container under vacuum buried beneath the floor of the workshop, levels out the gusts and covers drops of a few minutes; a small battery covers the longer calms. The composite ring is ordered for the next flywheel, which will take up less space and require a lighter container. Ravi closes the notebook with the observation that struck him most: the amount of energy that a flywheel can contain per kilogram is decided by the material, and no trick of shape or speed makes it possible to go beyond that limit.

## Check questions {#controllo}

::: esercizio The bursting velocity [base]
Work out the maximum velocity of the rim of an aluminium ring, with a strength of 300 million pascals and a density of 2700 kg/m³.
>>> soluzione
$v_\text{max} = \sqrt{3 \times 10^8/2700} \approx 333$ m/s, similar to that of steel: aluminium is less strong, but also less dense.
:::

::: esercizio The revolutions of the steel disc [medio]
Check that a solid steel disc of 170 kg and 40 cm in radius, at 7300 revolutions per minute, contains about 4 MJ.
>>> soluzione
$I = \tfrac12 \times 170 \times 0.16 = 13.6$ kg·m²; $\omega = 7300 \times 2\pi/60 \approx 764$ rad/s; $K = \tfrac12 \times 13.6 \times 764^2 \approx 4.0$ MJ.
:::

::: esercizio Half the speed [medio]
Why can a flywheel that works between its maximum speed and half of it give up three quarters of the energy stored?
>>> soluzione
At half the angular velocity the energy is a quarter of the maximum, because it is proportional to the square. The difference, three quarters, is the energy given up.
:::
