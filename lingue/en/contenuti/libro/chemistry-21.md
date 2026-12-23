---
unit: chemistry-21
titolo: Acids, bases and pH
sottotitolo: Definitions of Arrhenius, Brønsted–Lowry and Lewis, ionic product of water, pH scale, strong and weak acids and bases, salts, indicators
volume: Chemistry volume
fonte: Original text; main reference Petrucci et al., General Chemistry, 11th ed., §16-1–16-6, 16-8, 16-10, 16-11 and 17-3
---

## Before you start {#apertura}

Lemon juice is sour, vinegar stings the tongue, soap is slippery between the fingers and bitter in the mouth. A boiled red cabbage leaf gives a purplish water that turns red with a few drops of vinegar and green with a pinch of bicarbonate. Tastes, sensations to the touch and colour changes like these were used for centuries to recognise two great families of substances, **acids** and **bases**, present everywhere: in the kitchen, in detergents, in the soil, in the rain, in the stomach and in the blood.

To compare the strength of an acid or a base we need a precise definition and a numerical scale. This chapter presents three successive definitions, more and more general, by Arrhenius, by Brønsted and Lowry, by Lewis; it introduces the ionisation equilibrium of water and the pH scale; it distinguishes strong acids and bases from weak ones, and shows how to calculate the pH of their solutions with the tools of the chapter [Chemical equilibrium](unit:chemistry-19). The last parts explain why some salts make the water in which they dissolve acidic or basic, how the structure of molecules decides the strength of an acid and how coloured indicators work.

::: obiettivi
- recognise acids and bases according to the definitions of Arrhenius, of Brønsted and Lowry and of Lewis, and identify conjugate pairs;
- use the ionic product of water and its dependence on temperature;
- calculate pH and pOH and pass from one to the other and to the concentrations;
- calculate the pH of solutions of strong and weak acids and bases, assessing the approximations;
- link the acidity and basicity constants of a conjugate pair;
- describe the behaviour of polyprotic acids and of salts in water;
- explain the strength of acids on the basis of molecular structure;
- choose an indicator on the basis of its range of colour change.
:::

The chapter uses the molar concentrations of the chapter [Solutions and concentration](unit:chemistry-12), the strong and weak electrolytes of the same chapter, the equilibrium constant and the tables of amounts of the chapter [Chemical equilibrium](unit:chemistry-19). We need decimal logarithms: $\log10^{-3}=-3$, $\log2\simeq0.301$, and $10^{-x}$ is the inverse function. The next chapter, [Buffer solutions](unit:chemistry-22), will use these foundations for mixtures that resist changes in pH.

## Acids and bases according to Arrhenius {#arrhenius}

In 1884, in his doctoral thesis on the conductivity of solutions, the Swede Svante Arrhenius proposed that electrolytes, on dissolving in water, separate into ions. On this basis he gave the first modern definitions.

::: definizione Acid and base according to Arrhenius
An **acid** is a substance that in water releases hydrogen ions, $\mathrm{H^+}$; a **base** is a substance that in water releases hydroxide ions, $\mathrm{OH^-}$.
:::

Hydrochloric acid is an acid because in water it separates into the ions $\mathrm{H^+}$ and $\mathrm{Cl^-}$; sodium hydroxide is a base because it separates into $\mathrm{Na^+}$ and $\mathrm{OH^-}$. The **neutralisation** between an acid and a base reduces to a single reaction between ions, the same for all pairs of strong acids and bases:

$$\mathrm{H^+(aq)}+\mathrm{OH^-(aq)}\longrightarrow\mathrm{H_2O(l)},\qquad\Delta H^\circ=-55.8\un{kJ}.$$

The constant value of the enthalpy of neutralisation, measured with different acids and bases, was one of the supports of the theory. The definition has, however, two limits. It is tied to water as the solvent, and leaves out the reactions between acids and bases in other solvents or in the gas phase, such as that between ammonia and gaseous hydrogen chloride, which form the white smoke of ammonium chloride. Moreover, it does not explain why ammonia, which contains no hydroxide ions, makes the water in which it dissolves basic.

## Acids and bases according to Brønsted and Lowry {#bronsted}

In 1923 the Dane Johannes Nicolaus Brønsted and the Englishman Thomas Martin Lowry independently proposed a definition based on the transfer of a proton, that is, of an ion $\mathrm{H^+}$, from one species to another.

::: definizione Acid and base according to Brønsted and Lowry
An **acid** is a species that donates a proton; a **base** is a species that accepts a proton. An acid–base reaction is a transfer of a proton from the acid to the base.
:::

An isolated proton, a hydrogen nucleus with no electrons, in water binds at once to a water molecule, forming the **oxonium** ion $\mathrm{H_3O^+}$, itself surrounded by other water molecules. When hydrogen chloride dissolves, it donates its proton to water,

$$\mathrm{HCl(aq)}+\mathrm{H_2O(l)}\longrightarrow\mathrm{H_3O^+(aq)}+\mathrm{Cl^-(aq)},$$

and water behaves as a base. When ammonia dissolves, it is water that donates a proton,

