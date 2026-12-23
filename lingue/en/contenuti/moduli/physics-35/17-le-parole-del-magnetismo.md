---
id: m17
titolo: The words of magnetism
sottotitolo: Glossary of the terms met in the planet’s modules, from Maxwell’s equations to the domains of iron, from the Bohr magneton to the magnetic memory of rocks, with the essential formulas and the misunderstandings to avoid
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: Gauss's law for magnetism; magnetic monopoles; displacement current; Maxwell's equations; speed of light from the constants; magnetic moment of the electron; diamagnetism; paramagnetism and Curie's law; ferromagnetism and domains; hysteresis and Curie temperature; palaeomagnetism; fossil magnetism of planets
fonti: Book of the galaxy, chapter “Maxwell’s equations and the magnetism of matter”, from the paragraph “Before you start” to the paragraph “The fossil magnetism of Mars and of the Moon”, glossary and summary
---
Amparo Carrasco and Costanza Scalzi collected these entries for the students of the school of {{colonia}} and for the technicians who work with magnetometers, separators and motors. Anyone who goes out onto the plateau with a compass or takes a magnet out of a rotor must be able to say, in precise words, why the compass turns at random and why the magnet, once heated, may go dead for ever. The entries also serve those who read the models of the more advanced modules, where some words change meaning from one discipline to another: a geophysicist and a disc engineer, for example, speak of the same magnetic memory with different names.

## How the entries are ordered {#ordine}

The entries are gathered in five groups, in the same order in which the modules deal with the subjects: the laws of the field, electrons, the weak response of matter, ferromagnetism, and finally the rocks and the instruments that study them. Each entry gives a short definition; when a quantity is calculated, the entry gives its formula, and when a term lends itself to confusion, it points out the most common one.

## The laws of the field {#campo}

**Gauss’s law for magnetism.** The flux of the magnetic field through any closed surface is zero, $\oint\vec B\cdot d\vec A=0$: magnetic field lines always close on themselves.

**Magnetic monopole.** A hypothetical isolated magnetic pole. According to Dirac a single one would be enough to explain the quantisation of electric charge; so far no search has found a confirmed one.

**Displacement current.** The term $\varepsilon_0\,d\Phi_E/dt$ added by Maxwell to Ampère’s law. It is a changing electric field, with no moving charges, and it produces a magnetic field as a current does.

**Maxwell’s equations.** The four equations that sum up electromagnetism: Gauss’s law, Gauss’s law for magnetism, Faraday’s law and Ampère’s law completed by the displacement current.

**Permeability of vacuum.** The constant $\mu_0\approx1.2566\times10^{-6}$ T·m/A that appears in Ampère’s law. Together with the dielectric constant of vacuum it fixes the speed of light, $c=1/\sqrt{\mu_0\varepsilon_0}$.

## Electrons {#elettroni}

**Spin.** The intrinsic angular momentum of the electron, with which a magnetic moment is associated. Along a field its component takes only two values, as the experiment of Stern and Gerlach showed.

**Bohr magneton.** The natural unit of atomic magnetic moments, $\mu_B=e\hbar/(2m_e)\approx9.27\times10^{-24}$ J/T; the moment of the electron differs from it by a little more than one thousandth.

**Magnetisation.** The magnetic moment per unit volume of a material, measured in amperes per metre.

**Magnetic susceptibility.** The ratio between the magnetisation and the applied field expressed in amperes per metre; it is negative for diamagnets, small and positive for paramagnets.

## The weak response of matter {#debole}

**Diamagnetism.** A weak magnetisation opposite to the field, present in all matter; water, with a susceptibility of about $-9\times10^{-6}$, is an example, and a very strong, non-uniform field can levitate it.

**Paramagnetism.** A weak magnetisation in the direction of the field, due to the partial alignment of independent atomic moments, opposed by thermal agitation.

**Curie’s law.** For a paramagnet far from saturation the magnetisation is proportional to $B/T$. In the two-orientation model it is the limit of $M=M_s\tanh(\mu_BB/kT)$ for small arguments.

**Adiabatic demagnetisation.** The cooling obtained by slowly reducing the field on an insulated paramagnetic salt: in an ideal paramagnet $B/T$ stays constant, and the temperature falls with the field.

