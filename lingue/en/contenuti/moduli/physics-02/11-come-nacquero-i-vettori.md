---
id: m11
titolo: How vectors were born
sottotitolo: From Stevin to the bridge in Dublin, from Gibbs’s lectures to the controversy over quaternions, down to the on-board computer of the old probe
tipo: scoperta
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: scalar quantities and vector quantities; sum and difference of vectors; scalar product; vector product; change of axes and rotations; equilibrium of forces
fonti: Book of the galaxy, chapter “Vectors and reference frames”, paragraph “How the language of vectors took shape”; M. J. Crowe, A History of Vector Analysis (1967); S. Stevin, De Beghinselen der Weeghconst (1586); I. Newton, Philosophiae Naturalis Principia Mathematica (1687), corollary I to the laws of motion; E. B. Wilson, Vector Analysis, founded upon the lectures of J. Willard Gibbs (1901)
---
## A black box in the sand {#sonda}

The probe that arrived on {{pianeta}} before any crew still lies on the plain, with its landing legs bent and a solar panel torn off by the wind. The colony’s technicians recovered its on-board computer, and Kwame Mensah, who enjoys old programs, has studied its attitude control code, that is the part that knew how the probe was oriented in space. To his surprise he found that the orientation was stored as four numbers, instead of the three angles he expected, and that those four numbers were multiplied according to strange rules, in which the order of the factors changed the result. They were quaternions, and their story is also the story of how physicists learned to calculate with vectors.

## Before the word {#prima}

The idea that some quantities combine like arrows is much older than the word vector. In 1586 the Flemish engineer Simon Stevin studied the equilibrium of a closed chain resting on two inclined planes of different slope. If the chain moved by itself, he reasoned, it would go on moving for ever, because its shape would stay the same; perpetual motion is impossible, so the chain is in equilibrium. From this argument he obtained how weight is resolved along an inclined plane, and used constructions equivalent to the parallelogram of forces. A century later, in 1687, Newton stated in the Principia, as the first corollary of the laws of motion, that two forces acting together on a body produce the same effect as the diagonal of the parallelogram built on them.

Throughout the eighteenth century and a large part of the nineteenth, however, physicists calculated with components, writing three separate equations for the three directions of space. An algebra that treated the arrow as a single object was missing.

## A bridge in Dublin {#hamilton}

The impulse came from complex numbers. Between 1797 and 1806 the Danish-Norwegian cartographer Caspar Wessel and the Swiss Jean-Robert Argand showed, independently, that a complex number can be represented as a point of the plane, and that the sum of two complex numbers corresponds to the sum of two arrows. Even more remarkable, multiplying by a complex number of modulus one is equivalent to rotating the arrow. The plane thus had a complete algebra, with sums, products and divisions.

The Irishman William Rowan Hamilton looked for years for the analogue for three-dimensional space, with numbers formed of three parts. He did not find it, because with three parts it is impossible to build an algebra with division that behaves like that of the complex numbers; the solution required four parts. According to his own account, on 16 October 1843, while he was walking with his wife along the Royal Canal in Dublin, he saw the rules and carved them with a knife on the stone of Brougham Bridge:

$$ i^2 = j^2 = k^2 = ijk = -1 . $$

A quaternion has a real part and three imaginary parts along $i$, $j$, $k$. Hamilton called the first part scalar and the other three, together, vector: the two words came into use precisely with his works of the 1840s. Hamilton’s rules have a consequence that at the time seemed scandalous: $ij = k$, while $ji = -k$. The product of two quaternions depends on the order of the factors. It is the same property as that of rotations in space, which the first chapter of this planet showed with a book, and it is the reason why the probe used quaternions to describe its own orientation.

## A schoolteacher in Stettin {#grassmann}

In 1844, a year after Hamilton’s discovery, the German Hermann Grassmann, a secondary-school teacher in Stettin, published a work entitled Die lineale Ausdehnungslehre, the linear theory of extension. In it he built an algebra of quantities endowed with direction in any number of dimensions, with products that today we recognise as ancestors of the scalar product and of the vector product. The book was written in a philosophical and abstract style, and almost nobody read it. Grassmann never obtained a university chair of mathematics and later devoted himself to the study of Sanskrit, in which he became an authority. His ideas were recognised only at the end of the century, and today they are at the basis of linear algebra.

