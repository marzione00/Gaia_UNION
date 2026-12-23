---
id: m07
titolo: Three minima beside the Giza boulder
sottotitolo: Three complete proofs, with the statement separate from the proof; the canonical distribution as the only minimum of the Helmholtz free energy, the equilibrium composition of an ideal mixture as the only minimum of the Gibbs free energy, and the law of periods obtained from the law of areas and from the geometry of the ellipse
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:masso
concetti: canonical distribution and partition function; free energy and the minimum principle; Gibbs free energy and reaction quotient; equilibrium constant and composition; angular momentum and the law of areas; orbital energy, vis-viva and the law of periods
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “La distribuzione esponenziale delle energie”, “Composizione, attività e minimo di Gibbs”, “Una legge di forza disegna una conica” and “Energia ed eccentricità”
---
## A balance carried by the ice {#masso}

The Giza boulder weighs about 586 tonnes. A glacier carried it here and, as it withdrew, left it poised on a smaller rock. It stays still as long as the vertical through its centre of gravity falls within the support; the planet’s gravity fixes its weight, about 4800 kilonewtons, without changing the condition of equilibrium. Tecla Pedrazzini chose this place for the lesson on proofs because the boulder illustrates an idea that runs through the whole path: a stable equilibrium is a minimum. For the boulder it is the minimum of the potential energy among nearby positions; for molecules and for chemical reactions it will be the minimum of a free energy. The class of the colony {{colonia}} will prove two of these minima and, in the third proof, a law of orbits that is obtained from a conservation and from geometry.

## First proof: the canonical distribution {#canonica}

A system has a finite number of states of energies $E_1,\dots,E_n$ and is in contact with a large environment at temperature $T$. For a probability distribution $p=(p_1,\dots,p_n)$ on the states we define the mean energy $U(p)=\sum_ip_iE_i$, the entropy $S(p)=-k_B\sum_ip_i\ln p_i$, with the convention $0\ln0=0$, and the Helmholtz free energy $F(p)=U(p)-TS(p)$.

**Statement.** Let $\beta=1/(k_BT)$ and let $q_i=e^{-\beta E_i}/Z$, with $Z=\sum_je^{-\beta E_j}$. Then for every distribution $p$ we have $F(p)\ge-k_BT\ln Z$, and equality holds only for $p=q$.

**Proof.** From the definition of $q_i$ we obtain $\ln q_i=-\beta E_i-\ln Z$, that is $E_i=-k_BT(\ln q_i+\ln Z)$. Substituting in the mean energy,
$$U(p)=-k_BT\sum_ip_i\ln q_i-k_BT\ln Z,$$
because the $p_i$ have sum one. So
$$F(p)=U(p)+k_BT\sum_ip_i\ln p_i=-k_BT\ln Z+k_BT\sum_{p_i>0}p_i\ln\frac{p_i}{q_i}.$$
It remains to show that the last sum is greater than or equal to zero. For every $x>0$ we have $\ln x\le x-1$, with equality only for $x=1$, because the function $x-1-\ln x$ has derivative $1-1/x$, negative for $x<1$ and positive for $x>1$, and is zero at $x=1$. Applying the inequality to $x=q_i/p_i$ for the indices with $p_i>0$:
$$-\sum_{p_i>0}p_i\ln\frac{q_i}{p_i}\ge-\sum_{p_i>0}p_i\left(\frac{q_i}{p_i}-1\right)=\sum_{p_i>0}p_i-\sum_{p_i>0}q_i=1-\sum_{p_i>0}q_i\ge0.$$
The sum is therefore non-negative, and $F(p)\ge-k_BT\ln Z$. For equality both equalities are needed: $q_i/p_i=1$ for every index with $p_i>0$, and $\sum_{p_i>0}q_i=1$, that is no state with $q_i>0$ outside the support of $p$. Since all the $q_i$ are positive, this means $p=q$. $\square$

Arcangelo Iacobelli checks the proof on two states of energies 0 and $\Delta$, with $\Delta=k_BT\ln2$. The canonical probabilities are $2/3$ and $1/3$, and $F=-k_BT\ln\frac32\approx-0.405\,k_BT$. The uniform distribution has mean energy $\Delta/2\approx0.347\,k_BT$ and entropy $k_B\ln2$, so $F\approx(0.347-0.693)\,k_BT=-0.347\,k_BT$, which is higher. Tecla stresses that the final sum of the proof measures how far $p$ is from $q$ with a divergence, a quantity that lacks the symmetry of distances: when $p$ and $q$ are exchanged its value changes.

## Second proof: the ideal mixture {#miscela}

Two species $A$ and $B$ are transformed into each other, $A\rightleftharpoons B$, at constant temperature and pressure, with a fixed total quantity. Let $x\in(0,1)$ be the fraction of $B$, and suppose that the activities coincide with the mole fractions, as in an ideal mixture. With $\Delta_rG^\circ$ the standard free energy of the reaction, the molar free energy, up to a constant, is
$$g(x)=x\,\Delta_rG^\circ+RT\bigl(x\ln x+(1-x)\ln(1-x)\bigr).$$

**Statement.** Let $K=e^{-\Delta_rG^\circ/(RT)}$. Then $g$ has in $(0,1)$ a single minimum point, $x^*=K/(1+K)$. At every other point the sign of $g'(x)$ coincides with that of $\ln(Q/K)$, where $Q=x/(1-x)$ is the reaction quotient.