## Ferromagnetism {#ferro}

**Ferromagnetism.** The spontaneous alignment of the moments of neighbouring atoms, even without an external field, which produces magnetisations thousands of times greater than those of paramagnets.

**Exchange interaction.** The quantum effect, explained by Heisenberg in 1928, that makes the alignment of neighbouring spins favourable. Common misunderstanding: thinking of it as a magnetic force, while it arises from electrical repulsion and from the exclusion principle.

**Molecular field.** The internal field imagined by Weiss in 1907 to explain ferromagnetism; for iron it would be equivalent to about 1500 tesla, thousands of times more than the real magnetic fields between neighbouring atoms.

**Magnetic domain.** A region of a ferromagnet uniformly magnetised in one direction. An ordinary piece of iron has domains oriented so as to cancel out.

**Hysteresis.** The dependence of the magnetisation on the history of the applied field; the path that the magnetisation follows as the field varies forms the hysteresis loop.

**Residual magnetisation.** The magnetisation that a ferromagnet keeps when the applied field drops to zero.

**Coercive field.** The opposite field needed to cancel the residual magnetisation.

**Hard material.** A ferromagnet with a wide hysteresis loop and a high coercive field, suited to permanent magnets, such as the alloys of neodymium, iron and boron.

**Soft material.** A ferromagnet with a narrow loop, easily magnetised and demagnetised, suited to the cores of transformers and magnetometers.

**Curie temperature.** The temperature above which a ferromagnet loses its spontaneous magnetisation and becomes paramagnetic. Common misunderstanding: believing that above the threshold the material ignores fields.

**Superparamagnetism.** The behaviour of ferromagnetic grains so small that thermal agitation constantly reverses their magnetisation: they respond to fields and keep no memory.