$$\mathrm{NH_3(aq)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{NH_4^+(aq)}+\mathrm{OH^-(aq)},$$

and water behaves as an acid. A species that can behave both as an acid and as a base, such as water or the hydrogencarbonate ion $\mathrm{HCO_3^-}$, is called **amphiprotic**.

Every acid–base reaction in Brønsted’s sense is reversible at least in principle, and the inverse reaction too is a transfer of a proton. When an acid $\mathrm{HA}$ donates its proton, what is left, $\mathrm{A^-}$, can take it back: it is a base, the **conjugate base** of $\mathrm{HA}$. In the same way $\mathrm{H_3O^+}$ is the **conjugate acid** of water. An acid–base reaction always involves two **conjugate pairs**, whose members differ by one proton.

::: figura coppie
{"w":660,"h":250,"items":[{"t":"text","p":[90,130],"s":"HA","c":"force4","size":20},{"t":"text","p":[90,158],"s":"acid","c":"muted","size":11},{"t":"text","p":[240,130],"s":"H₂O","c":"force2","size":20},{"t":"text","p":[240,158],"s":"base","c":"muted","size":11},{"t":"text","p":[420,130],"s":"A⁻","c":"force2","size":20},{"t":"text","p":[420,158],"s":"conjugate base","c":"muted","size":11},{"t":"text","p":[570,130],"s":"H₃O⁺","c":"force4","size":20},{"t":"text","p":[570,158],"s":"conjugate acid","c":"muted","size":11},{"t":"text","p":[165,130],"s":"+","c":"ax","size":18},{"t":"text","p":[495,130],"s":"+","c":"ax","size":18},{"t":"text","p":[330,130],"s":"⇌","c":"ax","size":22},{"t":"poly","pts":[[90,100],[90,70],[420,70],[420,100]],"c":"force3","w":1.6},{"t":"text","p":[255,62],"s":"conjugate pair 1","c":"force3","size":12},{"t":"poly","pts":[[240,176],[240,206],[570,206],[570,176]],"c":"force","w":1.6},{"t":"text","p":[405,226],"s":"conjugate pair 2","c":"force","size":12},{"t":"arrow","p":[110,112,220,112],"c":"accent","w":1.6,"head":7},{"t":"text","p":[165,96],"s":"H⁺","c":"accent","size":12}]}
---
The two conjugate pairs in the reaction of an acid $\mathrm{HA}$ with water. The acid donates the proton to water, which behaves as a base; the products are the conjugate base of the acid and the conjugate acid of water.
:::

In the reaction of ammonia with water the pairs are $\mathrm{NH_4^+}/\mathrm{NH_3}$ and $\mathrm{H_2O}/\mathrm{OH^-}$. Brønsted’s definition explains the basicity of ammonia in a natural way, and holds outside water too: in the reaction between ammonia and gaseous hydrogen chloride the proton passes directly from the acid to the base.

## Water ionising by itself {#kw}

Even the purest water conducts electric current a little, because it contains a tiny amount of ions. Two water molecules can exchange a proton:

$$\mathrm{H_2O(l)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{H_3O^+(aq)}+\mathrm{OH^-(aq)}.$$

The equilibrium, called **self-ionisation** or autoprotolysis of water, lies far to the left. Its constant, in which water as the solvent does not appear, is called the **ionic product of water**.

::: legge Ionic product of water
$$K_\mathrm w=[\mathrm{H_3O^+}][\mathrm{OH^-}]=1.0\times10^{-14}\quad\text{a }25\,^\circ\mathrm C.$$
In every dilute aqueous solution at $25\,^\circ\mathrm C$ the product of the two concentrations is $1.0\times10^{-14}$.
:::

In pure water the two ions form in equal amounts, and so $[\mathrm{H_3O^+}]=[\mathrm{OH^-}]=1.0\times10^{-7}\un{M}$. A solution is **neutral** when the two concentrations are equal, **acidic** when the oxonium ion prevails, **basic** when the hydroxide ion prevails. The concentrations of the two ions are linked: if an acid brings $[\mathrm{H_3O^+}]$ to $1.0\times10^{-3}\un{M}$, the concentration of the hydroxide ion falls to $1.0\times10^{-11}\un{M}$.

Self-ionisation is endothermic, and the constant grows with temperature, as predicted by the van ’t Hoff equation of the chapter [Disturbing the equilibrium](unit:chemistry-20). At $0\,^\circ\mathrm C$ it is $1.1\times10^{-15}$, at $100\,^\circ\mathrm C$ about $5.6\times10^{-13}$. The value $1.0\times10^{-14}$ belongs to $25\,^\circ\mathrm C$; at $37\,^\circ\mathrm C$, the temperature of the human body, the ionic product is about $2.4\times10^{-14}$.

::: figura kw
{"w":660,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[225,""],"sx":5.2,"sy":125,"xt":[[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[0.1,"6.0"],[0.6,"6.5"],[1.1,"7.0"],[1.6,"7.5"]]},{"t":"text","p":[96,28],"s":"pH of pure water (neutrality)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"temperature (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5.2,"sy":125,"pts":[[0,1.5735],[10,1.367],[20,1.1825],[25,1.0975],[30,1.0165],[40,0.8675],[50,0.7325],[60,0.61],[70,0.4995],[80,0.399],[90,0.3085],[100,0.226]],"c":"force2","w":2.6},{"t":"circle","p":[80,53.3,3.5],"c":"force2"},{"t":"circle","p":[132,79.1,3.5],"c":"force2"},{"t":"circle","p":[184,102.2,3.5],"c":"force2"},{"t":"circle","p":[210,112.8,3.5],"c":"force2"},{"t":"circle","p":[236,122.9,3.5],"c":"force2"},{"t":"circle","p":[288,141.6,3.5],"c":"force2"},{"t":"circle","p":[340,158.4,3.5],"c":"force2"},{"t":"circle","p":[392,173.8,3.5],"c":"force2"},{"t":"circle","p":[444,187.6,3.5],"c":"force2"},{"t":"circle","p":[496,200.1,3.5],"c":"force2"},{"t":"circle","p":[548,211.4,3.5],"c":"force2"},{"t":"circle","p":[600,221.8,3.5],"c":"force2"},{"t":"plot","o":[80,250],"sx":5.2,"sy":125,"pts":[[0,1.1],[100,1.1]],"c":"muted","w":1,"dash":true},{"t":"circle","p":[272.4,136.1,5],"c":"force4"},{"t":"text","p":[280.4,126.1],"s":"37 °C: 6.81","c":"force4","size":12,"a":"start"},{"t":"text","p":[90.4,128.5],"s":"25 °C: 7.00","c":"muted","size":11,"a":"start"}]}
---
pH of pure water, that is, of neutrality, as a function of temperature, calculated from the ionic product of water. At $25\,^\circ\mathrm C$ it is $7.00$; at $37\,^\circ\mathrm C$ it is $6.81$, at $100\,^\circ\mathrm C$ about $6.13$. Hot pure water stays neutral: neutrality corresponds to $[\mathrm{H_3O^+}]=[\mathrm{OH^-}]$, whatever the pH at which this occurs.
:::

## The pH scale {#ph}

The concentrations of the oxonium ion in common solutions range from about $1\un{M}$ to $10^{-14}\un{M}$: fourteen orders of magnitude. To handle them conveniently the Danish chemist Søren Sørensen, who was studying at the Carlsberg Laboratory in Copenhagen the effect of acidity on the enzymes of fermentation, introduced a logarithmic scale in 1909.

::: definizione pH and pOH
$$\mathrm{pH}=-\log[\mathrm{H_3O^+}],\qquad\mathrm{pOH}=-\log[\mathrm{OH^-}],$$
with the concentrations in $\mathrm{mol/L}$. From the ionic product of water, at $25\,^\circ\mathrm C$,
$$\mathrm{pH}+\mathrm{pOH}=\mathrm pK_\mathrm w=14.00.$$
:::

The minus sign makes the values positive in common solutions. At $25\,^\circ\mathrm C$ a neutral solution has pH $7$, an acidic solution a pH below $7$, a basic solution a pH above $7$. The scale is logarithmic: one unit of pH less means a concentration of oxonium ion ten times greater. Lemon juice, with a pH around $2.3$, contains about $5\times10^{-3}\un{mol/L}$ of oxonium ion, more than a hundred thousand times as much as blood, with pH $7.4$.

::: figura scala
{"w":660,"h":240,"items":[{"t":"rect","p":[50,56,160,28],"c":"force4","r":0},{"t":"rect","p":[210,56,120,28],"c":"force","r":0},{"t":"rect","p":[330,56,120,28],"c":"force3","r":0},{"t":"rect","p":[450,56,160,28],"c":"force2","r":0},{"t":"line","p":[50,84,50,90],"c":"ax","w":1.2},{"t":"text","p":[50,106],"s":"0","c":"muted","size":12},{"t":"line","p":[130,84,130,90],"c":"ax","w":1.2},{"t":"text","p":[130,106],"s":"2","c":"muted","size":12},{"t":"line","p":[210,84,210,90],"c":"ax","w":1.2},{"t":"text","p":[210,106],"s":"4","c":"muted","size":12},{"t":"line","p":[290,84,290,90],"c":"ax","w":1.2},{"t":"text","p":[290,106],"s":"6","c":"muted","size":12},{"t":"line","p":[370,84,370,90],"c":"ax","w":1.2},{"t":"text","p":[370,106],"s":"8","c":"muted","size":12},{"t":"line","p":[450,84,450,90],"c":"ax","w":1.2},{"t":"text","p":[450,106],"s":"10","c":"muted","size":12},{"t":"line","p":[530,84,530,90],"c":"ax","w":1.2},{"t":"text","p":[530,106],"s":"12","c":"muted","size":12},{"t":"line","p":[610,84,610,90],"c":"ax","w":1.2},{"t":"text","p":[610,106],"s":"14","c":"muted","size":12},{"t":"text","p":[330,44],"s":"atom","c":"ax","size":12},{"t":"text","p":[90,44],"s":"acid","c":"force4","size":12},{"t":"text","p":[570,44],"s":"basic","c":"force2","size":12},{"t":"line","p":[110,84,110,118],"c":"muted","w":1,"dash":true},{"t":"circle","p":[110,70,3.5],"c":"ax"},{"t":"text","p":[110,130],"s":"gastric juice","c":"ax","size":11},{"t":"line","p":[142,84,142,140],"c":"muted","w":1,"dash":true},{"t":"circle","p":[142,70,3.5],"c":"ax"},{"t":"text","p":[142,152],"s":"lemon","c":"ax","size":11},{"t":"line","p":[162,84,162,162],"c":"muted","w":1,"dash":true},{"t":"circle","p":[162,70,3.5],"c":"ax"},{"t":"text","p":[162,174],"s":"vinegar","c":"ax","size":11},{"t":"line","p":[250,84,250,118],"c":"muted","w":1,"dash":true},{"t":"circle","p":[250,70,3.5],"c":"ax"},{"t":"text","p":[250,130],"s":"coffee","c":"ax","size":11},{"t":"line","p":[314,84,314,140],"c":"muted","w":1,"dash":true},{"t":"circle","p":[314,70,3.5],"c":"ax"},{"t":"text","p":[314,152],"s":"milk","c":"ax","size":11},{"t":"line","p":[346,84,346,162],"c":"muted","w":1,"dash":true},{"t":"circle","p":[346,70,3.5],"c":"ax"},{"t":"text","p":[346,174],"s":"blood","c":"ax","size":11},{"t":"line","p":[374,84,374,118],"c":"muted","w":1,"dash":true},{"t":"circle","p":[374,70,3.5],"c":"ax"},{"t":"text","p":[374,130],"s":"sea","c":"ax","size":11},{"t":"line","p":[382,84,382,140],"c":"muted","w":1,"dash":true},{"t":"circle","p":[382,70,3.5],"c":"ax"},{"t":"text","p":[382,152],"s":"bicarbonate","c":"ax","size":11},{"t":"line","p":[510,84,510,118],"c":"muted","w":1,"dash":true},{"t":"circle","p":[510,70,3.5],"c":"ax"},{"t":"text","p":[510,130],"s":"ammonia","c":"ax","size":11},{"t":"line","p":[550,84,550,140],"c":"muted","w":1,"dash":true},{"t":"circle","p":[550,70,3.5],"c":"ax"},{"t":"text","p":[550,152],"s":"bleach","c":"ax","size":11},{"t":"text","p":[330,222],"s":"indicative values; each unit corresponds to a factor of 10 in [H₃O⁺]","c":"muted","size":11}]}
---
The pH scale with some indicative values for common substances. The real values vary from one sample to another: gastric juice, for example, ranges from about $1$ to about $3$; blood is kept between $7.35$ and $7.45$.
:::

::: metodo Passing from concentration to pH and vice versa
1. From concentration to pH: $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$. The decimal digits of the pH correspond to the significant figures of the concentration: $[\mathrm{H_3O^+}]=2.5\times10^{-4}\un{M}$ gives $\mathrm{pH}=3.60$.
2. From pH to concentration: $[\mathrm{H_3O^+}]=10^{-\mathrm{pH}}$. A pH of $8.30$ corresponds to $[\mathrm{H_3O^+}]=5.0\times10^{-9}\un{M}$.
3. For bases it is best to calculate first $[\mathrm{OH^-}]$ and the pOH, then $\mathrm{pH}=14.00-\mathrm{pOH}$.
:::

The pH is measured in two ways. **Indicators**, substances that change colour with pH, give a quick estimate, and indicator papers, soaked in a mixture of indicators, give it to within about one unit. The **pH meter** measures the potential difference between a glass electrode, sensitive to the oxonium ion, and a reference electrode, and gives the pH to two decimal places; how it works will be explained in the chapter [Oxidation, reduction and electrochemistry](unit:chemistry-23).

## Strong acids and strong bases {#forti}

A **strong acid** donates its proton to water practically completely: in dilute solution no undissociated molecules are left. The common strong acids are six: hydrochloric $\mathrm{HCl}$, hydrobromic $\mathrm{HBr}$, hydriodic $\mathrm{HI}$, nitric $\mathrm{HNO_3}$, perchloric $\mathrm{HClO_4}$ and sulfuric $\mathrm{H_2SO_4}$, the last only for its first proton. The common **strong bases** are the hydroxides of the alkali metals, such as $\mathrm{NaOH}$ and $\mathrm{KOH}$, and those of the heavier alkaline earth metals, $\mathrm{Ca(OH)_2}$, $\mathrm{Sr(OH)_2}$ and $\mathrm{Ba(OH)_2}$, which dissociate completely in the part that dissolves.

For a strong acid or base the calculation of the pH is direct: the concentration of the oxonium ion, or of the hydroxide ion, coincides with that of the solute, multiplied by the number of ions that each unit releases.

- $0.025\un{M}$ hydrochloric acid: $[\mathrm{H_3O^+}]=0.025\un{M}$ and $\mathrm{pH}=1.60$.
- $0.0050\un{M}$ barium hydroxide: each unit releases two hydroxide ions, $[\mathrm{OH^-}]=0.010\un{M}$, $\mathrm{pOH}=2.00$ and $\mathrm{pH}=12.00$.
- Two grams of sodium hydroxide in $500\un{mL}$ of solution: $0.050\un{mol}$ in $0.500\un{L}$, that is, $[\mathrm{OH^-}]=0.100\un{M}$ and $\mathrm{pH}=13.00$.

The contribution of water, $10^{-7}\un{M}$, is negligible as long as the concentration of the acid or base is much greater. For very dilute solutions, around $10^{-7}\un{M}$ or less, it must be taken into account: a $1.0\times10^{-8}\un{M}$ solution of hydrochloric acid has a pH just below $7$, and the calculation that shows this is one of the exercises of the chapter.

When a strong acid and a strong base are mixed, they neutralise each other in the stoichiometric ratio, and the pH depends on which of the two is in excess. On combining $100\un{mL}$ of $0.050\un{M}$ hydrochloric acid and $100\un{mL}$ of $0.040\un{M}$ sodium hydroxide, $4.0\un{mmol}$ of hydroxide ions neutralise as many oxonium ions, and $1.0\un{mmol}$ of oxonium ion are left in $200\un{mL}$: $[\mathrm{H_3O^+}]=5.0\times10^{-3}\un{M}$, $\mathrm{pH}=2.30$.

## Weak acids and the acidity constant {#deboli}

Most acids are **weak**: in water they donate their proton only in part, and an equilibrium is established between the undissociated acid and its ions,

$$\mathrm{HA(aq)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{H_3O^+(aq)}+\mathrm{A^-(aq)}.$$

::: definizione Acidity constant
$$K_\mathrm a=\frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]},\qquad\mathrm pK_\mathrm a=-\log K_\mathrm a.$$
The larger $K_\mathrm a$, that is, the smaller $\mathrm pK_\mathrm a$, the stronger the acid.
:::

| acid | $K_\mathrm a$ | $\mathrm pK_\mathrm a$ |
|---|---|---|
| hydrofluoric, $\mathrm{HF}$ | $6.6\times10^{-4}$ | $3.18$ |
| formic, $\mathrm{HCOOH}$ | $1.8\times10^{-4}$ | $3.74$ |
| acetic, $\mathrm{CH_3COOH}$ | $1.8\times10^{-5}$ | $4.74$ |
| hypochlorous, $\mathrm{HOCl}$ | $2.9\times10^{-8}$ | $7.54$ |
| hydrocyanic, $\mathrm{HCN}$ | $6.2\times10^{-10}$ | $9.21$ |

The values, at $25\,^\circ\mathrm C$, cover many orders of magnitude. Acetic acid, which gives vinegar its taste, is a typical weak acid; hydrocyanic acid is so weak that its solution is almost neutral.

::: esempio The pH of a solution of acetic acid
Calculate the pH and the fraction ionised of a $0.10\un{M}$ solution of acetic acid, with $K_\mathrm a=1.8\times10^{-5}$.

If $x$ is the concentration of acid that ionises, at equilibrium $[\mathrm{H_3O^+}]=[\mathrm{A^-}]=x$ and $[\mathrm{HA}]=0.10-x$:
$$\frac{x^2}{0.10-x}=1.8\times10^{-5}.$$
Since the constant is small, we assume $x\ll0.10$: then $x^2\simeq1.8\times10^{-6}$ and $x\simeq1.34\times10^{-3}\un{M}$. The fraction ionised is $1.3\%$, well below the limit of $5\%$, and the approximation is justified; the quadratic equation gives $x=1.33\times10^{-3}\un{M}$. The pH is $2.88$.
:::

The fraction ionised of a weak acid grows with dilution. With $[\mathrm{HA}]$ in the denominator and two concentrations in the numerator, on dilution the quotient decreases and the equilibrium shifts towards the ions, as Le Chatelier’s principle predicts. For acetic acid the fraction ionised goes from $1.3\%$ at $0.10\un{M}$ to $4.2\%$ at $0.010\un{M}$ and to $12.5\%$ at $0.0010\un{M}$; in these more dilute solutions the approximation $x\ll c$ begins to fail, and it is best to solve the quadratic equation.

::: figura ionizzazione
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":130,"sy":4.6,"xt":[[0.2,"10⁻⁴"],[1.2,"10⁻³"],[2.2,"10⁻²"],[3.2,"10⁻¹"],[4.2,"10⁰"]],"yt":[[10,"10"],[20,"20"],[30,"30"],[40,"40"]]},{"t":"text","p":[40,28],"s":"acid ionised (%)","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"analytical concentration (mol/L)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":130,"sy":4.6,"pts":[[0,41.0195081],[0.02,40.3220914],[0.04,39.6315642],[0.06,38.9480706],[0.08,38.2717442],[0.1,37.6027081],[0.12,36.9410753],[0.14,36.286949],[0.16,35.6404226],[0.18,35.0015802],[0.2,34.3704969],[0.22,33.7472388],[0.24,33.1318635],[0.26,32.5244203],[0.28,31.9249507],[0.3,31.3334882],[0.32,30.7500592],[0.34,30.1746827],[0.36,29.607371],[0.38,29.0481298],[0.4,28.4969585],[0.42,27.9538506],[0.44,27.4187937],[0.46,26.89177],[0.48,26.3727564],[0.5,25.8617251],[0.52,25.3586433],[0.54,24.8634739],[0.56,24.3761756],[0.58,23.8967031],[0.6,23.4250073],[0.62,22.9610355],[0.64,22.504732],[0.66,22.0560376],[0.68,21.6148904],[0.7,21.1812258],[0.72,20.7549767],[0.74,20.3360737],[0.76,19.9244449],[0.78,19.520017],[0.8,19.1227143],[0.82,18.7324598],[0.84,18.3491749],[0.86,17.9727797],[0.88,17.6031928],[0.9,17.2403319],[0.92,16.8841139],[0.94,16.5344545],[0.96,16.1912689],[0.98,15.8544716],[1,15.5239767],[1.02,15.1996978],[1.04,14.881548],[1.06,14.5694406],[1.08,14.2632884],[1.1,13.9630043],[1.12,13.6685011],[1.14,13.379692],[1.16,13.0964899],[1.18,12.8188083],[1.2,12.5465609],[1.22,12.2796617],[1.24,12.0180251],[1.26,11.761566],[1.28,11.5101997],[1.3,11.2638423],[1.32,11.0224102],[1.34,10.7858207],[1.36,10.5539914],[1.38,10.3268409],[1.4,10.1042885],[1.42,9.8862542],[1.44,9.6726587],[1.46,9.4634237],[1.48,9.2584716],[1.5,9.0577256],[1.52,8.8611098],[1.54,8.6685494],[1.56,8.4799703],[1.58,8.2952991],[1.6,8.1144638],[1.62,7.9373931],[1.64,7.7640164],[1.66,7.5942645],[1.68,7.4280687],[1.7,7.2653618],[1.72,7.1060769],[1.74,6.9501487],[1.76,6.7975123],[1.78,6.6481043],[1.8,6.5018618],[1.82,6.3587231],[1.84,6.2186275],[1.86,6.0815151],[1.88,5.9473271],[1.9,5.8160055],[1.92,5.6874933],[1.94,5.5617345],[1.96,5.438674],[1.98,5.3182576],[2,5.2004321],[2.02,5.0851451],[2.04,4.9723451],[2.06,4.8619815],[2.08,4.7540048],[2.1,4.6483661],[2.12,4.5450174],[2.14,4.4439118],[2.16,4.345003],[2.18,4.2482457],[2.2,4.1535952],[2.22,4.0610078],[2.24,3.9704408],[2.26,3.8818518],[2.28,3.7951996],[2.3,3.7104437],[2.32,3.6275442],[2.34,3.5464622],[2.36,3.4671593],[2.38,3.389598],[2.4,3.3137415],[2.42,3.2395537],[2.44,3.1669992],[2.46,3.0960432],[2.48,3.0266517],[2.5,2.9587914],[2.52,2.8924296],[2.54,2.8275342],[2.56,2.7640738],[2.58,2.7020176],[2.6,2.6413354],[2.62,2.5819978],[2.64,2.5239756],[2.66,2.4672406],[2.68,2.411765],[2.7,2.3575214],[2.72,2.3044833],[2.74,2.2526245],[2.76,2.2019194],[2.78,2.1523429],[2.8,2.1038705],[2.82,2.0564782],[2.84,2.0101424],[2.86,1.96484],[2.88,1.9205484],[2.9,1.8772457],[2.92,1.8349101],[2.94,1.7935204],[2.96,1.753056],[2.98,1.7134964],[3,1.6748219],[3.02,1.6370129],[3.04,1.6000505],[3.06,1.563916],[3.08,1.5285911],[3.1,1.494058],[3.12,1.4602993],[3.14,1.4272978],[3.16,1.3950367],[3.18,1.3634998],[3.2,1.332671],[3.22,1.3025346],[3.24,1.2730752],[3.26,1.2442779],[3.28,1.216128],[3.3,1.188611],[3.32,1.161713],[3.34,1.1354202],[3.36,1.1097191],[3.38,1.0845965],[3.4,1.0600397],[3.42,1.0360359],[3.44,1.0125728],[3.46,0.9896385],[3.48,0.967221],[3.5,0.945309],[3.52,0.923891],[3.54,0.902956],[3.56,0.8824933],[3.58,0.8624923],[3.6,0.8429427],[3.62,0.8238344],[3.64,0.8051574],[3.66,0.7869022],[3.68,0.7690593],[3.7,0.7516194],[3.72,0.7345735],[3.74,0.7179128],[3.76,0.7016287],[3.78,0.6857126],[3.8,0.6701563],[3.82,0.6549518],[3.84,0.6400912],[3.86,0.6255666],[3.88,0.6113707],[3.9,0.5974959],[3.92,0.583935],[3.94,0.5706811],[3.96,0.5577271],[3.98,0.5450664],[4,0.5326923],[4.02,0.5205984],[4.04,0.5087784],[4.06,0.497226],[4.08,0.4859353],[4.1,0.4749004],[4.12,0.4641155],[4.14,0.453575],[4.16,0.4432733],[4.18,0.4332051],[4.2,0.423365]],"c":"force2","w":2.6},{"t":"circle","p":[236,192.3,4.5],"c":"force4"},{"t":"text","p":[244,184.3],"s":"12.5 %","c":"ax","size":11,"a":"start"},{"t":"circle","p":[366,230.9,4.5],"c":"force4"},{"t":"text","p":[374,222.9],"s":"4.2 %","c":"ax","size":11,"a":"start"},{"t":"circle","p":[496,243.9,4.5],"c":"force4"},{"t":"text","p":[504,235.9],"s":"1.3 %","c":"ax","size":11,"a":"start"}]}
---
Percentage of acetic acid ionised as a function of the analytical concentration, on a logarithmic scale, at $25\,^\circ\mathrm C$. On dilution the fraction ionised grows; the pH grows all the same, because the total concentration decreases faster.
:::

