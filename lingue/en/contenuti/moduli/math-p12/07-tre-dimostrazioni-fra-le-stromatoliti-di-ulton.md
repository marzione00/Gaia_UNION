---
id: m07
titolo: Three proofs among the Ulton stromatolites
sottotitolo: Three results proved with care; the energy of a damped oscillator that cannot grow, the orthogonality of the normal modes with respect to the mass matrix, and the positive and quantised levels of a particle in a box, with the normalisation of its wave functions
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: damping and free response; generalised problem and mass matrix; particle in a box and energy levels; probability density and Born's rule
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Smorzamento e forza periodica”, “La matrice delle masse e il problema generalizzato” and “La particella in una scatola infinita”
---
## Layer upon layer {#scena}

Along a shore not far from the colony {{colonia}} stand thirty-four domes of layered rock, some half submerged by the waves. Rosolino Landolfi has heard that every layer rests on the one beneath, and Clementina Bertolini chooses precisely that place for a lesson on proofs: a theorem too is built one step at a time, and every step must bear the next. In the previous modules three statements were used without proof. The energy of an oscillator with friction never grows. The normal modes of different masses are independent if the product weighted by the masses is used. The energies of a particle in a box are positive and take only certain values. Clementina proves them one after another.

## The energy of a damped oscillator {#energia}

**Statement.** Let $m>0$, $k>0$, $b\ge0$ and let $x(t)$ be a solution of $m\ddot x+b\dot x+kx=0$. Then the energy $E=\tfrac12m\dot x^2+\tfrac12kx^2$ is a non-increasing function of time. If moreover $b>0$, every solution tends to zero for $t\to+\infty$.

**Proof.** Differentiating and using the equation of motion,
$$\frac{dE}{dt}=m\dot x\ddot x+kx\dot x=\dot x\,(m\ddot x+kx)=-b\dot x^2\le0,$$
so $E$ does not grow. For the second part we use the explicit solutions. The roots of the characteristic equation $m\lambda^2+b\lambda+k=0$ are $\lambda=-\gamma\pm\sqrt{\gamma^2-\omega_0^2}$, with $\gamma=b/(2m)>0$ and $\omega_0^2=k/m$. If $\gamma<\omega_0$ the roots are complex with real part $-\gamma<0$. If $\gamma>\omega_0$ they are real, and both negative because the square root is smaller than $\gamma$. If $\gamma=\omega_0$ the root is double and equal to $-\gamma$, and the solutions are $(A+Bt)e^{-\gamma t}$. In every case the solutions are combinations of functions that tend to zero, and $x$ tends to it too. $\square$

Rosolino observes that the first part holds also with $b=0$, and then says that the energy is constant. Clementina adds that the derivative of the energy vanishes at the instants when the velocity is zero: the energy falls in soft steps, rapidly as the centre is passed and at a standstill at the extremes.

## The orthogonality of the modes {#ortogonalita}

**Statement.** Let $K$ and $M$ be real symmetric matrices $s\times s$, with $M$ positive definite. If $Kv_i=\lambda_iMv_i$ and $Kv_j=\lambda_jMv_j$ with non-zero real vectors and $\lambda_i\neq\lambda_j$, then $v_i^TMv_j=0$. If moreover $K$ is positive semidefinite, every real eigenvalue satisfies $\lambda\ge0$.

**Proof.** Multiplying the first equality on the left by $v_j^T$ and the second by $v_i^T$ we obtain
$$v_j^TKv_i=\lambda_i\,v_j^TMv_i,\qquad v_i^TKv_j=\lambda_j\,v_i^TMv_j.$$
By the symmetry of $K$ the two left-hand sides are equal, because each is the transpose of the other and is a number; by the symmetry of $M$ we also have $v_j^TMv_i=v_i^TMv_j$. Subtracting the two equalities there remains $(\lambda_i-\lambda_j)\,v_i^TMv_j=0$, and since $\lambda_i\neq\lambda_j$ the weighted product is zero. For the second part, from $Kv=\lambda Mv$ there follows $\lambda=v^TKv/(v^TMv)$, with a non-negative numerator and a positive denominator. $\square$

That the eigenvalues are real, and that a complete basis of eigenvectors can be chosen even when some eigenvalues coincide, follows from the spectral theorem applied to the symmetric matrix $M^{-1/2}KM^{-1/2}$. The case of coinciding eigenvalues is the one in which orthogonality has to be imposed by a choice, as for the two degenerate bends of carbon dioxide.

## A consequence: the energy is divided among the modes {#conseguenza}

From the theorem there follows a fact used in the laboratory of the springs. If $v_i^TMv_j=0$ for distinct modes, $v_i^TKv_j=\lambda_j\,v_i^TMv_j$ is zero as well. Writing any displacement as a combination $x=\sum_iq_iv_i$, the kinetic and potential energies become sums of separate terms, one per mode, without mixed products between different coordinates:
$$E=\sum_i\left(\tfrac12\,v_i^TMv_i\,\dot q_i^2+\tfrac12\,v_i^TKv_i\,q_i^2\right).$$
Every mode is an independent harmonic oscillator, and in the linear model without friction it keeps its own energy for ever. Rosolino recalls the beats of the trolleys: the energy passed from one trolley to the other, and meanwhile that of each mode stayed fixed. The transfer was an effect of the superposition of the two modes, which changed the shape of the motion without moving energy from one to the other.