::: figura libro-isteresi
{"w":760,"h":290,"items":[{"t":"line","p":[120,150,660,150],"c":"ax","w":1.4},{"t":"line","p":[380,40,380,260],"c":"ax","w":1.4},{"t":"text","p":[660,170],"s":"field H","c":"ax","size":11,"a":"end"},{"t":"text","p":[388,44],"s":"M","c":"ax","size":12,"a":"start"},{"t":"plot","o":[380,150],"sx":220,"sy":95,"pts":[[-1.1,-0.9999219],[-1.09,-0.9999162],[-1.08,-0.9999101],[-1.07,-0.9999036],[-1.06,-0.9998966],[-1.05,-0.9998891],[-1.04,-0.9998811],[-1.03,-0.9998724],[-1.02,-0.9998632],[-1.01,-0.9998533],[-1,-0.9998426],[-0.99,-0.9998312],[-0.98,-0.999819],[-0.97,-0.9998059],[-0.96,-0.9997918],[-0.95,-0.9997767],[-0.94,-0.9997605],[-0.93,-0.9997431],[-0.92,-0.9997245],[-0.91,-0.9997045],[-0.9,-0.9996831],[-0.89,-0.9996602],[-0.88,-0.9996355],[-0.87,-0.9996091],[-0.86,-0.9995808],[-0.85,-0.9995504],[-0.84,-0.9995178],[-0.83,-0.9994828],[-0.82,-0.9994453],[-0.81,-0.9994051],[-0.8,-0.999362],[-0.79,-0.9993158],[-0.78,-0.9992662],[-0.77,-0.999213],[-0.76,-0.9991559],[-0.75,-0.9990948],[-0.74,-0.9990291],[-0.73,-0.9989588],[-0.72,-0.9988833],[-0.71,-0.9988024],[-0.7,-0.9987156],[-0.69,-0.9986226],[-0.68,-0.9985228],[-0.67,-0.9984158],[-0.66,-0.998301],[-0.65,-0.9981779],[-0.64,-0.9980459],[-0.63,-0.9979044],[-0.62,-0.9977526],[-0.61,-0.9975898],[-0.6,-0.9974153],[-0.59,-0.9972281],[-0.58,-0.9970275],[-0.57,-0.9968123],[-0.56,-0.9965815],[-0.55,-0.9963341],[-0.54,-0.9960688],[-0.53,-0.9957844],[-0.52,-0.9954794],[-0.51,-0.9951524],[-0.5,-0.9948019],[-0.49,-0.994426],[-0.48,-0.9940231],[-0.47,-0.9935911],[-0.46,-0.993128],[-0.45,-0.9926315],[-0.44,-0.9920994],[-0.43,-0.9915289],[-0.42,-0.9909175],[-0.41,-0.9902621],[-0.4,-0.9895597],[-0.39,-0.988807],[-0.38,-0.9880003],[-0.37,-0.9871358],[-0.36,-0.9862095],[-0.35,-0.9852169],[-0.34,-0.9841535],[-0.33,-0.9830143],[-0.32,-0.9817939],[-0.31,-0.9804867],[-0.3,-0.9790866],[-0.29,-0.9775872],[-0.28,-0.9759816],[-0.27,-0.9742625],[-0.26,-0.972422],[-0.25,-0.9704519],[-0.24,-0.9683434],[-0.23,-0.9660869],[-0.22,-0.9636726],[-0.21,-0.9610898],[-0.2,-0.9583273],[-0.19,-0.9553731],[-0.18,-0.9522146],[-0.17,-0.9488384],[-0.16,-0.9452304],[-0.15,-0.9413755],[-0.14,-0.9372581],[-0.13,-0.9328616],[-0.12,-0.9281683],[-0.11,-0.92316],[-0.1,-0.9178174],[-0.09,-0.9121204],[-0.08,-0.9060477],[-0.07,-0.8995775],[-0.06,-0.8926867],[-0.05,-0.8853516],[-0.04,-0.8775477],[-0.03,-0.8692493],[-0.02,-0.8604304],[-0.01,-0.8510641],[0,-0.8411229],[0.01,-0.8305789],[0.02,-0.8194037],[0.03,-0.8075689],[0.04,-0.7950459],[0.05,-0.7818064],[0.06,-0.7678222],[0.07,-0.7530659],[0.08,-0.7375111],[0.09,-0.7211323],[0.1,-0.7039056],[0.11,-0.6858091],[0.12,-0.6668228],[0.13,-0.6469295],[0.14,-0.6261148],[0.15,-0.6043678],[0.16,-0.5816813],[0.17,-0.5580522],[0.18,-0.5334821],[0.19,-0.5079774],[0.2,-0.4815498],[0.21,-0.4542164],[0.22,-0.4260003],[0.23,-0.3969304],[0.24,-0.3670418],[0.25,-0.3363755],[0.26,-0.3049789],[0.27,-0.2729051],[0.28,-0.2402129],[0.29,-0.2069665],[0.3,-0.1732352],[0.31,-0.1390924],[0.32,-0.1046158],[0.33,-0.0698859],[0.34,-0.0349857],[0.35,0],[0.36,0.0349857],[0.37,0.0698859],[0.38,0.1046158],[0.39,0.1390924],[0.4,0.1732352],[0.41,0.2069665],[0.42,0.2402129],[0.43,0.2729051],[0.44,0.3049789],[0.45,0.3363755],[0.46,0.3670418],[0.47,0.3969304],[0.48,0.4260003],[0.49,0.4542164],[0.5,0.4815498],[0.51,0.5079774],[0.52,0.5334821],[0.53,0.5580522],[0.54,0.5816813],[0.55,0.6043678],[0.56,0.6261148],[0.57,0.6469295],[0.58,0.6668228],[0.59,0.6858091],[0.6,0.7039056],[0.61,0.7211323],[0.62,0.7375111],[0.63,0.7530659],[0.64,0.7678222],[0.65,0.7818064],[0.66,0.7950459],[0.67,0.8075689],[0.68,0.8194037],[0.69,0.8305789],[0.7,0.8411229],[0.71,0.8510641],[0.72,0.8604304],[0.73,0.8692493],[0.74,0.8775477],[0.75,0.8853516],[0.76,0.8926867],[0.77,0.8995775],[0.78,0.9060477],[0.79,0.9121204],[0.8,0.9178174],[0.81,0.92316],[0.82,0.9281683],[0.83,0.9328616],[0.84,0.9372581],[0.85,0.9413755],[0.86,0.9452304],[0.87,0.9488384],[0.88,0.9522146],[0.89,0.9553731],[0.9,0.9583273],[0.91,0.9610898],[0.92,0.9636726],[0.93,0.9660869],[0.94,0.9683434],[0.95,0.9704519],[0.96,0.972422],[0.97,0.9742625],[0.98,0.9759816],[0.99,0.9775872],[1,0.9790866],[1.01,0.9804867],[1.02,0.9817939],[1.03,0.9830143],[1.04,0.9841535],[1.05,0.9852169],[1.06,0.9862095],[1.07,0.9871358],[1.08,0.9880003],[1.09,0.988807],[1.1,0.9895597]],"c":"force2","w":2.4},{"t":"plot","o":[380,150],"sx":220,"sy":95,"pts":[[-1.1,-0.9895597],[-1.09,-0.988807],[-1.08,-0.9880003],[-1.07,-0.9871358],[-1.06,-0.9862095],[-1.05,-0.9852169],[-1.04,-0.9841535],[-1.03,-0.9830143],[-1.02,-0.9817939],[-1.01,-0.9804867],[-1,-0.9790866],[-0.99,-0.9775872],[-0.98,-0.9759816],[-0.97,-0.9742625],[-0.96,-0.972422],[-0.95,-0.9704519],[-0.94,-0.9683434],[-0.93,-0.9660869],[-0.92,-0.9636726],[-0.91,-0.9610898],[-0.9,-0.9583273],[-0.89,-0.9553731],[-0.88,-0.9522146],[-0.87,-0.9488384],[-0.86,-0.9452304],[-0.85,-0.9413755],[-0.84,-0.9372581],[-0.83,-0.9328616],[-0.82,-0.9281683],[-0.81,-0.92316],[-0.8,-0.9178174],[-0.79,-0.9121204],[-0.78,-0.9060477],[-0.77,-0.8995775],[-0.76,-0.8926867],[-0.75,-0.8853516],[-0.74,-0.8775477],[-0.73,-0.8692493],[-0.72,-0.8604304],[-0.71,-0.8510641],[-0.7,-0.8411229],[-0.69,-0.8305789],[-0.68,-0.8194037],[-0.67,-0.8075689],[-0.66,-0.7950459],[-0.65,-0.7818064],[-0.64,-0.7678222],[-0.63,-0.7530659],[-0.62,-0.7375111],[-0.61,-0.7211323],[-0.6,-0.7039056],[-0.59,-0.6858091],[-0.58,-0.6668228],[-0.57,-0.6469295],[-0.56,-0.6261148],[-0.55,-0.6043678],[-0.54,-0.5816813],[-0.53,-0.5580522],[-0.52,-0.5334821],[-0.51,-0.5079774],[-0.5,-0.4815498],[-0.49,-0.4542164],[-0.48,-0.4260003],[-0.47,-0.3969304],[-0.46,-0.3670418],[-0.45,-0.3363755],[-0.44,-0.3049789],[-0.43,-0.2729051],[-0.42,-0.2402129],[-0.41,-0.2069665],[-0.4,-0.1732352],[-0.39,-0.1390924],[-0.38,-0.1046158],[-0.37,-0.0698859],[-0.36,-0.0349857],[-0.35,0],[-0.34,0.0349857],[-0.33,0.0698859],[-0.32,0.1046158],[-0.31,0.1390924],[-0.3,0.1732352],[-0.29,0.2069665],[-0.28,0.2402129],[-0.27,0.2729051],[-0.26,0.3049789],[-0.25,0.3363755],[-0.24,0.3670418],[-0.23,0.3969304],[-0.22,0.4260003],[-0.21,0.4542164],[-0.2,0.4815498],[-0.19,0.5079774],[-0.18,0.5334821],[-0.17,0.5580522],[-0.16,0.5816813],[-0.15,0.6043678],[-0.14,0.6261148],[-0.13,0.6469295],[-0.12,0.6668228],[-0.11,0.6858091],[-0.1,0.7039056],[-0.09,0.7211323],[-0.08,0.7375111],[-0.07,0.7530659],[-0.06,0.7678222],[-0.05,0.7818064],[-0.04,0.7950459],[-0.03,0.8075689],[-0.02,0.8194037],[-0.01,0.8305789],[0,0.8411229],[0.01,0.8510641],[0.02,0.8604304],[0.03,0.8692493],[0.04,0.8775477],[0.05,0.8853516],[0.06,0.8926867],[0.07,0.8995775],[0.08,0.9060477],[0.09,0.9121204],[0.1,0.9178174],[0.11,0.92316],[0.12,0.9281683],[0.13,0.9328616],[0.14,0.9372581],[0.15,0.9413755],[0.16,0.9452304],[0.17,0.9488384],[0.18,0.9522146],[0.19,0.9553731],[0.2,0.9583273],[0.21,0.9610898],[0.22,0.9636726],[0.23,0.9660869],[0.24,0.9683434],[0.25,0.9704519],[0.26,0.972422],[0.27,0.9742625],[0.28,0.9759816],[0.29,0.9775872],[0.3,0.9790866],[0.31,0.9804867],[0.32,0.9817939],[0.33,0.9830143],[0.34,0.9841535],[0.35,0.9852169],[0.36,0.9862095],[0.37,0.9871358],[0.38,0.9880003],[0.39,0.988807],[0.4,0.9895597],[0.41,0.9902621],[0.42,0.9909175],[0.43,0.9915289],[0.44,0.9920994],[0.45,0.9926315],[0.46,0.993128],[0.47,0.9935911],[0.48,0.9940231],[0.49,0.994426],[0.5,0.9948019],[0.51,0.9951524],[0.52,0.9954794],[0.53,0.9957844],[0.54,0.9960688],[0.55,0.9963341],[0.56,0.9965815],[0.57,0.9968123],[0.58,0.9970275],[0.59,0.9972281],[0.6,0.9974153],[0.61,0.9975898],[0.62,0.9977526],[0.63,0.9979044],[0.64,0.9980459],[0.65,0.9981779],[0.66,0.998301],[0.67,0.9984158],[0.68,0.9985228],[0.69,0.9986226],[0.7,0.9987156],[0.71,0.9988024],[0.72,0.9988833],[0.73,0.9989588],[0.74,0.9990291],[0.75,0.9990948],[0.76,0.9991559],[0.77,0.999213],[0.78,0.9992662],[0.79,0.9993158],[0.8,0.999362],[0.81,0.9994051],[0.82,0.9994453],[0.83,0.9994828],[0.84,0.9995178],[0.85,0.9995504],[0.86,0.9995808],[0.87,0.9996091],[0.88,0.9996355],[0.89,0.9996602],[0.9,0.9996831],[0.91,0.9997045],[0.92,0.9997245],[0.93,0.9997431],[0.94,0.9997605],[0.95,0.9997767],[0.96,0.9997918],[0.97,0.9998059],[0.98,0.999819],[0.99,0.9998312],[1,0.9998426],[1.01,0.9998533],[1.02,0.9998632],[1.03,0.9998724],[1.04,0.9998811],[1.05,0.9998891],[1.06,0.9998966],[1.07,0.9999036],[1.08,0.9999101],[1.09,0.9999162],[1.1,0.9999219]],"c":"force2","w":2.4},{"t":"plot","o":[380,150],"sx":220,"sy":95,"pts":[[0,0],[0.01,0.0339361],[0.02,0.0677893],[0.03,0.1014773],[0.04,0.1349197],[0.05,0.1680381],[0.06,0.2007575],[0.07,0.2330065],[0.08,0.2647179],[0.09,0.2958296],[0.1,0.3262843],[0.11,0.3560305],[0.12,0.3850225],[0.13,0.4132203],[0.14,0.4405899],[0.15,0.4671033],[0.16,0.4927381],[0.17,0.5174777],[0.18,0.5413106],[0.19,0.5642308],[0.2,0.5862367],[0.21,0.6073313],[0.22,0.6275216],[0.23,0.6468181],[0.24,0.6652348],[0.25,0.6827884],[0.26,0.6994983],[0.27,0.7153857],[0.28,0.7304739],[0.29,0.7447875],[0.3,0.7583522],[0.31,0.7711946],[0.32,0.7833418],[0.33,0.7948216],[0.34,0.8056615],[0.35,0.8158892],[0.36,0.8255322],[0.37,0.8346175],[0.38,0.8431719],[0.39,0.8512212],[0.4,0.8587911],[0.41,0.8659061],[0.42,0.8725901],[0.43,0.8788663],[0.44,0.8847568],[0.45,0.8902829],[0.46,0.8954652],[0.47,0.9003233],[0.48,0.9048757],[0.49,0.9091404],[0.5,0.9131343],[0.51,0.9168735],[0.52,0.9203733],[0.53,0.9236482],[0.54,0.9267119],[0.55,0.9295775],[0.56,0.9322571],[0.57,0.9347624],[0.58,0.9371043],[0.59,0.9392931],[0.6,0.9413384],[0.61,0.9432494],[0.62,0.9450346],[0.63,0.9467021],[0.64,0.9482596],[0.65,0.949714],[0.66,0.9510721],[0.67,0.9523401],[0.68,0.9535238],[0.69,0.9546289],[0.7,0.9556604],[0.71,0.9566232],[0.72,0.9575217],[0.73,0.9583603],[0.74,0.9591428],[0.75,0.959873],[0.76,0.9605543],[0.77,0.96119],[0.78,0.9617831],[0.79,0.9623364],[0.8,0.9628526],[0.81,0.9633341],[0.82,0.9637833],[0.83,0.9642024],[0.84,0.9645932],[0.85,0.9649578],[0.86,0.9652979],[0.87,0.965615],[0.88,0.9659109],[0.89,0.9661868],[0.9,0.9664441],[0.91,0.9666841],[0.92,0.9669079],[0.93,0.9671166],[0.94,0.9673113],[0.95,0.9674928],[0.96,0.9676621],[0.97,0.96782],[0.98,0.9679672],[0.99,0.9681045],[1,0.9682326],[1.01,0.9683519],[1.02,0.9684633],[1.03,0.9685671],[1.04,0.9686639],[1.05,0.9687542],[1.06,0.9688383],[1.07,0.9689168],[1.08,0.96899],[1.09,0.9690583],[1.1,0.9691219]],"c":"muted","w":1.6,"dash":true},{"t":"circle","p":[380,70.1,5],"c":"accent"},{"t":"text","p":[388,64.1],"s":"residual magnetisation","c":"accent","size":10,"a":"start"},{"t":"circle","p":[303,150,5],"c":"force4"},{"t":"text","p":[295,174],"s":"coercive field","c":"force4","size":10,"a":"end"},{"t":"text","p":[622,47],"s":"saturation","c":"ax","size":10,"a":"end"}]}
---
Hysteresis loop of a ferromagnetic material. Starting from the unmagnetised material, the magnetisation grows until saturation; when the field is reduced to zero the residual magnetisation is left, and to cancel it the opposite coercive field is needed. Magnetically hard materials have wide loops, soft ones narrow loops.
:::