## Weak bases {#basi-deboli}

A **weak base** accepts a proton from water only in part. For ammonia and for the amines, its organic derivatives,

$$\mathrm{B(aq)}+\mathrm{H_2O(l)}\rightleftharpoons\mathrm{BH^+(aq)}+\mathrm{OH^-(aq)},\qquad K_\mathrm b=\frac{[\mathrm{BH^+}][\mathrm{OH^-}]}{[\mathrm B]}.$$

Ammonia has $K_\mathrm b=1.8\times10^{-5}$, methylamine $\mathrm{CH_3NH_2}$ $4.2\times10^{-4}$, pyridine $1.5\times10^{-9}$. The calculation proceeds as for weak acids, with the hydroxide ion in place of the oxonium ion. A $0.10\un{M}$ solution of ammonia has, because of the numerical coincidence with acetic acid, $[\mathrm{OH^-}]=1.33\times10^{-3}\un{M}$, $\mathrm{pOH}=2.88$ and $\mathrm{pH}=11.12$. Many molecules of biological and pharmacological interest, such as caffeine, nicotine and morphine, contain nitrogen atoms with a lone pair of electrons, and are weak bases.

## Conjugate pairs and relative strength {#coniugate}

For a conjugate pair, the acidity constant of the acid and the basicity constant of the base are not independent. For acetic acid and the acetate ion,

$$K_\mathrm a=\frac{[\mathrm{H_3O^+}][\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}]},\qquad K_\mathrm b=\frac{[\mathrm{CH_3COOH}][\mathrm{OH^-}]}{[\mathrm{CH_3COO^-}]},$$

and the product of the two expressions simplifies to the ionic product of water.

::: legge Constants of a conjugate pair
For an acid and its conjugate base,
$$K_\mathrm aK_\mathrm b=K_\mathrm w,\qquad\mathrm pK_\mathrm a+\mathrm pK_\mathrm b=14.00\quad\text{a }25\,^\circ\mathrm C.$$
:::

The relation expresses in numbers an intuitive idea: the more readily an acid gives up its proton, the less its conjugate base tends to take it back. The conjugate base of a strong acid, such as the chloride ion, is so weak that in water it has no measurable basic behaviour. The conjugate base of a weak acid is a weak base: the acetate ion has $K_\mathrm b=K_\mathrm w/K_\mathrm a$, that is, $5.6\times10^{-10}$; the cyanide ion, conjugate of a much weaker acid, has $K_\mathrm b=1.6\times10^{-5}$, comparable to that of ammonia. In the same way the ammonium ion, conjugate acid of ammonia, has $K_\mathrm a=5.6\times10^{-10}$.

Acid–base reactions proceed preferentially in the direction that forms the weaker acid and the weaker base. The acetate ion reacts with the oxonium ion, a strong acid, to give acetic acid, a weak acid; for the same reason a strong acid releases the weak acid from its salts, and vinegar poured onto bicarbonate releases carbonic acid, which decomposes into water and carbon dioxide.

## Polyprotic acids {#poliprotici}

Some acids can donate more than one proton: they are called **polyprotic**. Carbonic acid donates two, phosphoric acid three. The protons come off one at a time, and each step has its own constant. For phosphoric acid, at $25\,^\circ\mathrm C$,

$$\begin{aligned}
\mathrm{H_3PO_4}+\mathrm{H_2O}&\rightleftharpoons\mathrm{H_3O^+}+\mathrm{H_2PO_4^-},&K_{\mathrm a1}&=7.1\times10^{-3},\\
\mathrm{H_2PO_4^-}+\mathrm{H_2O}&\rightleftharpoons\mathrm{H_3O^+}+\mathrm{HPO_4^{2-}},&K_{\mathrm a2}&=6.3\times10^{-8},\\
\mathrm{HPO_4^{2-}}+\mathrm{H_2O}&\rightleftharpoons\mathrm{H_3O^+}+\mathrm{PO_4^{3-}},&K_{\mathrm a3}&=4.2\times10^{-13}.
\end{aligned}$$

The successive constants decrease by many orders of magnitude, because removing a proton from a negative ion is more difficult than removing it from a neutral molecule, and becomes more difficult still as the negative charge grows. Two practical rules follow for solutions of a polyprotic acid: the oxonium ion comes almost entirely from the first ionisation, and the concentration of the anion formed in the second step is about equal to $K_{\mathrm a2}$.

::: esempio Phosphoric acid
In a $0.10\un{M}$ solution of phosphoric acid the first ionisation, with $x^2/(0.10-x)=7.1\times10^{-3}$, gives $x=0.023\un{M}$: the approximation $x\ll0.10$ fails, and the quadratic equation is needed. The pH is $1.63$. In the second step $[\mathrm{H_3O^+}]$ and $[\mathrm{H_2PO_4^-}]$ are almost equal and cancel, and $[\mathrm{HPO_4^{2-}}]\simeq K_{\mathrm a2}=6.3\times10^{-8}\un{M}$. The phosphate ion, from the third step, is present in traces, about $10^{-18}\un{M}$.
:::

