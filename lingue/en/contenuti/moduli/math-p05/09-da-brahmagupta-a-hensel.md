---
id: m09
titolo: From Brahmagupta to Hensel
sottotitolo: How the ideas of this planet entered mathematics: Brahmagupta’s composition of solutions and Fermat’s challenge, the Delian cube up to Wantzel’s proof, the quintics from Ruffini to Galois, Fermat’s Christmas letter and Gauss’s complex integers, and Hensel’s p-adic numbers
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: Pell's equation and descent; impossibility of doubling the cube; Galois group and solvability by radicals; sums of two squares; p-adic valuation and distance
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”; MacTutor History of Mathematics, entries “Pell’s equation”, “Doubling the cube” and “Kurt Hensel”; J. Lützen, “Why was Wantzel overlooked for a century? The changing importance of an impossibility result”, Historia Mathematica 36, 2009; Encyclopaedia Britannica, entry “Évariste Galois”; K. Hensel, “Über eine neue Begründung der Theorie der algebraischen Zahlen”, Jahresbericht der Deutschen Mathematiker-Vereinigung 6, 1897
---
## The shells of the first expedition {#campo}

Thirty years ago twelve people lived for some months in a camp of prefabricated modules, a few kilometres from the point where the colony {{colonia}} stands today. They measured the soil, the water and the radiation to choose the place for the settlement. Today only the shells of those modules can be seen, deformed and dusty. Ermelinda Saporiti brings the class here to tell the story of the ideas studied on the planet, and observes that in mathematics too the first explorations have often preceded by centuries the theories that explain them. Kesiro asks her to say, for every idea, who took the first step and who made it into a theory.

## Brahmagupta and composition {#brahmagupta}

The equation that bears Pell’s name was studied in depth for the first time in India. In 628 Brahmagupta, in the treatise Brāhmasphuṭasiddhānta, stated a principle of composition, called bhāvanā: from two solutions of an equation of the form $x^2-Ny^2=k$ a third is obtained. It is the same idea that on this planet we have read as multiplication in the quadratic field, with the norm being multiplied. Brahmagupta saw that from a single solution of the equation with $k=1$ infinitely many are generated.

Around 1150 Bhāskara II, taking up works by Jayadeva and by Brahmagupta himself, described a cyclic procedure, the chakravala method, capable of finding a solution even in difficult cases, such as $x^2-61y^2=1$, whose smallest solution has one coordinate with ten digits and the other with nine. In Europe the problem came up again in 1657, when Pierre de Fermat proposed it as a challenge to the mathematicians of the time. William Brouncker solved it with continued fractions, and Euler, attributing the method by mistake to John Pell, gave the equation the name by which we know it. A general proof that the equation $x^2-Ny^2=1$ has infinitely many solutions for every positive $N$ that is not a square arrived only with Lagrange, in the 1760s.

## The Delian cube and 1837 {#wantzel}

The problem of constructing the edge of a cube of double volume was already famous in ancient Greece, together with the trisection of the angle and the squaring of the circle. Hippocrates of Chios took the first important step, reducing it to the search for two mean proportionals between two segments. For more than two millennia geometers of great worth looked for a construction with straightedge and compass, and they found many with other tools.

The proof that with straightedge and compass the problem is impossible arrived in 1837, when Pierre Wantzel published in Liouville’s journal a study on the means of recognising whether a problem of geometry can be solved with straightedge and compass. In it he proved the impossibility of the duplication of the cube and of the trisection of the angle, with an argument that today is expressed through the degree of field extensions. The historian Jesper Lützen has shown that Wantzel’s proof remained almost ignored for about a century. The squaring of the circle had to wait until 1882, when Ferdinand von Lindemann proved that $\pi$ is transcendental.

## The quintics and a young Frenchman {#galois}

The formulas for equations of third and fourth degree had been known since the sixteenth century, and for two centuries the one for fifth degree was sought in vain. In 1799 Paolo Ruffini published a proof of the impossibility of a general formula by radicals, incomplete and little read, which he reworked several times in the following years. In 1824 the Norwegian Niels Henrik Abel gave an accepted proof, printed at his own expense in a booklet of a few pages.

It remained to understand which equations can be solved and which cannot. This was understood by Évariste Galois, born in 1811, who associated with every equation the group of the permutations of the roots compatible with the rational relations, and linked solvability by radicals to the structure of that group. Galois died in a duel on 31 May 1832, at the age of twenty. His works were published by Joseph Liouville in his journal only in 1846, and from then on they began to receive the attention they deserved.

## A Christmas letter and the complex integers {#gauss}

As early as 1625 Albert Girard had described which integers are sums of two squares. Fermat, in a letter to Marin Mersenne dated 25 December 1640, stated that every odd prime of the form $4k+1$ is a sum of two squares, and for this reason the statement is sometimes called the Christmas theorem. Fermat did not publish the proof. The first complete proof was Euler’s, who announced it in two letters to Christian Goldbach, in 1747 and in 1749, and published it in the following years.

Carl Friedrich Gauss wrote two memoirs on biquadratic residues, that is on fourth powers modulo a prime. In the second, of 1832, he introduced the numbers of the form $a+bi$ with $a$ and $b$ integers, which he called complex integers, and showed that their arithmetic, with division with remainder and unique factorisation, was the right tool for those questions. Today we call them Gaussian integers, and with them the proof of the Christmas theorem becomes the short calculation carried out at the Cael outpost.

## Numbers built with digits {#hensel}

Kurt Hensel, born in Königsberg in 1861 and a pupil of Leopold Kronecker, noted that prime numbers and the linear factors of polynomials have similar roles. A function is expanded in a power series around a point; Hensel asked himself whether a number could be expanded in a series of powers of a prime. In 1897 he published in the bulletin of the German mathematical society the first description of $p$-adic numbers. For some decades they remained an object for specialists. His pupil Helmut Hasse used them to formulate the local-global principle, which compares the solutions of an equation in the real numbers and in all the $p$-adic fields with the rational solutions, and since then they have become a central tool of number theory.

## What remains {#bilancio}

Kesiro sums up the five stories. In each a calculation or a concrete question preceded the theory by centuries: Brahmagupta’s composition before quadratic fields, the Delian problem before the degree of extensions, the formulas of the sixteenth century before Galois groups, Fermat’s statement before the Gaussian integers, the series expansions of functions before $p$-adic numbers. Ermelinda adds that names often deceive: Pell’s equation is not Pell’s, and the Christmas theorem was proved by Euler.

## Check questions {#controllo}

::: esercizio Brahmagupta’s composition [base]
Using the product in the field $\mathbb Q(\sqrt2)$, compose the solution $(3,2)$ of $x^2-2y^2=1$ with itself and check the result.
>>> soluzione
$(3+2\sqrt2)^2=9+8+12\sqrt2=17+12\sqrt2$, and $17^2-2\cdot12^2=289-288=1$.
:::

::: esercizio What Wantzel proved [base]
Which of the three classical problems were settled, in the negative, by Wantzel’s proof of 1837, and which had to wait for another result?
>>> soluzione
The duplication of the cube and the trisection of the angle. The squaring of the circle required the transcendence of $\pi$, proved by Lindemann in 1882.
:::

::: esercizio A Christmas prime [medio]
Write 37 and 41 as sums of two squares, and explain why 43 is not one.
>>> soluzione
$37=1+36$ and $41=16+25$. The prime 43 leaves remainder 3 when divided by 4, while a sum of two squares leaves remainder 0, 1 or 2.
:::