The same decomposition shows why the weighted product is best. If the displacement were broken down with the ordinary product, for different masses mixed terms would appear in the kinetic energy, and the coefficients would no longer have the meaning of amplitudes of independent oscillators.

## The levels of the box {#scatola}

**Statement.** Let $\psi$ be a real function of class $C^2$ on $[0,L]$, different from the zero function, with $\psi(0)=\psi(L)=0$, that satisfies $-\frac{\hbar^2}{2m}\psi''=E\psi$ for a real constant $E$. Then $E>0$, and there is an integer $n\ge1$ such that
$$E=E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad \psi(x)=A\sin\frac{n\pi x}L.$$

**Proof.** We multiply the equation by $\psi$ and integrate over $[0,L]$. Integrating by parts, the boundary term $\psi\psi'$ vanishes because of the conditions imposed, and there remains
$$E\int_0^L\psi^2\,dx=\frac{\hbar^2}{2m}\int_0^L(\psi')^2\,dx.$$
The integral on the left is positive, the one on the right non-negative, so $E\ge0$. If we had $E=0$, the integral of $(\psi')^2$ would be zero, $\psi$ would be constant and, vanishing at $0$, identically zero, against the hypothesis. Therefore $E>0$. Setting $\kappa=\sqrt{2mE}/\hbar>0$, the equation becomes $\psi''=-\kappa^2\psi$, with general solution $\psi=A\sin\kappa x+B\cos\kappa x$. The condition at $0$ gives $B=0$; the one at $L$ gives $A\sin\kappa L=0$, and since $A\neq0$ we must have $\kappa L=n\pi$ with $n$ a positive integer. Substituting $\kappa$ we obtain $E_n$. $\square$

Born’s rule requires $|\psi|^2$ to be a probability density, and so its integral to be one. Since $\sin^2\theta=(1-\cos2\theta)/2$, the integral of $\sin^2(n\pi x/L)$ over $[0,L]$ is $L/2$, and the normalised function is $\psi_n=\sqrt{2/L}\,\sin(n\pi x/L)$, defined up to a phase factor of modulus one, which does not change the density. The same argument as in the previous theorem, with two integrations by parts in place of the symmetry of the matrices, shows that $\int_0^L\psi_n\psi_m\,dx=0$ for $n\neq m$: the operator $-d^2/dx^2$ with these boundary conditions behaves like a symmetric matrix.

## What they have in common {#comune}

The three proofs use the same idea in different clothes. In each the equation is multiplied by the right quantity, the velocity, another eigenvector or the function itself, and an identity between quadratic forms is obtained. In the first case the identity says that the energy does not grow, in the second that the modes are independent, in the third that the energy is positive. Clementina points out the role of the boundary conditions in the last case: it is they that make the term of the integration by parts disappear, as the symmetry of the matrices made the difference between the two products disappear in the second.

::: esercizio The normalisation factor [base]
Work out $\int_0^L\sin^2(2\pi x/L)\,dx$ and write the normalised function of the second level.
>>> soluzione
With $\sin^2\theta=(1-\cos2\theta)/2$ the integral is $L/2-\frac12\int_0^L\cos(4\pi x/L)\,dx=L/2$, because the cosine completes two whole periods. The function is $\psi_2=\sqrt{2/L}\sin(2\pi x/L)$.
:::

::: esercizio Why distinct eigenvalues [medio]
Two equal trolleys, each attached to a spring of its own and with no central spring, have $K=kI$ and $M=mI$. Show that $(1;\,0)$ and $(1;\,1)$ are both eigenvectors and explain why this does not contradict the theorem on orthogonality.
>>> soluzione
Every vector satisfies $Kv=(k/m)Mv$, so both are eigenvectors with the same eigenvalue. Their weighted product is $m\neq0$. The theorem requires distinct eigenvalues; with equal eigenvalues an orthogonal basis can always be chosen, like $(1;\,0)$ and $(0;\,1)$.
:::

::: esercizio Edges of another type [avanzato]
Repeat the first part of the proof on the levels with the conditions $\psi'(0)=\psi'(L)=0$. Show that $E\ge0$ is obtained again and that the value $E=0$ becomes possible, and connect the result with the water of a closed pool.
>>> soluzione
The boundary term $\psi\psi'$ vanishes again, and the integral identity gives $E\ge0$. With $E=0$ we have $\psi'=0$, that is $\psi$ constant, and a non-zero constant satisfies the new conditions. In the pool this case corresponds to a uniform level of the water, while the oscillating shapes are cosines with zero derivative at the walls.
:::