The figure shows which form prevails at each pH. Each species dominates over an interval of about four or five units, and two successive forms are in equal amounts when the pH coincides with the $\mathrm pK_\mathrm a$ of the step that links them. At the pH of blood, $7.4$, the phosphates are present as $\mathrm{H_2PO_4^-}$ and $\mathrm{HPO_4^{2-}}$, in a ratio of about $2:3$; the chapter [Buffer solutions](unit:chemistry-22) will show why this pair is useful to cells.

::: figura fosforico
{"w":680,"h":306,"items":[{"t":"axes","o":[80,250],"x":[560,""],"y":[215,""],"sx":40,"sy":200,"xt":[[2,"2"],[4,"4"],[6,"6"],[8,"8"],[10,"10"],[12,"12"],[14,"14"]],"yt":[[0.25,"0.25"],[0.5,"0.50"],[0.75,"0.75"],[1,"1.00"]]},{"t":"text","p":[40,20],"s":"fraction","c":"ax","size":12,"a":"start"},{"t":"text","p":[630,292],"s":"pH","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[0,0.9929501],[0.05,0.9920966],[0.1,0.9911408],[0.15,0.9900706],[0.2,0.9888725],[0.25,0.9875316],[0.3,0.9860315],[0.35,0.9843538],[0.4,0.9824781],[0.45,0.980382],[0.5,0.9780409],[0.55,0.9754273],[0.6,0.9725114],[0.65,0.9692604],[0.7,0.9656384],[0.75,0.9616067],[0.8,0.9571228],[0.85,0.9521414],[0.9,0.9466135],[0.95,0.9404871],[1,0.9337068],[1.05,0.9262146],[1.1,0.9179502],[1.15,0.9088511],[1.2,0.8988542],[1.25,0.887896],[1.3,0.8759146],[1.35,0.8628504],[1.4,0.8486485],[1.45,0.83326],[1.5,0.8166451],[1.55,0.7987743],[1.6,0.7796318],[1.65,0.7592171],[1.7,0.7375479],[1.75,0.7146615],[1.8,0.6906166],[1.85,0.6654937],[1.9,0.6393961],[1.95,0.612448],[2,0.5847938],[2.05,0.5565949],[2.1,0.5280266],[2.15,0.4992734],[2.2,0.470525],[2.25,0.4419709],[2.3,0.4137953],[2.35,0.3861728],[2.4,0.3592641],[2.45,0.3332126],[2.5,0.3081415],[2.55,0.284153],[2.6,0.2613264],[2.65,0.2397195],[2.7,0.2193684],[2.75,0.2002898],[2.8,0.1824826],[2.85,0.16593],[2.9,0.1506021],[2.95,0.1364585],[3,0.12345],[3.05,0.1115213],[3.1,0.1006129],[3.15,0.0906626],[3.2,0.0816069],[3.25,0.0733827],[3.3,0.0659276],[3.35,0.0591815],[3.4,0.0530864],[3.45,0.0475872],[3.5,0.0426318],[3.55,0.0381718],[3.6,0.0341615],[3.65,0.0305591],[3.7,0.0273257],[3.75,0.0244258],[3.8,0.0218265],[3.85,0.0194983],[3.9,0.0174139],[3.95,0.0155486],[4,0.0138803],[4.05,0.0123886],[4.1,0.0110553],[4.15,0.0098639],[4.2,0.0087997],[4.25,0.0078493],[4.3,0.0070008],[4.35,0.0062432],[4.4,0.0055671],[4.45,0.0049638],[4.5,0.0044254],[4.55,0.0039451],[4.6,0.0035166],[4.65,0.0031344],[4.7,0.0027936],[4.75,0.0024896],[4.8,0.0022185],[4.85,0.0019767],[4.9,0.0017612],[4.95,0.001569],[5,0.0013977],[5.05,0.0012449],[5.1,0.0011087],[5.15,0.0009873],[5.2,0.0008791],[5.25,0.0007826],[5.3,0.0006966],[5.35,0.00062],[5.4,0.0005517],[5.45,0.0004908],[5.5,0.0004365],[5.55,0.0003881],[5.6,0.000345],[5.65,0.0003066],[5.7,0.0002723],[5.75,0.0002418],[5.8,0.0002146],[5.85,0.0001904],[5.9,0.0001688],[5.95,0.0001496],[6,0.0001325],[6.05,0.0001172],[6.1,0.0001036],[6.15,0.0000916],[6.2,0.0000808],[6.25,0.0000712],[6.3,0.0000627],[6.35,0.0000551],[6.4,0.0000484],[6.45,0.0000424],[6.5,0.0000371],[6.55,0.0000324],[6.6,0.0000283],[6.65,0.0000246],[6.7,0.0000214],[6.75,0.0000185],[6.8,0.000016],[6.85,0.0000138],[6.9,0.0000118],[6.95,0.0000101],[7,0.0000086],[7.05,0.0000074],[7.1,0.0000062],[7.15,0.0000053],[7.2,0.0000044],[7.25,0.0000037],[7.3,0.0000031],[7.35,0.0000026],[7.4,0.0000022],[7.45,0.0000018],[7.5,0.0000015],[7.55,0.0000012],[7.6,0.000001],[7.65,8e-7],[7.7,7e-7],[7.75,6e-7],[7.8,4e-7],[7.85,4e-7],[7.9,3e-7],[7.95,2e-7],[8,2e-7],[8.05,2e-7],[8.1,1e-7],[8.15,1e-7],[8.2,1e-7],[8.25,1e-7],[8.3,1e-7],[8.35,0],[8.4,0],[8.45,0],[8.5,0],[8.55,0],[8.6,0],[8.65,0],[8.7,0],[8.75,0],[8.8,0],[8.85,0],[8.9,0],[8.95,0],[9,0],[9.05,0],[9.1,0],[9.15,0],[9.2,0],[9.25,0],[9.3,0],[9.35,0],[9.4,0],[9.45,0],[9.5,0],[9.55,0],[9.6,0],[9.65,0],[9.7,0],[9.75,0],[9.8,0],[9.85,0],[9.9,0],[9.95,0],[10,0],[10.05,0],[10.1,0],[10.15,0],[10.2,0],[10.25,0],[10.3,0],[10.35,0],[10.4,0],[10.45,0],[10.5,0],[10.55,0],[10.6,0],[10.65,0],[10.7,0],[10.75,0],[10.8,0],[10.85,0],[10.9,0],[10.95,0],[11,0],[11.05,0],[11.1,0],[11.15,0],[11.2,0],[11.25,0],[11.3,0],[11.35,0],[11.4,0],[11.45,0],[11.5,0],[11.55,0],[11.6,0],[11.65,0],[11.7,0],[11.75,0],[11.8,0],[11.85,0],[11.9,0],[11.95,0],[12,0],[12.05,0],[12.1,0],[12.15,0],[12.2,0],[12.25,0],[12.3,0],[12.35,0],[12.4,0],[12.45,0],[12.5,0],[12.55,0],[12.6,0],[12.65,0],[12.7,0],[12.75,0],[12.8,0],[12.85,0],[12.9,0],[12.95,0],[13,0],[13.05,0],[13.1,0],[13.15,0],[13.2,0],[13.25,0],[13.3,0],[13.35,0],[13.4,0],[13.45,0],[13.5,0],[13.55,0],[13.6,0],[13.65,0],[13.7,0],[13.75,0],[13.8,0],[13.85,0],[13.9,0],[13.95,0],[14,0]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[0,0.0070499],[0.05,0.0079034],[0.1,0.0088592],[0.15,0.0099294],[0.2,0.0111275],[0.25,0.0124684],[0.3,0.0139685],[0.35,0.0156462],[0.4,0.0175219],[0.45,0.019618],[0.5,0.0219591],[0.55,0.0245727],[0.6,0.0274886],[0.65,0.0307396],[0.7,0.0343616],[0.75,0.0383933],[0.8,0.0428772],[0.85,0.0478586],[0.9,0.0533865],[0.95,0.0595129],[1,0.0662932],[1.05,0.0737853],[1.1,0.0820498],[1.15,0.0911488],[1.2,0.1011457],[1.25,0.1121038],[1.3,0.1240852],[1.35,0.1371494],[1.4,0.1513513],[1.45,0.1667397],[1.5,0.1833546],[1.55,0.2012252],[1.6,0.2203677],[1.65,0.2407822],[1.7,0.2624512],[1.75,0.2853374],[1.8,0.3093822],[1.85,0.3345048],[1.9,0.3606021],[1.95,0.3875498],[2,0.4152036],[2.05,0.4434019],[2.1,0.4719697],[2.15,0.5007221],[2.2,0.5294697],[2.25,0.5580229],[2.3,0.5861974],[2.35,0.6138186],[2.4,0.6407258],[2.45,0.6667756],[2.5,0.6918447],[2.55,0.715831],[2.6,0.7386551],[2.65,0.7602591],[2.7,0.780607],[2.75,0.7996818],[2.8,0.8174849],[2.85,0.8340328],[2.9,0.8493554],[2.95,0.863493],[3,0.8764948],[3.05,0.8884159],[3.1,0.8993157],[3.15,0.9092565],[3.2,0.9183014],[3.25,0.9265135],[3.3,0.933955],[3.35,0.9406858],[3.4,0.9467638],[3.45,0.9522438],[3.5,0.9571775],[3.55,0.9616133],[3.6,0.9655963],[3.65,0.9691681],[3.7,0.9723672],[3.75,0.9752287],[3.8,0.9777848],[3.85,0.9800646],[3.9,0.9820947],[3.95,0.9838989],[4,0.9854989],[4.05,0.9869138],[4.1,0.988161],[4.15,0.9892557],[4.2,0.9902116],[4.25,0.9910404],[4.3,0.9917526],[4.35,0.9923572],[4.4,0.9928617],[4.45,0.9932726],[4.5,0.9935951],[4.55,0.9938334],[4.6,0.9939904],[4.65,0.9940682],[4.7,0.9940677],[4.75,0.993989],[4.8,0.993831],[4.85,0.9935918],[4.9,0.9932682],[4.95,0.9928562],[5,0.9923505],[5.05,0.9917447],[5.1,0.9910312],[5.15,0.9902009],[5.2,0.9892435],[5.25,0.988147],[5.3,0.9868979],[5.35,0.9854808],[5.4,0.9838786],[5.45,0.9820717],[5.5,0.9800388],[5.55,0.9777559],[5.6,0.9751963],[5.65,0.972331],[5.7,0.9691276],[5.75,0.9655511],[5.8,0.9615629],[5.85,0.9571214],[5.9,0.9521814],[5.95,0.9466946],[6,0.9406091],[6.05,0.9338701],[6.1,0.9264198],[6.15,0.9181981],[6.2,0.9091428],[6.25,0.8991909],[6.3,0.8882792],[6.35,0.8763455],[6.4,0.8633304],[6.45,0.8491788],[6.5,0.8338418],[6.55,0.8172789],[6.6,0.7994606],[6.65,0.7803704],[6.7,0.7600074],[6.75,0.7383883],[6.8,0.7155499],[6.85,0.69155],[6.9,0.6664684],[6.95,0.6404074],[7,0.6134906],[7.05,0.5858617],[7.1,0.5576814],[7.15,0.5291246],[7.2,0.5003757],[7.25,0.4716242],[7.3,0.4430596],[7.35,0.4148665],[7.4,0.3872201],[7.45,0.3602815],[7.5,0.3341949],[7.55,0.3090845],[7.6,0.2850529],[7.65,0.2621807],[7.7,0.2405263],[7.75,0.2201268],[7.8,0.2009994],[7.85,0.1831437],[7.9,0.1665435],[7.95,0.1511695],[8,0.1369813],[8.05,0.1239303],[8.1,0.1119614],[8.15,0.101015],[8.2,0.0910291],[8.25,0.0819404],[8.3,0.0736854],[8.35,0.0662021],[8.4,0.0594299],[8.45,0.0533108],[8.5,0.0477897],[8.55,0.0428145],[8.6,0.0383363],[8.65,0.0343096],[8.7,0.0306923],[8.75,0.0274455],[8.8,0.0245333],[8.85,0.0219232],[8.9,0.019585],[8.95,0.0174917],[9,0.0156185],[9.05,0.013943],[9.1,0.0124449],[9.15,0.0111058],[9.2,0.0099094],[9.25,0.0088405],[9.3,0.007886],[9.35,0.0070337],[9.4,0.0062729],[9.45,0.0055938],[9.5,0.0049878],[9.55,0.0044471],[9.6,0.0039647],[9.65,0.0035343],[9.7,0.0031505],[9.75,0.0028081],[9.8,0.0025028],[9.85,0.0022305],[9.9,0.0019877],[9.95,0.0017712],[10,0.0015782],[10.05,0.0014061],[10.1,0.0012526],[10.15,0.0011158],[10.2,0.0009939],[10.25,0.0008852],[10.3,0.0007883],[10.35,0.0007019],[10.4,0.0006249],[10.45,0.0005563],[10.5,0.0004951],[10.55,0.0004406],[10.6,0.000392],[10.65,0.0003487],[10.7,0.0003101],[10.75,0.0002757],[10.8,0.000245],[10.85,0.0002177],[10.9,0.0001933],[10.95,0.0001716],[11,0.0001523],[11.05,0.0001351],[11.1,0.0001197],[11.15,0.0001061],[11.2,0.0000939],[11.25,0.0000831],[11.3,0.0000734],[11.35,0.0000648],[11.4,0.0000572],[11.45,0.0000504],[11.5,0.0000443],[11.55,0.0000389],[11.6,0.0000342],[11.65,0.0000299],[11.7,0.0000262],[11.75,0.0000228],[11.8,0.0000199],[11.85,0.0000173],[11.9,0.000015],[11.95,0.000013],[12,0.0000112],[12.05,0.0000096],[12.1,0.0000082],[12.15,0.0000071],[12.2,0.000006],[12.25,0.0000051],[12.3,0.0000043],[12.35,0.0000037],[12.4,0.0000031],[12.45,0.0000026],[12.5,0.0000022],[12.55,0.0000018],[12.6,0.0000015],[12.65,0.0000012],[12.7,0.000001],[12.75,8e-7],[12.8,7e-7],[12.85,6e-7],[12.9,5e-7],[12.95,4e-7],[13,3e-7],[13.05,2e-7],[13.1,2e-7],[13.15,2e-7],[13.2,1e-7],[13.25,1e-7],[13.3,1e-7],[13.35,1e-7],[13.4,1e-7],[13.45,0],[13.5,0],[13.55,0],[13.6,0],[13.65,0],[13.7,0],[13.75,0],[13.8,0],[13.85,0],[13.9,0],[13.95,0],[14,0]],"c":"force","w":2.4},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[0,0],[0.05,0],[0.1,0],[0.15,0],[0.2,0],[0.25,0],[0.3,0],[0.35,0],[0.4,0],[0.45,0],[0.5,0],[0.55,0],[0.6,0],[0.65,0],[0.7,0],[0.75,0],[0.8,0],[0.85,0],[0.9,0],[0.95,0],[1,0],[1.05,1e-7],[1.1,1e-7],[1.15,1e-7],[1.2,1e-7],[1.25,1e-7],[1.3,2e-7],[1.35,2e-7],[1.4,2e-7],[1.45,3e-7],[1.5,4e-7],[1.55,4e-7],[1.6,6e-7],[1.65,7e-7],[1.7,8e-7],[1.75,0.000001],[1.8,0.0000012],[1.85,0.0000015],[1.9,0.0000018],[1.95,0.0000022],[2,0.0000026],[2.05,0.0000031],[2.1,0.0000037],[2.15,0.0000045],[2.2,0.0000053],[2.25,0.0000063],[2.3,0.0000074],[2.35,0.0000087],[2.4,0.0000101],[2.45,0.0000118],[2.5,0.0000138],[2.55,0.000016],[2.6,0.0000185],[2.65,0.0000214],[2.7,0.0000246],[2.75,0.0000283],[2.8,0.0000325],[2.85,0.0000372],[2.9,0.0000425],[2.95,0.0000485],[3,0.0000552],[3.05,0.0000628],[3.1,0.0000713],[3.15,0.0000809],[3.2,0.0000917],[3.25,0.0001038],[3.3,0.0001174],[3.35,0.0001327],[3.4,0.0001498],[3.45,0.0001691],[3.5,0.0001907],[3.55,0.000215],[3.6,0.0002422],[3.65,0.0002727],[3.7,0.000307],[3.75,0.0003455],[3.8,0.0003887],[3.85,0.0004371],[3.9,0.0004915],[3.95,0.0005524],[4,0.0006209],[4.05,0.0006976],[4.1,0.0007837],[4.15,0.0008803],[4.2,0.0009887],[4.25,0.0011103],[4.3,0.0012466],[4.35,0.0013996],[4.4,0.0015712],[4.45,0.0017636],[4.5,0.0019795],[4.55,0.0022215],[4.6,0.002493],[4.65,0.0027974],[4.7,0.0031387],[4.75,0.0035215],[4.8,0.0039505],[4.85,0.0044315],[4.9,0.0049706],[4.95,0.0055748],[5,0.0062518],[5.05,0.0070104],[5.1,0.0078601],[5.15,0.0088118],[5.2,0.0098774],[5.25,0.0110704],[5.3,0.0124055],[5.35,0.0138992],[5.4,0.0155698],[5.45,0.0174375],[5.5,0.0195247],[5.55,0.021856],[5.6,0.0244587],[5.65,0.0273624],[5.7,0.0306],[5.75,0.0342071],[5.8,0.0382224],[5.85,0.0426882],[5.9,0.0476497],[5.95,0.0531558],[6,0.0592584],[6.05,0.0660126],[6.1,0.0734765],[6.15,0.0817103],[6.2,0.0907763],[6.25,0.1007378],[6.3,0.111658],[6.35,0.1235993],[6.4,0.136621],[6.45,0.1507786],[6.5,0.1661209],[6.55,0.1826884],[6.6,0.2005107],[6.65,0.2196046],[6.7,0.2399708],[6.75,0.2615926],[6.8,0.2844333],[6.85,0.3084353],[6.9,0.3335187],[6.95,0.3595811],[7,0.3864991],[7.05,0.414129],[7.1,0.44231],[7.15,0.4708673],[7.2,0.4996165],[7.25,0.5283681],[7.3,0.5569326],[7.35,0.5851254],[7.4,0.6127713],[7.45,0.6397091],[7.5,0.6657948],[7.55,0.690904],[7.6,0.7149341],[7.65,0.7378046],[7.7,0.759457],[7.75,0.7798542],[7.8,0.798979],[7.85,0.8168316],[7.9,0.8334284],[7.95,0.8487985],[8,0.8629823],[8.05,0.8760282],[8.1,0.8879915],[8.15,0.8989315],[8.2,0.9089103],[8.25,0.917991],[8.3,0.9262369],[8.35,0.9337101],[8.4,0.9404709],[8.45,0.9465771],[8.5,0.9520838],[8.55,0.9570429],[8.6,0.9615029],[8.65,0.9655092],[8.7,0.9691037],[8.75,0.9723249],[8.8,0.9752082],[8.85,0.9777861],[8.9,0.980088],[8.95,0.9821406],[9,0.9839682],[9.05,0.9855925],[9.1,0.9870332],[9.15,0.9883078],[9.2,0.989432],[9.25,0.9904197],[9.3,0.9912833],[9.35,0.9920335],[9.4,0.9926798],[9.45,0.9932305],[9.5,0.9936924],[9.55,0.9940715],[9.6,0.9943727],[9.65,0.9945997],[9.7,0.9947556],[9.75,0.9948422],[9.8,0.9948608],[9.85,0.9948116],[9.9,0.9946938],[9.95,0.9945061],[10,0.994246],[10.05,0.9939102],[10.1,0.9934943],[10.15,0.9929931],[10.2,0.9924001],[10.25,0.991708],[10.3,0.9909078],[10.35,0.9899896],[10.4,0.9889418],[10.45,0.9877515],[10.5,0.9864039],[10.55,0.9848825],[10.6,0.9831689],[10.65,0.9812425],[10.7,0.9790804],[10.75,0.9766573],[10.8,0.9739452],[10.85,0.9709134],[10.9,0.9675282],[10.95,0.9637526],[11,0.9595467],[11.05,0.954867],[11.1,0.9496668],[11.15,0.9438958],[11.2,0.9375009],[11.25,0.9304256],[11.3,0.9226109],[11.35,0.9139956],[11.4,0.904517],[11.45,0.8941118],[11.5,0.882717],[11.55,0.8702718],[11.6,0.8567183],[11.65,0.8420041],[11.7,0.8260842],[11.75,0.808923],[11.8,0.7904968],[11.85,0.7707963],[11.9,0.7498288],[11.95,0.7276203],[12,0.7042175],[12.05,0.6796886],[12.1,0.6541244],[12.15,0.6276373],[12.2,0.6003608],[12.25,0.5724471],[12.3,0.5440643],[12.35,0.5153922],[12.4,0.4866183],[12.45,0.4579328],[12.5,0.4295234],[12.55,0.4015708],[12.6,0.3742439],[12.65,0.3476961],[12.7,0.3220623],[12.75,0.2974565],[12.8,0.2739708],[12.85,0.2516752],[12.9,0.2306177],[12.95,0.2108257],[13,0.1923076],[13.05,0.1750554],[13.1,0.159046],[13.15,0.1442448],[13.2,0.1306071],[13.25,0.1180808],[13.3,0.1066086],[13.35,0.0961295],[13.4,0.0865807],[13.45,0.0778986],[13.5,0.0700203],[13.55,0.0628845],[13.6,0.0564318],[13.65,0.0506055],[13.7,0.0453518],[13.75,0.0406201],[13.8,0.0363634],[13.85,0.0325375],[13.9,0.0291021],[13.95,0.0260196],[14,0.0232558]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[0,0],[0.05,0],[0.1,0],[0.15,0],[0.2,0],[0.25,0],[0.3,0],[0.35,0],[0.4,0],[0.45,0],[0.5,0],[0.55,0],[0.6,0],[0.65,0],[0.7,0],[0.75,0],[0.8,0],[0.85,0],[0.9,0],[0.95,0],[1,0],[1.05,0],[1.1,0],[1.15,0],[1.2,0],[1.25,0],[1.3,0],[1.35,0],[1.4,0],[1.45,0],[1.5,0],[1.55,0],[1.6,0],[1.65,0],[1.7,0],[1.75,0],[1.8,0],[1.85,0],[1.9,0],[1.95,0],[2,0],[2.05,0],[2.1,0],[2.15,0],[2.2,0],[2.25,0],[2.3,0],[2.35,0],[2.4,0],[2.45,0],[2.5,0],[2.55,0],[2.6,0],[2.65,0],[2.7,0],[2.75,0],[2.8,0],[2.85,0],[2.9,0],[2.95,0],[3,0],[3.05,0],[3.1,0],[3.15,0],[3.2,0],[3.25,0],[3.3,0],[3.35,0],[3.4,0],[3.45,0],[3.5,0],[3.55,0],[3.6,0],[3.65,0],[3.7,0],[3.75,0],[3.8,0],[3.85,0],[3.9,0],[3.95,0],[4,0],[4.05,0],[4.1,0],[4.15,0],[4.2,0],[4.25,0],[4.3,0],[4.35,0],[4.4,0],[4.45,0],[4.5,0],[4.55,0],[4.6,0],[4.65,0],[4.7,0],[4.75,0],[4.8,0],[4.85,0],[4.9,0],[4.95,0],[5,0],[5.05,0],[5.1,0],[5.15,0],[5.2,0],[5.25,0],[5.3,0],[5.35,0],[5.4,0],[5.45,0],[5.5,0],[5.55,0],[5.6,0],[5.65,0],[5.7,0],[5.75,0],[5.8,0],[5.85,0],[5.9,0],[5.95,0],[6,0],[6.05,0],[6.1,0],[6.15,0],[6.2,1e-7],[6.25,1e-7],[6.3,1e-7],[6.35,1e-7],[6.4,1e-7],[6.45,2e-7],[6.5,2e-7],[6.55,3e-7],[6.6,3e-7],[6.65,4e-7],[6.7,5e-7],[6.75,6e-7],[6.8,8e-7],[6.85,9e-7],[6.9,0.0000011],[6.95,0.0000013],[7,0.0000016],[7.05,0.000002],[7.1,0.0000023],[7.15,0.0000028],[7.2,0.0000033],[7.25,0.0000039],[7.3,0.0000047],[7.35,0.0000055],[7.4,0.0000065],[7.45,0.0000076],[7.5,0.0000088],[7.55,0.0000103],[7.6,0.000012],[7.65,0.0000138],[7.7,0.000016],[7.75,0.0000184],[7.8,0.0000212],[7.85,0.0000243],[7.9,0.0000278],[7.95,0.0000318],[8,0.0000362],[8.05,0.0000413],[8.1,0.000047],[8.15,0.0000533],[8.2,0.0000605],[8.25,0.0000686],[8.3,0.0000776],[8.35,0.0000878],[8.4,0.0000992],[8.45,0.000112],[8.5,0.0001265],[8.55,0.0001426],[8.6,0.0001608],[8.65,0.0001811],[8.7,0.000204],[8.75,0.0002296],[8.8,0.0002584],[8.85,0.0002907],[8.9,0.000327],[8.95,0.0003676],[9,0.0004133],[9.05,0.0004645],[9.1,0.0005219],[9.15,0.0005863],[9.2,0.0006586],[9.25,0.0007397],[9.3,0.0008307],[9.35,0.0009328],[9.4,0.0010473],[9.45,0.0011757],[9.5,0.0013198],[9.55,0.0014814],[9.6,0.0016626],[9.65,0.0018659],[9.7,0.0020939],[9.75,0.0023497],[9.8,0.0026364],[9.85,0.0029579],[9.9,0.0033185],[9.95,0.0037227],[10,0.0041758],[10.05,0.0046838],[10.1,0.0052531],[10.15,0.0058911],[10.2,0.006606],[10.25,0.0074068],[10.3,0.0083039],[10.35,0.0093085],[10.4,0.0104333],[10.45,0.0116922],[10.5,0.013101],[10.55,0.0146769],[10.6,0.0164391],[10.65,0.0184088],[10.7,0.0206095],[10.75,0.023067],[10.8,0.0258098],[10.85,0.0288689],[10.9,0.0322785],[10.95,0.0360757],[11,0.040301],[11.05,0.0449979],[11.1,0.0502135],[11.15,0.0559981],[11.2,0.0624052],[11.25,0.0694914],[11.3,0.0773157],[11.35,0.0859396],[11.4,0.0954258],[11.45,0.1058379],[11.5,0.1172386],[11.55,0.1296893],[11.6,0.1432476],[11.65,0.157966],[11.7,0.1738896],[11.75,0.1910542],[11.8,0.2094833],[11.85,0.2291864],[11.9,0.2501563],[11.95,0.2723668],[12,0.2957713],[12.05,0.3203017],[12.1,0.3458674],[12.15,0.3723557],[12.2,0.3996332],[12.25,0.4275478],[12.3,0.4559314],[12.35,0.4846041],[12.4,0.5133786],[12.45,0.5420646],[12.5,0.5704744],[12.55,0.5984274],[12.6,0.6257546],[12.65,0.6523026],[12.7,0.6779367],[12.75,0.7025427],[12.8,0.7260285],[12.85,0.7483242],[12.9,0.7693818],[12.95,0.789174],[13,0.8076921],[13.05,0.8249444],[13.1,0.8409538],[13.15,0.855755],[13.2,0.8693928],[13.25,0.8819191],[13.3,0.8933913],[13.35,0.9038704],[13.4,0.9134193],[13.45,0.9221014],[13.5,0.9299796],[13.55,0.9371154],[13.6,0.9435682],[13.65,0.9493945],[13.7,0.9546482],[13.75,0.9593799],[13.8,0.9636366],[13.85,0.9674624],[13.9,0.9708979],[13.95,0.9739804],[14,0.9767442]],"c":"force2","w":2.4},{"t":"text","p":[104,44],"s":"H₃PO₄","c":"force4","size":12},{"t":"text","p":[264,44],"s":"H₂PO₄⁻","c":"force","size":12},{"t":"text","p":[472,44],"s":"HPO₄²⁻","c":"force3","size":12},{"t":"text","p":[600,44],"s":"PO₄³⁻","c":"force2","size":12},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[2.15,0],[2.15,0.5]],"c":"muted","w":1,"dash":true},{"t":"text","p":[171,230],"s":"pKₐ₁","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[7.2,0],[7.2,0.5]],"c":"muted","w":1,"dash":true},{"t":"text","p":[373,230],"s":"pKₐ₂","c":"muted","size":11,"a":"start"},{"t":"plot","o":[80,250],"sx":40,"sy":200,"pts":[[12.38,0],[12.38,0.5]],"c":"muted","w":1,"dash":true},{"t":"text","p":[580.2,230],"s":"pKₐ₃","c":"muted","size":11,"a":"start"}]}
---
Fractions of the four forms of phosphoric acid as a function of pH, at $25\,^\circ\mathrm C$. The dashed lines mark the three $\mathrm pK_\mathrm a$, at which two successive forms are present in equal amounts.
:::