## Two physicists trim the quaternions {#gibbs}

In the 1860s and 1870s quaternions found a passionate defender in the Scotsman Peter Guthrie Tait. James Clerk Maxwell, in his treatise on electricity and magnetism of 1873, used some ideas from them, carefully distinguishing the scalar part and the vector part of quantities. Reading Maxwell himself, two physicists, one on each side of the ocean, came to the same conclusion: for physics the whole quaternion was superfluous. Vectors were enough, with two distinct products.

The American Josiah Willard Gibbs, professor at Yale, privately printed for his students, in 1881 and in 1884, a pamphlet entitled Elements of Vector Analysis. In it he defined the scalar product, the vector product and the differential operators used today in electromagnetism. The Englishman Oliver Heaviside, self-taught and a telegraph engineer, arrived at an almost identical system, which he used to rewrite Maxwell’s equations in the compact form in which students study them today. The scalar product comes, in substance, from the scalar part of the product of two pure quaternions, with its sign changed; the vector product from its vector part.

Between 1890 and 1894 the journal Nature hosted a lively controversy. Tait accused the new systems of being monstrous hybrids; Gibbs and Heaviside answered that quaternions obliged physicists to carry a useless number about with them and to work with negative squares of vectors. The match was decided by the students. In 1901 Edwin Bidwell Wilson published a textbook based on Gibbs’s lectures, clear and full of examples, which spread the new language in the universities. Within a generation the vectors of Gibbs and Heaviside became the common language of physics, and quaternions disappeared from the courses.

## The return of the quaternions {#ritorno}

Quaternions came back a century later for a practical reason. To describe the orientation of a rigid body three angles can be used, as pilots do with roll, pitch and yaw; these descriptions, however, have singular orientations, in which two angles become equivalent and the calculation loses a degree of freedom. Quaternions of modulus one describe every rotation without singularities, are combined with a single multiplication and are easily corrected for rounding errors. This is why they are used by the attitude control computers of space vehicles, the navigation systems of drones and three-dimensional graphics programs. The probe’s computer did exactly this: at every reading of the gyroscopes it multiplied the quaternion of the orientation by a quaternion that represented the small rotation just measured.

## What history teaches {#insegna}

The history of vectors shows that a mathematical language establishes itself when it solves the problems of those who use it. The arrows of Stevin and Newton described equilibrium and the composition of forces well; Hamilton’s algebra and Grassmann’s were more general and more elegant, but too heavy for the daily work of physicists; the vectors of Gibbs and Heaviside offered the minimum necessary, and won. The quaternions, abandoned, came back when a new problem, rotation calculated by a computer, required their particular properties. None of the notations was wrong: each answered a different question.

## Check questions {#controllo}

::: esercizio The order of the factors [medio]
With Hamilton’s rules, $ij = k$, $jk = i$ and $ki = j$, while reversing the order changes the sign. Work out $(i + j)\,k$ and $k\,(i + j)$ and compare them.
>>> soluzione
$(i + j)k = ik + jk = -j + i$, while $k(i + j) = ki + kj = j - i$. The two products are opposite: the product of quaternions depends on the order, like the vector product, for which $\vec a \times \vec b = -\vec b \times \vec a$.
:::

::: esercizio Stevin’s chain [avanzato]
A homogeneous chain rests on two inclined planes that form a triangle with the horizontal, with sides of length $L_1$ and $L_2$ and angles $\theta_1$ and $\theta_2$ at the base, and the same height $h$. Show that the components of the weight along the two planes of the resting stretches of chain balance each other.
>>> soluzione
With linear density $\lambda$, the stretch on the first plane has weight $\lambda L_1 g$ and component along the plane $\lambda L_1 g\sin\theta_1 = \lambda g h$, because $L_1\sin\theta_1 = h$. The same holds for the second stretch: $\lambda L_2 g\sin\theta_2 = \lambda g h$. The two components are equal and opposite along the chain, which stays in equilibrium.
:::