## The rocks and the instruments {#rocce}

**Thermoremanent magnetisation.** The magnetisation acquired by a rock that cools through the Curie temperature of its minerals in the presence of a field, and that stays locked in for extremely long times.

**Induced magnetisation.** The magnetisation produced by the field present today, equal to the product of the susceptibility and the field; it disappears with the field, and on a planet with no global field it is almost zero.

**Palaeomagnetism.** The study of the magnetic fields of the past through the magnetisation preserved in rocks, in sediments and in fired materials.

**Planetary dynamo.** The mechanism that generates the global magnetic field of a planet through the motions of a conducting fluid in its core. The dynamos of Mars and of the Moon have gone out, and their memory remains in the crust.

**Fluxgate magnetometer.** The instrument that measures the field by alternately bringing a core of soft material to saturation and reading the asymmetry produced by the external field; it measures fields down to fractions of a nanotesla.

**Giant magnetoresistance.** The large change in resistance of alternating magnetic and non-magnetic layers as the relative orientation of their magnetisations varies, discovered in 1988 by Fert and Grünberg and used in the heads of discs.

## To check the entries {#verifica}

::: esercizio The speed from the constants [base]
With $\mu_0=1.2566\times10^{-6}$ T·m/A and $\varepsilon_0=8.854\times10^{-12}$ F/m, what is $1/\sqrt{\mu_0\varepsilon_0}$?
>>> soluzione
About $3.00\times10^8$ m/s, the speed of light.
:::

::: esercizio The cold salt [base]
A paramagnetic salt follows Curie’s law. When it is cooled from 300 K to 3 K in the same field, by how much does its magnetisation grow, if it stays far from saturation?
>>> soluzione
The magnetisation is proportional to $1/T$: it grows 100 times.
:::