::: esempio The pH of rain
Even the cleanest rain is slightly acidic, because it dissolves the carbon dioxide of the air. With a partial pressure of $4.2\times10^{-4}\un{bar}$ and Henry’s constant of $0.034\un{mol/(L\,bar)}$ from the chapter [Chemical equilibrium](unit:chemistry-19), water in equilibrium with air contains $1.43\times10^{-5}\un{mol/L}$ of dissolved carbon dioxide. Treating the dissolved carbon dioxide as carbonic acid, with $K_{\mathrm a1}=4.4\times10^{-7}$,
$$[\mathrm{H_3O^+}]\simeq\sqrt{4.4\times10^{-7}\times1.43\times10^{-5}}=2.5\times10^{-6}\un{M},$$
and the pH is $5.60$. Rain with a pH below this value contains stronger acids, such as the sulfuric acid and nitric acid that form from the oxides of sulfur and nitrogen emitted by combustion: this is **acid rain**.
:::

Sulfuric acid is a special case: the first proton comes off completely, the second only in part, with $K_{\mathrm a2}=1.1\times10^{-2}$. In a $0.010\un{M}$ solution the second step adds a further $4.3\times10^{-3}\un{M}$ of oxonium ion, and the pH is $1.84$, lower than that of a strong monoprotic acid of the same concentration.