**Proof.** For $0<x<1$ the derivative is
$$g'(x)=\Delta_rG^\circ+RT\bigl(\ln x+1-\ln(1-x)-1\bigr)=\Delta_rG^\circ+RT\ln\frac x{1-x}.$$
Since $\Delta_rG^\circ=-RT\ln K$, we can write $g'(x)=RT\ln\frac Q K$. The second derivative is
$$g''(x)=RT\left(\frac1x+\frac1{1-x}\right)>0,$$
so $g'$ is strictly increasing in $(0,1)$. When $x$ tends to zero $Q$ tends to zero and $g'$ tends to $-\infty$; when $x$ tends to one $Q$ tends to $+\infty$ and $g'$ tends to $+\infty$. A continuous and strictly increasing function that passes from negative to positive values vanishes at a single point, where $Q=K$, that is $x/(1-x)=K$ and $x^*=K/(1+K)$. Before $x^*$ the derivative is negative and $g$ decreases, after it is positive and $g$ increases: $x^*$ is the only minimum. The sign of $g'(x)$ is that of $\ln(Q/K)$, as stated. $\square$

The second claim says in which direction the reaction proceeds. If $Q<K$, the derivative is negative, and increasing $x$ makes $g$ decrease: the transformation of $A$ into $B$ is favoured. If $Q>K$, the opposite direction is favoured. Arcangelo tries with $\Delta_rG^\circ/(RT)=-\ln1.5$: $K=1.5$ and $x^*=0.6$. With $x=0.5$ the quotient is 1, less than $K$, and the reaction proceeds towards $B$. Ambrogina Tomasello, who is attending the lesson, adds that the result concerns only the direction and the final composition: how long it takes to get there depends on kinetics, which the proof does not touch.

## Third proof: from areas to periods {#periodi}

A point moves under an acceleration directed towards a fixed centre, $\ddot{\mathbf r}=f(r)\,\mathbf r$ for some function $f$.

**Statement.** The angular momentum per unit mass $\mathbf h=\mathbf r\times\dot{\mathbf r}$ is constant, and the area swept out by the radius grows with constant speed $h/2$. If moreover $f(r)=-\gamma/r^3$ and the orbit is an ellipse with semi-axes $a$ and $b$, with the centre of attraction at a focus and parameter $p=h^2/\gamma$, then the period satisfies $T_p^2=4\pi^2a^3/\gamma$.

**Proof.** The derivative of $\mathbf h$ is $\dot{\mathbf r}\times\dot{\mathbf r}+\mathbf r\times\ddot{\mathbf r}=\mathbf 0+f(r)\,\mathbf r\times\mathbf r=\mathbf 0$, so $\mathbf h$ is constant. If $\mathbf h\ne\mathbf 0$, $\mathbf r$ stays perpendicular to a fixed vector and the motion is plane. In polar coordinates in the plane, $\mathbf r\times\dot{\mathbf r}$ has modulus $r^2\dot\theta$, and the area swept out in the interval $dt$ is the thin triangle $\frac12r^2\,d\theta$; so $dA/dt=\frac12r^2\dot\theta=h/2$, constant.

In one period the radius sweeps out the whole ellipse, of area $\pi ab$, at the constant speed $h/2$, so $T_p=2\pi ab/h$. For an ellipse with a focus at the origin the parameter, that is the distance from the focus of the point of the ellipse on the perpendicular to the major axis, is $p=b^2/a$. The hypothesis $p=h^2/\gamma$ therefore gives $h^2=\gamma b^2/a$. Substituting,
$$T_p^2=\frac{4\pi^2a^2b^2}{h^2}=\frac{4\pi^2a^2b^2\,a}{\gamma b^2}=\frac{4\pi^2}\gamma a^3.$$
$\square$

Tecla points out how little the proof has used. The first part holds for any central force; the second uses the form of the force only through the link $p=h^2/\gamma$, which the equation of the trajectory supplied. The period is independent of the eccentricity, and two orbits with the same semi-major axis, one almost circular and one very elongated, last the same time. Gregorio Cavazzuti recalls that precisely for this reason the expedition could obtain the mass of the star from the planet’s year and its mean distance alone, without knowing the shape of the orbit precisely.

## To practise with proofs {#esercizi}

::: esercizio Three equally probable states [medio]
Three states all have zero energy. Show that the canonical distribution is the uniform one at every temperature, and that its free energy is $-k_BT\ln3$.
>>> soluzione
With $E_i=0$ every factor $e^{-\beta E_i}$ is 1, so $Z=3$ and $q_i=1/3$. The mean energy is zero and the entropy is $k_B\ln3$, so $F=-k_BT\ln3=-k_BT\ln Z$, as predicted by the first proof.
:::

::: esercizio A small equilibrium constant [medio]
With $\Delta_rG^\circ/(RT)=\ln4$, find $K$ and the fraction of $B$ at equilibrium. In which direction does a mixture with $x=0.5$ proceed?
>>> soluzione
$K=e^{-\ln4}=1/4$ and $x^*=\frac{1/4}{5/4}=0.2$. With $x=0.5$ we have $Q=1>K$, so $g'(0.5)=RT\ln4>0$: the direction that transforms $B$ into $A$ is favoured, towards the equilibrium fraction 0.2.
:::

::: esercizio Two orbits with the same period [avanzato]
In units with $\gamma=1$, a circular orbit has radius 2, and an elliptical orbit has extreme distances 0.5 and 3.5. Show that they have the same period and work it out.
>>> soluzione
The ellipse has semi-major axis $(0.5+3.5)/2=2$, equal to the radius of the circle. By the third proof the period depends only on the semi-major axis: $T_p=2\pi\sqrt{2^3}=4\pi\sqrt2\approx17.8$ for both.
:::