## Salts that change the pH {#sali}

A salt is formed by the cation of a base and the anion of an acid. Dissolved in water, it can give a neutral, acidic or basic solution, according to the behaviour of its ions.

- **Spectator ions.** The cations of the alkali metals and of the heavy alkaline earth metals, such as $\mathrm{Na^+}$, $\mathrm{K^+}$ and $\mathrm{Ca^{2+}}$, and the anions of strong acids, such as $\mathrm{Cl^-}$, $\mathrm{NO_3^-}$ and $\mathrm{ClO_4^-}$, do not react with water. Sodium chloride gives a neutral solution.
- **Basic anions.** The anions of weak acids, such as acetate, fluoride, cyanide and carbonate, are weak bases: a solution of sodium acetate is basic.
- **Acidic cations.** The ammonium ion and the cations of amines are weak acids. So are many small metal cations with a high charge, such as $\mathrm{Al^{3+}}$, $\mathrm{Fe^{3+}}$ and $\mathrm{Cr^{3+}}$: in water they are surrounded by water molecules, and the charge of the metal weakens the oxygen–hydrogen bonds of these molecules, which give up a proton easily. Solutions of ammonium chloride and of aluminium chloride are acidic.

::: esempio Two salts, two pHs
A $0.10\un{M}$ solution of ammonium chloride contains the ammonium ion, a weak acid with $K_\mathrm a=5.6\times10^{-10}$: $x^2\simeq5.6\times10^{-11}$, $[\mathrm{H_3O^+}]\simeq7.5\times10^{-6}\un{M}$, $\mathrm{pH}\simeq5.13$. A $0.10\un{M}$ solution of sodium acetate contains the acetate ion, a weak base with $K_\mathrm b=5.6\times10^{-10}$: $[\mathrm{OH^-}]\simeq7.5\times10^{-6}\un{M}$, $\mathrm{pOH}\simeq5.13$, $\mathrm{pH}\simeq8.87$. The two results are symmetrical with respect to $7$, because the two constants are equal.
:::

When both ions react with water, the pH depends on the comparison between the acidity constant of the cation and the basicity constant of the anion. Ammonium acetate gives an almost neutral solution, because the two constants coincide; ammonium cyanide gives a basic solution, because the cyanide ion is stronger as a base than the ammonium ion is as an acid.

## Structure and strength of acids {#struttura}

Why is hydrochloric acid strong and hydrofluoric acid weak? Why is perchloric acid much stronger than hypochlorous acid? The strength of an acid depends on how easily the bond that holds the proton breaks and on how stable the conjugate base left behind is.

**Binary acids.** In acids formed by hydrogen and one other element, the strength grows on going down a group of the periodic table: $\mathrm{HF}\ll\mathrm{HCl}<\mathrm{HBr}<\mathrm{HI}$. The decisive factor is the bond energy, which decreases rapidly because the halogen atom becomes larger; hydrofluoric acid has the strongest bond, and its weakness also depends on the hydrogen bonds between the undissociated acid, the fluoride ion and water. Along a period, instead, electronegativity counts: $\mathrm{CH_4}$ has no acidic properties in water, $\mathrm{NH_3}$ is an extremely weak acid, $\mathrm{H_2O}$ a slightly stronger one, $\mathrm{HF}$ a true weak acid.

**Oxoacids.** In acids in which the proton is bonded to an oxygen, itself bonded to a central atom, the strength grows with the electronegativity of the central atom and with the number of oxygen atoms bonded to it. The oxoacids of chlorine are the classic example: hypochlorous acid $\mathrm{HOCl}$ has $\mathrm pK_\mathrm a=7.54$, chlorous acid $\mathrm{HClO_2}$ about $1.96$, chloric acid $\mathrm{HClO_3}$ and perchloric acid $\mathrm{HClO_4}$ are strong. Each extra oxygen draws electron density from the oxygen–hydrogen bond and, in the conjugate base, spreads the negative charge over more atoms, stabilising it.

**Carboxylic acids.** The same effect of electron attraction, transmitted along the bonds, explains the increase in strength of acetic acids substituted with chlorine: $\mathrm pK_\mathrm a$ is $4.74$ for acetic acid, $2.85$ for chloroacetic acid, $1.26$ for dichloroacetic acid and $0.52$ for trichloroacetic acid. Each chlorine atom, highly electronegative, draws electron density from the carboxyl group and stabilises the anion.

## Lewis acids and bases {#lewis}

In the same year as Brønsted and Lowry, the American chemist Gilbert Newton Lewis proposed an even more general definition, based on pairs of electrons instead of protons.

::: definizione Acid and base according to Lewis
A **Lewis base** is a species that donates a pair of electrons to form a bond; a **Lewis acid** is a species that accepts a pair of electrons.
:::

Every Brønsted base is also a Lewis base, because to bind a proton it must offer it a pair of electrons; the proton is the simplest Lewis acid. The definition includes, however, many reactions without protons. Boron trifluoride, with only six electrons around the boron, accepts the lone pair of ammonia and forms an addition compound, $\mathrm{F_3B{-}NH_3}$. Metal cations are Lewis acids: the silver ion binds two ammonia molecules in the complex ion $[\mathrm{Ag(NH_3)_2}]^+$, the iron ions of haemoglobin bind oxygen, and the complex ions of the chapter [Solubility and heterogeneous equilibrium](unit:chemistry-13) are all products of reactions between Lewis acids and bases. Carbon dioxide too behaves as a Lewis acid when it reacts with the hydroxide ion to form the hydrogencarbonate ion.

## Indicators {#indicatori}

An **acid–base indicator** is a weak acid, or a weak base, in which the protonated form and the deprotonated form have different colours:

$$\mathrm{HIn}+\mathrm{H_2O}\rightleftharpoons\mathrm{H_3O^+}+\mathrm{In^-},\qquad\frac{[\mathrm{In^-}]}{[\mathrm{HIn}]}=\frac{K_\mathrm a}{[\mathrm{H_3O^+}]}.$$

The ratio between the two forms depends on the pH. When one form is at least ten times more abundant than the other, the eye sees only its colour; between these two extremes it sees a mixture. The **colour change** therefore takes place over an interval of about two units of pH centred on the $\mathrm pK_\mathrm a$ of the indicator. A small amount of indicator is enough to colour the solution without appreciably changing its pH.

::: figura indicatori
{"w":660,"h":290,"items":[{"t":"line","p":[170,236,620,236],"c":"ax","w":1.4},{"t":"line","p":[170,232,170,240],"c":"ax","w":1.2},{"t":"text","p":[170,258],"s":"0","c":"muted","size":12},{"t":"line","p":[234.3,232,234.3,240],"c":"ax","w":1.2},{"t":"text","p":[234.3,258],"s":"2","c":"muted","size":12},{"t":"line","p":[298.6,232,298.6,240],"c":"ax","w":1.2},{"t":"text","p":[298.6,258],"s":"4","c":"muted","size":12},{"t":"line","p":[362.9,232,362.9,240],"c":"ax","w":1.2},{"t":"text","p":[362.9,258],"s":"6","c":"muted","size":12},{"t":"line","p":[427.1,232,427.1,240],"c":"ax","w":1.2},{"t":"text","p":[427.1,258],"s":"8","c":"muted","size":12},{"t":"line","p":[491.4,232,491.4,240],"c":"ax","w":1.2},{"t":"text","p":[491.4,258],"s":"10","c":"muted","size":12},{"t":"line","p":[555.7,232,555.7,240],"c":"ax","w":1.2},{"t":"text","p":[555.7,258],"s":"12","c":"muted","size":12},{"t":"line","p":[620,232,620,240],"c":"ax","w":1.2},{"t":"text","p":[620,258],"s":"14","c":"muted","size":12},{"t":"text","p":[620,280],"s":"pH","c":"ax","size":13,"a":"end"},{"t":"text","p":[20,45],"s":"methyl orange","c":"ax","size":12,"a":"start"},{"t":"rect","p":[269.6,31,41.8,18],"c":"force3","r":3},{"t":"text","p":[263.6,45],"s":"red","c":"muted","size":11,"a":"end"},{"t":"text","p":[317.4,45],"s":"yellow","c":"muted","size":11,"a":"start"},{"t":"text","p":[20,91],"s":"methyl red","c":"ax","size":12,"a":"start"},{"t":"rect","p":[311.4,77,57.9,18],"c":"force3","r":3},{"t":"text","p":[305.4,91],"s":"red","c":"muted","size":11,"a":"end"},{"t":"text","p":[375.3,91],"s":"yellow","c":"muted","size":11,"a":"start"},{"t":"text","p":[20,137],"s":"bromothymol blue","c":"ax","size":12,"a":"start"},{"t":"rect","p":[362.9,123,51.4,18],"c":"force3","r":3},{"t":"text","p":[356.9,137],"s":"yellow","c":"muted","size":11,"a":"end"},{"t":"text","p":[420.3,137],"s":"blue","c":"muted","size":11,"a":"start"},{"t":"text","p":[20,183],"s":"phenolphthalein","c":"ax","size":12,"a":"start"},{"t":"rect","p":[433.6,169,57.9,18],"c":"force3","r":3},{"t":"text","p":[427.6,183],"s":"colourless","c":"muted","size":11,"a":"end"},{"t":"text","p":[497.4,183],"s":"pink","c":"muted","size":11,"a":"start"}]}
---
Ranges of colour change of four common indicators, with the colours of the acidic form on the left and of the basic form on the right. The choice of the indicator depends on the pH to be detected.
:::

Methyl orange changes between $3.1$ and $4.4$, bromothymol blue between $6.0$ and $7.6$, phenolphthalein between $8.2$ and $10.0$. By combining several indicators with different ranges we obtain the universal indicators of test papers, which take on a different colour at each unit of pH. The chapter [Buffer solutions](unit:chemistry-22) will use indicators to recognise the end of a titration.

::: quotidiano Red cabbage
The leaves of red cabbage, like bilberries, blackberries and the petals of many flowers, contain **anthocyanins**, pigments that are themselves acid–base indicators, with several forms of different colours. The cooking water of the cabbage is red in strongly acidic conditions, violet close to neutrality, blue and then green in basic conditions, yellow in strongly basic ones. A few drops of lemon juice, of vinegar, a solution of bicarbonate or of soap are enough to see an almost complete pH scale in the kitchen. The same pigments explain why hydrangeas change colour: the shade of the flowers depends on the acidity of the soil, which regulates the availability of the aluminium ions to which the pigments bind.
:::

::: storia From Arrhenius to Lewis
Antoine Lavoisier, at the end of the eighteenth century, thought that all acids contained oxygen, hence the name of the element, “generator of acids”. Humphry Davy showed in 1810 that muriatic acid, our hydrochloric acid, contains none, and that hydrogen is responsible for acidity. The modern explanation came with the theory of electrolytic dissociation of Svante Arrhenius, received with suspicion when it was presented in his thesis of 1884 and rewarded with the Nobel Prize in Chemistry in 1903. In 1909 Søren Sørensen introduced the pH scale. In 1923, within a few months of each other, Johannes Brønsted in Copenhagen and Thomas Lowry in Cambridge published the definition based on the proton, and Gilbert Lewis, in Berkeley, the one based on pairs of electrons, in the book *Valence and the Structure of Atoms and Molecules*. The three definitions still live side by side: each is the most convenient in a different field of chemistry.
:::

## Common mistakes {#errori}

::: errore Strong means concentrated
Strength and concentration are independent. A dilute strong acid, such as $0.0010\un{M}$ hydrochloric acid, has pH $3$; a concentrated weak acid, such as glacial acetic acid, is almost entirely undissociated. Strength concerns the fraction ionised, concentration the amount of solute.
:::

::: errore pH 7 is always neutrality
Neutrality corresponds to $[\mathrm{H_3O^+}]=[\mathrm{OH^-}]$. At $25\,^\circ\mathrm C$ this happens at pH $7.00$; at $37\,^\circ\mathrm C$ at pH $6.81$, at $100\,^\circ\mathrm C$ at about $6.13$.
:::

::: errore On diluting an acid the pH goes above 7
On diluting an acid the pH approaches $7$ without exceeding it, because the oxonium ion of water itself becomes the main part. A $10^{-8}\un{M}$ solution of hydrochloric acid has a pH just below $7$.
:::

::: errore All salts give neutral solutions
Sodium chloride gives a neutral solution; ammonium chloride an acidic solution, sodium acetate and sodium carbonate basic solutions. What counts is the acidic or basic behaviour of each ion.
:::

::: errore A weak base has a strong conjugate acid
The conjugate base of a weak acid is a weak base, and the conjugate acid of a weak base is a weak acid: the two constants are linked by $K_\mathrm aK_\mathrm b=K_\mathrm w$. Only strong acids have negligible conjugate bases.
:::

## Summary {#sintesi}

::: sintesi What to take with you
- Arrhenius: an acid releases $\mathrm{H^+}$ in water, a base $\mathrm{OH^-}$. Brønsted and Lowry: an acid donates a proton, a base accepts it. Lewis: a base donates a pair of electrons, an acid accepts it.
- Every Brønsted acid–base reaction involves two conjugate pairs.
- $K_\mathrm w=[\mathrm{H_3O^+}][\mathrm{OH^-}]=1.0\times10^{-14}$ at $25\,^\circ\mathrm C$; the value grows with temperature.
- $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$ and, at $25\,^\circ\mathrm C$, $\mathrm{pH}+\mathrm{pOH}=14.00$.
- Strong acids and bases ionise completely; for weak ones $K_\mathrm a$ and $K_\mathrm b$ hold, with $K_\mathrm aK_\mathrm b=K_\mathrm w$ for a conjugate pair.
- For a weak acid $[\mathrm{H_3O^+}]\simeq\sqrt{K_\mathrm ac}$ if the fraction ionised is less than $5\%$; the fraction ionised grows with dilution.
- In polyprotic acids the successive constants decrease a lot; the oxonium ion comes almost entirely from the first step.
- Salts give acidic, basic or neutral solutions according to the behaviour of their ions.
- An indicator changes colour over about two units of pH around its own $\mathrm pK_\mathrm a$.
:::

## Glossary {#glossario}

- **Arrhenius acid and base**: substances that in water release, respectively, hydrogen ions and hydroxide ions.
- **Brønsted–Lowry acid and base**: species that donate or accept a proton.
- **Lewis acid and base**: species that accept or donate a pair of electrons.
- **Oxonium ion**: $\mathrm{H_3O^+}$, form of the proton in water.
- **Conjugate pair**: acid and base that differ by one proton.
- **Amphiprotic species**: species that can behave as an acid or as a base.
- **Ionic product of water**: constant $K_\mathrm w=[\mathrm{H_3O^+}][\mathrm{OH^-}]$.
- **pH**: opposite of the decimal logarithm of the concentration of the oxonium ion.
- **Strong acid**: acid that in water donates its proton practically completely.
- **Acidity constant** and **basicity constant**: equilibrium constants of the reaction of a weak acid or base with water.
- **Fraction ionised**: ratio between the concentration of ionised acid and the analytical concentration.
- **Polyprotic acid**: acid that can donate more than one proton, one at a time.
- **Oxoacid**: acid in which the acidic proton is bonded to an oxygen atom.
- **Indicator**: weak acid or base with forms of different colours; it changes over a characteristic pH range.
- **Acid rain**: rain with a pH below about $5.6$ because of the presence of strong acids.

## Exercises {#esercizi}

The exercises are divided into three levels. Unless otherwise stated, the temperature is $25\,^\circ\mathrm C$, $K_\mathrm w=1.0\times10^{-14}$ and the constants are those of the text.

::: esercizio Conjugate pairs [base]
Identify the acid, the base and the two conjugate pairs in each reaction: (a) $\mathrm{HNO_2}+\mathrm{H_2O}\rightleftharpoons\mathrm{H_3O^+}+\mathrm{NO_2^-}$; (b) $\mathrm{HCO_3^-}+\mathrm{OH^-}\rightleftharpoons\mathrm{CO_3^{2-}}+\mathrm{H_2O}$; (c) $\mathrm{NH_4^+}+\mathrm{CN^-}\rightleftharpoons\mathrm{NH_3}+\mathrm{HCN}$.
>>> soluzione
(a) Acid $\mathrm{HNO_2}$, base $\mathrm{H_2O}$; pairs $\mathrm{HNO_2}/\mathrm{NO_2^-}$ and $\mathrm{H_3O^+}/\mathrm{H_2O}$. (b) Acid $\mathrm{HCO_3^-}$, base $\mathrm{OH^-}$; pairs $\mathrm{HCO_3^-}/\mathrm{CO_3^{2-}}$ and $\mathrm{H_2O}/\mathrm{OH^-}$. (c) Acid $\mathrm{NH_4^+}$, base $\mathrm{CN^-}$; pairs $\mathrm{NH_4^+}/\mathrm{NH_3}$ and $\mathrm{HCN}/\mathrm{CN^-}$.
:::

::: esercizio From pH to concentrations [base]
Calculate the pH of a solution with $[\mathrm{H_3O^+}]=3.2\times10^{-5}\un{M}$. Then calculate $[\mathrm{H_3O^+}]$ and $[\mathrm{OH^-}]$ in a solution with pH $9.25$.
>>> soluzione
$\mathrm{pH}=-\log(3.2\times10^{-5})=4.49$. With pH $9.25$, $[\mathrm{H_3O^+}]=10^{-9.25}=5.6\times10^{-10}\un{M}$ and $[\mathrm{OH^-}]=K_\mathrm w/[\mathrm{H_3O^+}]=1.8\times10^{-5}\un{M}$.
:::

::: esercizio Strong acids and bases [base]
Calculate the pH of: (a) $0.0040\un{M}$ nitric acid; (b) $0.025\un{M}$ potassium hydroxide; (c) $1.0\times10^{-3}\un{M}$ calcium hydroxide.
>>> soluzione
(a) $\mathrm{pH}=-\log0.0040=2.40$. (b) $\mathrm{pOH}=-\log0.025=1.60$, $\mathrm{pH}=12.40$. (c) Each unit releases two hydroxide ions: $[\mathrm{OH^-}]=2.0\times10^{-3}\un{M}$, $\mathrm{pOH}=2.70$, $\mathrm{pH}=11.30$.
:::

::: esercizio Acidic, basic or neutral [base]
Say whether aqueous solutions of the following salts are acidic, basic or neutral: $\mathrm{KNO_3}$, $\mathrm{NH_4NO_3}$, $\mathrm{Na_2CO_3}$, $\mathrm{NaF}$, $\mathrm{FeCl_3}$.
>>> soluzione
$\mathrm{KNO_3}$: neutral, both ions are spectators. $\mathrm{NH_4NO_3}$: acidic, because of the ammonium ion. $\mathrm{Na_2CO_3}$: basic, the carbonate ion is a base. $\mathrm{NaF}$: basic, fluoride is the conjugate base of a weak acid. $\mathrm{FeCl_3}$: acidic, because of the hydrated iron(III) ion.
:::

::: esercizio From the acidity constant to the basicity constant [base]
Calculate the basicity constant of the fluoride ion, knowing that hydrofluoric acid has $K_\mathrm a=6.6\times10^{-4}$, and the acidity constant of the ammonium ion, knowing that ammonia has $K_\mathrm b=1.8\times10^{-5}$.
>>> soluzione
For fluoride $K_\mathrm b=K_\mathrm w/K_\mathrm a$, that is, $1.0\times10^{-14}/6.6\times10^{-4}=1.5\times10^{-11}$. For the ammonium ion $K_\mathrm a=K_\mathrm w/K_\mathrm b$, that is, $1.0\times10^{-14}/1.8\times10^{-5}=5.6\times10^{-10}$.
:::

::: esercizio Hydrofluoric acid [medio]
Calculate the pH and the fraction ionised of a $0.10\un{M}$ solution of hydrofluoric acid. Is the approximation $x\ll c$ acceptable?
>>> soluzione
With the approximation, $x=\sqrt{6.6\times10^{-5}}=8.1\times10^{-3}\un{M}$, that is, $8.1\%$ of $0.10$: beyond the limit of $5\%$. Solving $x^2+6.6\times10^{-4}x-6.6\times10^{-5}=0$ we obtain $x=7.8\times10^{-3}\un{M}$, pH $2.11$ and a fraction ionised of $7.8\%$.
:::

::: esercizio The constant from a measurement [medio]
A $0.050\un{M}$ solution of a weak monoprotic acid has pH $3.00$. Calculate the acidity constant.
>>> soluzione
$[\mathrm{H_3O^+}]=[\mathrm{A^-}]=1.0\times10^{-3}\un{M}$ and $[\mathrm{HA}]=0.050-0.001=0.049\un{M}$, so $K_\mathrm a=(1.0\times10^{-3})^2/0.049=2.0\times10^{-5}$.
:::

::: esercizio Methylamine [medio]
Calculate the pH of a $0.050\un{M}$ solution of methylamine, with $K_\mathrm b=4.2\times10^{-4}$.
>>> soluzione
From the equation $x^2/(0.050-x)=4.2\times10^{-4}$, solved without approximations because $\sqrt{K_\mathrm bc}$ exceeds $5\%$ of $c$, we obtain $x=[\mathrm{OH^-}]=4.4\times10^{-3}\un{M}$. $\mathrm{pOH}=2.36$ and $\mathrm{pH}=11.64$.
:::

::: esercizio Sodium cyanide [medio]
Calculate the pH of a $0.10\un{M}$ solution of sodium cyanide, knowing that hydrocyanic acid has $K_\mathrm a=6.2\times10^{-10}$.
>>> soluzione
The cyanide ion has $K_\mathrm b=K_\mathrm w/K_\mathrm a$, that is, $1.6\times10^{-5}$. With $x^2/(0.10-x)=1.6\times10^{-5}$ we find $[\mathrm{OH^-}]=1.26\times10^{-3}\un{M}$, $\mathrm{pOH}=2.90$ and $\mathrm{pH}=11.10$: a decidedly basic solution.
:::

::: esercizio A mixing [medio]
We combine $25.0\un{mL}$ of $0.100\un{M}$ hydrochloric acid and $30.0\un{mL}$ of $0.100\un{M}$ sodium hydroxide. Calculate the pH of the final solution.
>>> soluzione
The oxonium ion amounts to $2.50\un{mmol}$, the hydroxide ion to $3.00\un{mmol}$. After the neutralisation $0.50\un{mmol}$ of hydroxide ion are left in $55.0\un{mL}$: $[\mathrm{OH^-}]=9.1\times10^{-3}\un{M}$, $\mathrm{pOH}=2.04$, $\mathrm{pH}=11.96$.
:::

::: esercizio A very dilute acid [avanzato]
Calculate the pH of a $1.0\times10^{-8}\un{M}$ solution of hydrochloric acid, taking account of the self-ionisation of water.
>>> soluzione
The oxonium ion comes from the acid, $1.0\times10^{-8}\un{M}$, and from the water, an amount $y$ equal to that of the hydroxide ion. With $[\mathrm{H_3O^+}]=1.0\times10^{-8}+y$ and $[\mathrm{OH^-}]=y$, the condition $K_\mathrm w=(10^{-8}+y)y$ gives $y^2+10^{-8}y-10^{-14}=0$, with $y=9.5\times10^{-8}\un{M}$. So $[\mathrm{H_3O^+}]=1.05\times10^{-7}\un{M}$ and $\mathrm{pH}=6.98$: just acidic, as it must be.
:::

::: esercizio When the acid is ten per cent ionised [avanzato]
Formic acid has $K_\mathrm a=1.8\times10^{-4}$. Calculate the pH and the fraction ionised of a $0.20\un{M}$ solution, and the concentration at which the fraction ionised rises to $10\%$.
>>> soluzione
At $0.20\un{M}$: $x^2/(0.20-x)=1.8\times10^{-4}$ gives $x=5.9\times10^{-3}\un{M}$, pH $2.23$, fraction ionised $3.0\%$. Denoting the fraction ionised by $\alpha$, $K_\mathrm a=c\alpha^2/(1-\alpha)$; with $\alpha=0.10$ we obtain
$$c=\frac{K_\mathrm a(1-\alpha)}{\alpha^2}=\frac{1.8\times10^{-4}\times0.90}{0.010}=0.016\un{M}.$$
:::

::: esercizio Blood is basic [avanzato]
At $37\,^\circ\mathrm C$ the ionic product of water is about $2.4\times10^{-14}$. Calculate the pH of neutrality at this temperature and the ratio $[\mathrm{OH^-}]/[\mathrm{H_3O^+}]$ in blood, with pH $7.40$.
>>> soluzione
At neutrality $[\mathrm{H_3O^+}]=\sqrt{K_\mathrm w}$, that is, $1.55\times10^{-7}\un{M}$, and $\mathrm{pH}=6.81$. In blood $[\mathrm{H_3O^+}]=10^{-7.40}=4.0\times10^{-8}\un{M}$ and $[\mathrm{OH^-}]=K_\mathrm w/[\mathrm{H_3O^+}]=6.0\times10^{-7}\un{M}$: the hydroxide ion is about fifteen times more abundant than the oxonium ion.
:::

::: esercizio Rain and carbon dioxide [avanzato]
Calculate the pH of rain in equilibrium with air containing twice the present carbon dioxide, $8.4\times10^{-4}\un{bar}$. Then calculate the pH of rain that contains, besides carbon dioxide, $2.0\times10^{-5}\un{mol/L}$ of sulfuric acid, assuming that it donates both protons.
>>> soluzione
The concentration of dissolved carbon dioxide doubles, $2.86\times10^{-5}\un{M}$, and
$$[\mathrm{H_3O^+}]=\sqrt{4.4\times10^{-7}\times2.86\times10^{-5}}=3.5\times10^{-6}\un{M},$$
with pH $5.45$. With sulfuric acid the oxonium ion is about $4.0\times10^{-5}\un{M}$, and the pH falls to about $4.4$: in the presence of a strong acid the ionisation of carbonic acid is suppressed and its contribution becomes negligible.
:::

::: esercizio The colour of an indicator [avanzato]
Bromothymol blue has $\mathrm pK_\mathrm a\simeq7.1$; the acidic form is yellow, the basic one blue. Calculate the fraction present in the basic form at pH $6.1$, $7.1$ and $8.1$, and describe the colour.
>>> soluzione
The ratio $[\mathrm{In^-}]/[\mathrm{HIn}]$ is $10^{\mathrm{pH}-\mathrm pK_\mathrm a}$: $0.1$, $1$ and $10$. The fractions in the basic form are therefore $0.1/1.1\simeq9\%$, $50\%$ and $10/11\simeq91\%$. At pH $6.1$ the solution looks yellow, at $7.1$ green, a blend of the two forms, at $8.1$ blue.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original; the pH values of common substances in the figure of the scale are indicative. For the choice and order of the topics the main reference is the textbook by R. H. Petrucci, F. G. Herring, J. D. Madura and C. Bissonnette, *General Chemistry: Principles and Modern Applications*, 11th edition, Pearson Canada, Toronto, 2017, sections 16-1–16-6, 16-8, 16-10, 16-11 and 17-3. The numerical data come from the following sources.

1. Acidity and basicity constants at $25\,^\circ\mathrm C$: table D.3 in appendix D of the textbook by Petrucci et al.
2. Ionic product of water between $0$ and $100\,^\circ\mathrm C$: W. L. Marshall and E. U. Franck, J. Phys. Chem. Ref. Data 10 (1981) 295, in the values reported by the CRC Handbook of Chemistry and Physics.
3. Enthalpy of neutralisation: standard enthalpies of formation of $\mathrm{H_2O(l)}$ and $\mathrm{OH^-(aq)}$ from the NBS tables (D. D. Wagman et al., J. Phys. Chem. Ref. Data 11, 1982, supplement 2).
4. Henry’s law constant for carbon dioxide: R. Sander, Atmos. Chem. Phys. 23 (2023) 10901; fraction of carbon dioxide in air: NOAA Global Monitoring Laboratory. Range of the pH of blood: literature of physiology.
5. Ranges of colour change of the indicators: CRC Handbook of Chemistry and Physics, table of acid–base indicators.
6. For the history: S. Arrhenius, Z. Phys. Chem. 1 (1887) 631; S. P. L. Sørensen, Biochem. Z. 21 (1909) 131; J. N. Brønsted, Recl. Trav. Chim. Pays-Bas 42 (1923) 718; T. M. Lowry, J. Soc. Chem. Ind. 42 (1923) 43; G. N. Lewis, *Valence and the Structure of Atoms and Molecules*, Chemical Catalog Company, New York, 1923; H. Davy, Phil. Trans. R. Soc. 100 (1810) 231.
