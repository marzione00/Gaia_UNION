---
unit: physics-27
titolo: Mirrors, lenses and telescopes
sottotitolo: Reflection and refraction, total reflection, spherical mirrors and thin lenses, the telescope as an instrument that gathers light, and the history of ever larger mirrors from Galileo to the Extremely Large Telescope
volume: Physics volume
fonte: Original text; main reference D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th ed., modules 33.5-33.7 and 34.1-34.5
---

## Before you start {#apertura}

In the summer of 1609 Galileo Galilei built in Padua a spyglass with two lenses, one converging and one diverging, and in the following months he pointed it at the sky. In March 1610 he published the *Sidereus Nuncius*: the Moon had mountains and craters, the Milky Way was resolved into countless stars, four satellites circled Jupiter. The instrument magnified about twenty times, but its most important quality was another: the objective, a few centimetres wide, gathered much more light than the pupil of the eye and made visible stars that nobody had ever seen.

Since then the history of astronomy has largely been the history of instruments able to gather more light and to form sharper images. This chapter presents their physics: the laws of reflection and refraction, the way in which mirrors and lenses form images, how the telescope works and why large modern telescopes use mirrors instead of lenses. The chapter [Electromagnetic waves and the pressure of light](unit:physics-26) described light as a wave; here the approximation of **geometrical optics** is enough, in which light travels along straight rays as long as it meets surfaces much larger than its wavelength. The limits of this approximation, that is, diffraction, return in [Diffraction and resolving power](unit:physics-29).

::: obiettivi
- apply the law of reflection and Snell’s law, and explain atmospheric refraction;
- calculate the critical angle of total reflection and Brewster’s angle;
- use the conjugate-point equation for spherical mirrors and thin lenses and calculate the magnification;
- describe spherical and chromatic aberrations and why large telescopes are reflectors;
- calculate the angular magnification of a telescope and the image scale in the focal plane;
- connect the diameter of the objective with the light gathered and the limiting magnitude;
- compare the large telescopes, from Hale to Keck, to the James Webb Space Telescope and the Extremely Large Telescope.
:::

## Reflection and refraction {#snell}

When a ray of light meets the surface that separates two transparent media, part of it is reflected and part enters the second medium, changing direction. The angles are measured with respect to the **normal**, the straight line perpendicular to the surface at the point of incidence. The two laws that govern the phenomenon were known before the nature of light was understood: reflection was already described in antiquity, refraction was formulated by Willebrord Snell in 1621 and published by Descartes in 1637.

::: legge Reflection and refraction
The reflected ray and the refracted ray lie in the plane that contains the incident ray and the normal. The angle of reflection is equal to the angle of incidence, $\theta_1'=\theta_1$. For the refracted ray **Snell’s law** holds:

$$n_1\sin\theta_1=n_2\sin\theta_2,$$

where $n=c/v$ is the **refractive index** of the medium, the ratio between the speed of light in a vacuum and that in the medium.
:::

The refractive index of air under normal conditions is about $1.0003$, that of water $1.333$, that of common optical glasses between $1.45$ and $1.9$. A ray that passes from a less refractive medium to a more refractive one bends towards the normal; in the opposite passage it bends away from it. Figure 1 shows a ray passing from air into water.

::: figura snell
{"w":760,"h":285,"items":[{"t":"rect","p":[60,150,640,120],"c":"muted","r":0},{"t":"line","p":[60,150,700,150],"c":"ax","w":1.6},{"t":"line","p":[380,30,380,270],"c":"ax","w":1.2,"dash":true},{"t":"arrow","p":[288.1,58.1,380,150],"c":"force","w":2.4,"head":8},{"t":"arrow","p":[380,150,471.9,58.1],"c":"force3","w":2,"head":8},{"t":"arrow","p":[380,150,449,260.2],"c":"force2","w":2.4,"head":8},{"t":"poly","pts":[[346.1,116.1],[347.4,114.8],[348.8,113.5],[350.3,112.3],[351.8,111.2],[353.3,110.1],[354.9,109.1],[356.5,108.1],[358.2,107.2],[359.9,106.4],[361.6,105.7],[363.4,105],[365.2,104.3],[367,103.8],[368.8,103.3],[370.6,102.9],[372.5,102.6],[374.4,102.3],[376.2,102.1],[378.1,102],[380,102]],"c":"force","w":1.4},{"t":"text","p":[346,94],"s":"45°","c":"force","size":11},{"t":"poly","pts":[[380,102],[381.9,102],[383.8,102.1],[385.6,102.3],[387.5,102.6],[389.4,102.9],[391.2,103.3],[393,103.8],[394.8,104.3],[396.6,105],[398.4,105.7],[400.1,106.4],[401.8,107.2],[403.5,108.1],[405.1,109.1],[406.7,110.1],[408.2,111.2],[409.7,112.3],[411.2,113.5],[412.6,114.8],[413.9,116.1]],"c":"force3","w":1.4},{"t":"text","p":[414,94],"s":"45°","c":"force3","size":11},{"t":"poly","pts":[[380,198],[381.3,198],[382.7,197.9],[384,197.8],[385.4,197.7],[386.7,197.5],[388,197.3],[389.3,197.1],[390.6,196.8],[392,196.5],[393.2,196.1],[394.5,195.7],[395.8,195.3],[397.1,194.9],[398.3,194.4],[399.5,193.8],[400.8,193.3],[402,192.7],[403.1,192],[404.3,191.4],[405.5,190.7]],"c":"force2","w":1.4},{"t":"text","p":[410,216],"s":"32°","c":"force2","size":11},{"t":"text","p":[90,136],"s":"air, n = 1.000","c":"ax","size":12,"a":"start"},{"t":"text","p":[90,178],"s":"water, n = 1.333","c":"ax","size":12,"a":"start"},{"t":"text","p":[282.1,50.1],"s":"incident","c":"force","size":11,"a":"end"},{"t":"text","p":[477.9,50.1],"s":"reflected","c":"force3","size":11,"a":"start"},{"t":"text","p":[457,260.2],"s":"refracted","c":"force2","size":11,"a":"start"},{"t":"text","p":[386,40],"s":"normal","c":"muted","size":10,"a":"start"}]}
---
A ray that passes from air into water with an angle of incidence of $45°$ is partly reflected at the same angle and partly refracted towards the normal, at about $32°$, according to Snell’s law.
:::

The refractive index depends on the wavelength: in an ordinary glass blue light has a slightly larger index than red light. This is **dispersion**, which separates the colours in a prism and which Newton used in 1666 to show that white light is a mixture of colours. For a lens telescope dispersion is a defect, because the different colours are focused at different distances.

Snell’s law also explains a phenomenon that every observer of the sky must correct for: **atmospheric refraction**. The atmosphere is denser near the ground, and its refractive index grows on the way down. The light of a star crosses layers of increasing index and curves downwards; the observer sees it arrive from a direction higher than the true one. The effect is zero at the zenith, is about one arcminute at an altitude of $45°$ and grows rapidly towards the horizon, where it reaches about $34'$, more than the apparent diameter of the Sun, which is about $32'$. When the setting Sun seems to rest on the horizon, in reality it is already completely below it. The refraction is greater for the lower edge of the disc than for the upper one, and the setting Sun appears flattened. Since it depends on the wavelength, refraction also stretches the images of low stars into small vertical spectra, and the spectrographs of large telescopes must compensate for it.

## Total reflection and Brewster’s angle {#totale}

If light passes from a more refractive medium to a less refractive one, for example from glass to air, the angle of refraction is greater than the angle of incidence. As the angle of incidence grows, a value is reached at which the refracted ray grazes the surface, $\theta_2=90°$; beyond that value Snell’s law has no solution and all the light is reflected.

::: legge Critical angle
**Total reflection** takes place for angles of incidence greater than the critical angle

$$\sin\theta_c=\frac{n_2}{n_1}\qquad(n_1>n_2).$$

For glass with $n=1.5$ towards air the critical angle is about $41.8°$; for water about $48.6°$.
:::

Total reflection loses no light, unlike a metal mirror, which absorbs part of it. This is why the prisms of binoculars work by total reflection, and why **optical fibres** guide light for kilometres along a glass core surrounded by a cladding of slightly lower index. In astronomy fibres carry the light from the focal plane of a telescope to stable spectrographs, far from the vibrations and temperature variations of the mount. The DESI instrument, on the Mayall telescope at Kitt Peak, uses small robots to position five thousand fibres, each on the image of a different galaxy, and measures thousands of spectra in every exposure.

Partial reflection too has a remarkable property. The light reflected by a transparent surface is in general partially polarised, and at one particular angle, **Brewster’s angle**, the reflected light is completely polarised, with the electric field parallel to the surface. At that angle the reflected ray and the refracted ray are perpendicular, and from $\theta_B+\theta_2=90°$ and Snell’s law we derive

$$\tan\theta_B=\frac{n_2}{n_1}.$$

For water it is about $53°$. Polarised sunglasses have a vertical axis and block precisely the light reflected by horizontal surfaces, such as water or a wet road.

## Spherical mirrors {#specchi}

A plane mirror forms a virtual image, behind the mirror, at the same distance as the object and with the same size: the reflected rays diverge as if they came from that point. A curved mirror can instead concentrate the rays. For a **concave** mirror, the inner part of a sphere of radius $R$, the rays parallel to the axis and close to it are reflected through the **focus**, halfway between the vertex and the centre of the sphere: the **focal length** is $f=R/2$.

::: legge Conjugate-point equation
For a spherical mirror and for rays close to the axis, the distance $p$ of the object and the distance $i$ of the image from the vertex satisfy

$$\frac1p+\frac1i=\frac1f,\qquad m=-\frac{i}{p},$$

where $m$ is the lateral magnification. For a concave mirror $f>0$; an image with $i>0$ is real and forms in front of the mirror, an image with $i<0$ is virtual. A negative value of $m$ indicates an inverted image.
:::

For a very distant object, such as a star, $1/p$ is practically zero and the image forms at the focus: this is the principle of the mirror telescope. For an object at a finite distance the image moves beyond the focus. An object placed at three times the focal length, for example, has its image at one and a half times the focal length, real, inverted and half the size. Figure 2 shows the principal rays: the one parallel to the axis, which is reflected through the focus; the one that passes through the focus, which is reflected parallel; the one that passes through the centre of curvature, which returns along itself.

::: figura specchio
{"w":760,"h":310,"items":[{"t":"line","p":[60,170,720,170],"c":"ax","w":1.2},{"t":"poly","pts":[[622.4,40],[623.7,45],[625,50],[626.2,55],[627.4,60],[628.5,65],[629.6,70],[630.6,75],[631.6,80],[632.5,85],[633.3,90],[634.1,95],[634.9,100],[635.6,105],[636.2,110],[636.8,115],[637.4,120],[637.9,125],[638.3,130],[638.7,135],[639.1,140],[639.3,145],[639.6,150],[639.8,155],[639.9,160],[640,165],[640,170],[640,175],[639.9,180],[639.8,185],[639.6,190],[639.3,195],[639.1,200],[638.7,205],[638.3,210],[637.9,215],[637.4,220],[636.8,225],[636.2,230],[635.6,235],[634.9,240],[634.1,245],[633.3,250],[632.5,255],[631.6,260],[630.6,265],[629.6,270],[628.5,275],[627.4,280],[626.2,285],[625,290],[623.7,295],[622.4,300]],"c":"body","w":3.2},{"t":"circle","p":[520,170,3.5],"c":"ax"},{"t":"text","p":[520,190],"s":"F","c":"ax","size":12},{"t":"circle","p":[400,170,3.5],"c":"ax"},{"t":"text","p":[400,190],"s":"C","c":"ax","size":12},{"t":"arrow","p":[280,170,280,110],"c":"force","w":2.6,"head":8},{"t":"text","p":[280,100],"s":"object","c":"force","size":11},{"t":"arrow","p":[460,170,460,200],"c":"force2","w":2.6,"head":8},{"t":"text","p":[464,218],"s":"image","c":"force2","size":11,"a":"start"},{"t":"line","p":[280,110,640,110],"c":"force3","w":1.4},{"t":"line","p":[640,110,460,200],"c":"force3","w":1.4},{"t":"line","p":[280,110,640,200],"c":"force4","w":1.4},{"t":"line","p":[640,200,420,200],"c":"force4","w":1.4},{"t":"line","p":[280,110,625,282.5],"c":"muted","w":1.4},{"t":"text","p":[648,38],"s":"concave mirror","c":"body","size":11,"a":"start"},{"t":"text","p":[280,190],"s":"3f","c":"muted","size":11}]}
---
Formation of the image in a concave mirror of focal length $f$ for an object placed at $3f$. The three principal rays meet at the real, inverted image, at $1.5f$ from the mirror and half the size of the object.
:::

The conjugate-point equation holds only for rays close to the axis. In a spherical mirror the parallel rays that strike the outer zones are reflected across the axis a little closer to the mirror than the central ones, and the image of a star becomes a blur: this is **spherical aberration**. A mirror in the shape of a **paraboloid** eliminates it, because all the rays parallel to the axis are reflected exactly to the focus. The primary mirrors of telescopes are therefore paraboloids or similar surfaces, worked to a precision of a few tens of nanometres, a small fraction of the wavelength of light.

The history of the Hubble Space Telescope shows how much this precision counts. After the launch, in 1990, the first images turned out blurred: the $2.4$ m primary mirror had been worked to the wrong shape, flatter than planned towards the edge by about $2.2$ μm, because of an error in the instrument used to check its shape. An error of two thousandths of a millimetre was enough to scatter the light of a star into a halo. In December 1993 the astronauts of the first servicing mission installed corrective optics designed to compensate exactly for the aberration, and since then Hubble has produced sharp images.

## Thin lenses {#lenti}

A lens is a piece of glass bounded by two curved surfaces. Each surface refracts light according to Snell’s law; a lens thicker at the centre than at the edges makes parallel rays converge to a focus, a lens thinner at the centre makes them diverge. If the thickness is small compared with the radii of curvature of the surfaces, the lens is called **thin** and behaves in a simple way.

::: legge Thin lenses
The focal length of a thin lens of index $n$ in air, with surfaces of radii $R_1$ and $R_2$, is given by the lensmaker’s equation

$$\frac1f=(n-1)\left(\frac{1}{R_1}-\frac{1}{R_2}\right).$$

The distances of the object and of the image satisfy the same equation as for mirrors, $1/p+1/i=1/f$, with the real image on the opposite side of the lens from the object.
:::

For a biconvex lens with surfaces of radius $20$ cm, that is, $R_1=20$ cm and $R_2=-20$ cm according to the sign convention, and glass with $n=1.5$, the focal length is $20$ cm. Figure 3 shows the formation of the image.

::: figura lente
{"w":760,"h":290,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[390,50],[400,42],[410,50],[410,250],[400,258],[390,250]],"c":"body","w":2.4,"close":true},{"t":"circle","p":[305,150,3.5],"c":"ax"},{"t":"text","p":[305,170],"s":"F","c":"ax","size":12},{"t":"circle","p":[495,150,3.5],"c":"ax"},{"t":"text","p":[495,170],"s":"F′","c":"ax","size":12},{"t":"arrow","p":[115,150,115,90],"c":"force","w":2.6,"head":8},{"t":"text","p":[115,80],"s":"object","c":"force","size":11},{"t":"arrow","p":[542.5,150,542.5,180],"c":"force2","w":2.6,"head":8},{"t":"text","p":[548.5,198],"s":"image","c":"force2","size":11,"a":"start"},{"t":"line","p":[115,90,400,90],"c":"force3","w":1.4},{"t":"line","p":[400,90,582.5,205.3],"c":"force3","w":1.4},{"t":"line","p":[115,90,582.5,188.4],"c":"muted","w":1.4},{"t":"line","p":[115,90,400,180],"c":"force4","w":1.4},{"t":"line","p":[400,180,582.5,180],"c":"force4","w":1.4},{"t":"text","p":[115,170],"s":"3f","c":"muted","size":11},{"t":"text","p":[400,30],"s":"converging lens","c":"body","size":11}]}
---
Formation of the image in a thin converging lens for an object at $3f$: the ray parallel to the axis passes through the second focus, the ray through the centre of the lens goes straight on, the ray through the first focus comes out parallel. The image is real, inverted and half the size.
:::

Lenses suffer from a defect that mirrors do not have. The refractive index depends on the wavelength, and with it the focal length: blue light is focused closer to the lens than red light, and the image of a star appears surrounded by a coloured halo. This is **chromatic aberration**. Newton considered it impossible to correct and for this reason built the first working mirror telescope in 1668. In 1758 John Dollond patented the **achromatic doublet**, a pair of lenses of different glasses, one converging and one diverging, whose dispersions compensate each other for two wavelengths. Doublets made the great refractors of the nineteenth century possible.

## The telescope {#telescopio}

The simplest astronomical telescope, proposed by Kepler in 1611, consists of two converging lenses. The **objective**, with a long focal length $f_{\rm ob}$, forms at its own focus a real, inverted image of distant objects. The **eyepiece**, with a short focal length $f_{\rm oc}$, is placed so that this image falls at its focus: the rays come out parallel again and the eye sees them as if they came from a distant object, but under a larger angle.

::: legge Angular magnification and image scale
The ratio between the angle under which the object is seen in the telescope and that with the naked eye is

$$M=-\frac{f_{\rm ob}}{f_{\rm oc}},$$

where the sign indicates an inverted image. In the focal plane of the objective an angle $\theta$ in radians corresponds to the distance $s=f_{\rm ob}\,\theta$: the **image scale** is $206{,}265''/f_{\rm ob}$ per unit length.
:::

With an objective of $900$ mm and an eyepiece of $25$ mm the magnification is $36$ times; changing the eyepiece for one of $10$ mm it becomes $90$. The magnification is thus chosen by changing the eyepiece, and it is the least important of the quantities of a telescope. Figure 4 shows the layout.

::: figura telescopio
{"w":760,"h":330,"items":[{"t":"line","p":[40,150,740,150],"c":"ax","w":1.2},{"t":"poly","pts":[[112,55],[120,47],[128,55],[128,245],[120,253],[112,245]],"c":"body","w":2.2,"close":true},{"t":"poly","pts":[[642,105],[650,97],[658,105],[658,195],[650,203],[642,195]],"c":"body","w":2.2,"close":true},{"t":"line","p":[540,40,540,260],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[40,73.7,120,80],"c":"force","w":1.4},{"t":"line","p":[120,80,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,143.7,120,150],"c":"force","w":1.4},{"t":"line","p":[120,150,540,183.1],"c":"force","w":1.4},{"t":"line","p":[40,213.7,120,220],"c":"force","w":1.4},{"t":"line","p":[120,220,540,183.1],"c":"force","w":1.4},{"t":"line","p":[540,183.1,650,120],"c":"force2","w":1.4},{"t":"line","p":[650,120,770,83.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,150],"c":"force2","w":1.4},{"t":"line","p":[650,150,770,113.9],"c":"force2","w":1.4},{"t":"line","p":[540,183.1,650,180],"c":"force2","w":1.4},{"t":"line","p":[650,180,770,143.9],"c":"force2","w":1.4},{"t":"text","p":[120,35],"s":"objective, f_ob","c":"body","size":11},{"t":"text","p":[650,88],"s":"eyepiece, f_oc","c":"body","size":11},{"t":"text","p":[540,278],"s":"common focus","c":"muted","size":10},{"t":"line","p":[120,315,540,315],"c":"muted","w":1.2},{"t":"text","p":[330,308],"s":"f_ob","c":"muted","size":11},{"t":"line","p":[540,315,650,315],"c":"muted","w":1.2},{"t":"text","p":[595,308],"s":"f_oc","c":"muted","size":11},{"t":"text","p":[40,255],"s":"light from a star","c":"force","size":11,"a":"start"}]}
---
Layout of a Keplerian telescope. The objective forms at the common focus a real, inverted image of a distant object; the eyepiece turns it back into parallel rays, inclined at a larger angle. The angular magnification is the ratio between the two focal lengths.
:::

In modern telescopes the eye is replaced by a detector placed in the focal plane, and what counts is the image scale. A telescope with a focal length of $10$ m has a scale of about $20''$ per millimetre: the Moon, about half a degree wide, forms on it an image of about $9$ cm. The ratio between focal length and diameter, the **focal ratio** $f/D$, fixes instead the brightness of the image of an extended object, such as a nebula: for the same focal ratio, different telescopes give images of equal surface brightness, larger in the longer telescopes.

Mirror telescopes replace the objective with a concave mirror. In Newton’s design an inclined plane mirror deflects the light towards an eyepiece at the side; in Cassegrain’s design a convex secondary mirror sends it back through a hole at the centre of the primary, lengthening the focal length in a short tube. Mirrors have three decisive advantages. They produce no chromatic aberration, because reflection does not depend on wavelength. The light does not pass through the glass, which can therefore be opaque, with bubbles, and even honeycombed to make it lighter. Above all, a mirror is supported from behind over its whole surface, while a lens can be held only by its edge and deforms under its own weight. The largest refractor ever used in astronomy, that of the Yerkes observatory, inaugurated in 1897, has an objective of about $1$ m: since then all large telescopes have been reflectors.

## Gathering light {#raccolta}

For an astronomer the main task of a telescope is to gather light. A star is so distant that it remains a point even in the largest telescopes; what the telescope can do is concentrate on the detector the light that has fallen on a large surface, proportional to the square of the diameter $D$. Compared with the pupil of an eye adapted to the dark, about $7$ mm wide, an objective of diameter $D$ gathers $(D/7\ {\rm mm})^2$ times more light.

The apparent brightness of stars is measured in **magnitudes**, a scale inherited from the Greek astronomers and made quantitative by Norman Pogson in 1856: a difference of $5$ magnitudes corresponds to a ratio of $100$ between the fluxes, and fainter stars have larger magnitudes. As a formula, $m_1-m_2=-2.5\log_{10}(F_1/F_2)$. With the naked eye, under a dark sky, we see stars down to about sixth magnitude.

::: legge Limiting magnitude of a telescope
If the eye sees at most stars of magnitude $m_{\rm occhio}$, a telescope of diameter $D$ used visually shows stars down to

$$m_{\rm lim}=m_{\rm occhio}+5\log_{10}\frac{D}{d_p},$$

where $d_p\approx7$ mm is the diameter of the pupil. The term $5\log_{10}(D/d_p)$ is the gain in magnitudes due to the greater gathering of light.
:::

Figure 5 shows the relation, which is the model in the lab of this unit. A pair of binoculars with $5$ cm objectives gains about $4.3$ magnitudes; an amateur telescope of $10$ cm reaches about magnitude $11.8$; a telescope of $1$ m reaches $16.8$; one of $10$ m reaches $21.8$. Under a sky polluted by city lights, where the naked eye reaches fourth magnitude or less, all the values fall by the same amount.

::: figura raccolta
{"w":760,"h":290,"items":[{"t":"axes","o":[90,255],"x":[660,"diameter D, cm"],"y":[240,"limiting magnitude"],"sx":200,"sy":9,"xt":[[0,"1"],[1,"10"],[2,"100"]],"yt":[[0,"0"],[5,"5"],[10,"10"],[15,"15"],[20,"20"],[25,"25"]]},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0,6.7745098],[0.05,7.0245098],[0.1,7.2745098],[0.15,7.5245098],[0.2,7.7745098],[0.25,8.0245098],[0.3,8.2745098],[0.35,8.5245098],[0.4,8.7745098],[0.45,9.0245098],[0.5,9.2745098],[0.55,9.5245098],[0.6,9.7745098],[0.65,10.0245098],[0.7,10.2745098],[0.75,10.5245098],[0.8,10.7745098],[0.85,11.0245098],[0.9,11.2745098],[0.95,11.5245098],[1,11.7745098],[1.05,12.0245098],[1.1,12.2745098],[1.15,12.5245098],[1.2,12.7745098],[1.25,13.0245098],[1.3,13.2745098],[1.35,13.5245098],[1.4,13.7745098],[1.45,14.0245098],[1.5,14.2745098],[1.55,14.5245098],[1.6,14.7745098],[1.65,15.0245098],[1.7,15.2745098],[1.75,15.5245098],[1.8,15.7745098],[1.85,16.0245098],[1.9,16.2745098],[1.95,16.5245098],[2,16.7745098],[2.05,17.0245098],[2.1,17.2745098],[2.15,17.5245098],[2.2,17.7745098],[2.25,18.0245098],[2.3,18.2745098],[2.35,18.5245098],[2.4,18.7745098],[2.45,19.0245098],[2.5,19.2745098],[2.55,19.5245098],[2.6,19.7745098],[2.65,20.0245098],[2.7,20.2745098],[2.75,20.5245098],[2.8,20.7745098],[2.85,21.0245098],[2.9,21.2745098],[2.95,21.5245098],[3,21.7745098]],"c":"force2","w":2.4},{"t":"text","p":[550,80.5],"s":"dark sky","c":"force2","size":10},{"t":"plot","o":[90,255],"sx":200,"sy":9,"pts":[[0,4.7745098],[0.05,5.0245098],[0.1,5.2745098],[0.15,5.5245098],[0.2,5.7745098],[0.25,6.0245098],[0.3,6.2745098],[0.35,6.5245098],[0.4,6.7745098],[0.45,7.0245098],[0.5,7.2745098],[0.55,7.5245098],[0.6,7.7745098],[0.65,8.0245098],[0.7,8.2745098],[0.75,8.5245098],[0.8,8.7745098],[0.85,9.0245098],[0.9,9.2745098],[0.95,9.5245098],[1,9.7745098],[1.05,10.0245098],[1.1,10.2745098],[1.15,10.5245098],[1.2,10.7745098],[1.25,11.0245098],[1.3,11.2745098],[1.35,11.5245098],[1.4,11.7745098],[1.45,12.0245098],[1.5,12.2745098],[1.55,12.5245098],[1.6,12.7745098],[1.65,13.0245098],[1.7,13.2745098],[1.75,13.5245098],[1.8,13.7745098],[1.85,14.0245098],[1.9,14.2745098],[1.95,14.5245098],[2,14.7745098],[2.05,15.0245098],[2.1,15.2745098],[2.15,15.5245098],[2.2,15.7745098],[2.25,16.0245098],[2.3,16.2745098],[2.35,16.5245098],[2.4,16.7745098],[2.45,17.0245098],[2.5,17.2745098],[2.55,17.5245098],[2.6,17.7745098],[2.65,18.0245098],[2.7,18.2745098],[2.75,18.5245098],[2.8,18.7745098],[2.85,19.0245098],[2.9,19.2745098],[2.95,19.5245098],[3,19.7745098]],"c":"force4","w":2.4},{"t":"text","p":[550,132.5],"s":"city sky","c":"force4","size":10},{"t":"circle","p":[229.8,162.6,4],"c":"force"},{"t":"text","p":[221.8,154.6],"s":"binoculars","c":"ax","size":10,"a":"end"},{"t":"circle","p":[290,149,4],"c":"force"},{"t":"text","p":[282,141],"s":"10 cm","c":"ax","size":10,"a":"end"},{"t":"circle","p":[490,104,4],"c":"force"},{"t":"text","p":[482,96],"s":"1 m","c":"ax","size":10,"a":"end"}]}
---
Limiting magnitude as a function of the diameter of the objective, on a logarithmic scale, for an eye that unaided reaches magnitude $6$ under a dark sky and magnitude $4$ under a city sky. Every factor of ten in the diameter gains five magnitudes, that is, a factor of one hundred in flux.
:::

Electronic detectors have pushed these limits much further. A CCD sensor records most of the photons that strike it, against a few per cent for the eye, and accumulates light for hours: the limit is set by the noise of the sky background and of the detector. By adding hundreds of hours of exposure, Hubble’s ultra-deep fields have reached galaxies beyond magnitude $29$, more than a billion times fainter than the faintest stars visible to the naked eye. For a point source limited by noise, with the same detector and sky, the time needed to reach a given precision is inversely proportional to the area of the telescope: a $10$ m telescope does in one hour what a $1$ m one does in a hundred.

## Ever larger mirrors {#giganti}

In the twentieth century the race for large telescopes was a race for mirrors. The Hale telescope on Mount Palomar, with a $5.08$ m mirror inaugurated in 1948, remained for decades the largest in the world: a much larger monolithic mirror becomes too heavy and deforms with temperature and inclination. The solution was to divide the mirror into segments. The Keck telescopes, on Mauna Kea, which entered service in the 1990s, have $10$ m mirrors made of $36$ hexagonal segments, kept aligned by sensors and actuators to a precision of a few nanometres. Today more than a dozen telescopes have primary mirrors of at least $8$ m.

The James Webb Space Telescope has taken the same technique into space. Its $6.5$ m primary mirror is made of $18$ hexagonal segments of beryllium coated with gold, which reflects the infrared well; folded to fit into the nose of the rocket, it opened after the launch, which took place on 25 December 2021. The collecting area, about $25$ m², is about six times that of Hubble.

The next step is ESO’s Extremely Large Telescope, under construction on Cerro Armazones, in the Atacama desert in Chile, at an altitude of $3046$ m. Its $39$ m primary mirror will be made of $798$ segments, with a collecting area of $978$ m²: more than all the present large telescopes put together. According to ESO’s updated schedule, technical first light is planned for March 2029 and the first scientific observations for the end of 2030. Figure 6 compares the diameters.

::: figura giganti
{"w":760,"h":295,"items":[{"t":"rect","p":[150,50,93,18],"c":"force4","r":3},{"t":"text","p":[140,63],"s":"pupil of the eye","c":"ax","size":11,"a":"end"},{"t":"text","p":[249,63],"s":"0.007 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,80,330.9,18],"c":"force2","r":3},{"t":"text","p":[140,93],"s":"Yerkes (1897)","c":"ax","size":11,"a":"end"},{"t":"text","p":[486.9,93],"s":"1.02 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,110,371.8,18],"c":"force2","r":3},{"t":"text","p":[140,123],"s":"Hubble (1990)","c":"ax","size":11,"a":"end"},{"t":"text","p":[527.8,123],"s":"2.4 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,140,407.6,18],"c":"force2","r":3},{"t":"text","p":[140,153],"s":"Hale (1948)","c":"ax","size":11,"a":"end"},{"t":"text","p":[563.6,153],"s":"5.08 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,170,419.4,18],"c":"force2","r":3},{"t":"text","p":[140,183],"s":"Webb (2021)","c":"ax","size":11,"a":"end"},{"t":"text","p":[575.4,183],"s":"6.5 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,200,440,18],"c":"force2","r":3},{"t":"text","p":[140,213],"s":"Keck (1993)","c":"ax","size":11,"a":"end"},{"t":"text","p":[596,213],"s":"10 m","c":"ax","size":10,"a":"start"},{"t":"rect","p":[150,230,505,18],"c":"force2","r":3},{"t":"text","p":[140,243],"s":"ELT (first light 2029)","c":"ax","size":11,"a":"end"},{"t":"text","p":[661,243],"s":"39 m","c":"ax","size":10,"a":"start"},{"t":"line","p":[150,262,700,262],"c":"ax","w":1.2},{"t":"line","p":[150,262,150,268],"c":"ax","w":1.2},{"t":"text","p":[150,282],"s":"1 mm","c":"ax","size":10},{"t":"line","p":[260,262,260,268],"c":"ax","w":1.2},{"t":"text","p":[260,282],"s":"1 cm","c":"ax","size":10},{"t":"line","p":[370,262,370,268],"c":"ax","w":1.2},{"t":"text","p":[370,282],"s":"10 cm","c":"ax","size":10},{"t":"line","p":[480,262,480,268],"c":"ax","w":1.2},{"t":"text","p":[480,282],"s":"1 m","c":"ax","size":10},{"t":"line","p":[590,262,590,268],"c":"ax","w":1.2},{"t":"text","p":[590,282],"s":"10 m","c":"ax","size":10},{"t":"text","p":[700,282],"s":"diameter","c":"ax","size":11,"a":"end"}]}
---
Diameters of some instruments, on a logarithmic scale, from the pupil of the eye to the Extremely Large Telescope. The light gathered grows with the square of the diameter: with its $978$ m² the ELT gathers about twenty-five million times more of it than the eye.
:::

A large telescope gathers more light, but from the ground it does not automatically see more detail. The turbulence of the atmosphere shifts and distorts the images of the stars many times per second, and in a long exposure it broadens them to about one arcsecond, a little less at the best sites. Large modern telescopes correct it with **adaptive optics**: a deformable mirror, controlled hundreds or thousands of times per second by the measurements of a reference star or of an artificial star produced with a laser, cancels a large part of the distortion. The limit that remains is diffraction, the theme of the chapter [Diffraction and resolving power](unit:physics-29).

## An experiment: a telescope with two lenses {#esperienza}

A working Keplerian telescope can be built with a lens from a pair of reading glasses and a magnifying glass. Reading lenses are sold by dioptres, the inverse of the focal length in metres: a $+1$ dioptre lens has a focal length of $1$ m, a $+2$ one of $50$ cm.

::: metodo A telescope with two lenses
1. Measure the focal length of the two lenses: in a room, hold the lens parallel to a wall opposite a bright window and move it until the sharp, inverted image of the window appears on the wall. The distance between lens and wall is, to a good approximation, the focal length. Never use the Sun for this measurement.
2. Fix the reading lens, the objective, at the end of a cardboard tube or of a thin rod, and the magnifying glass, the eyepiece, at a distance equal to the sum of the two focal lengths.
3. Look through the eyepiece at a distant object, such as a bell tower or an antenna, and adjust the distance until the image is sharp, inverted and magnified.
4. Estimate the magnification by looking at a distant brick wall with one eye in the telescope and the other unaided, and counting how many bricks seen with the naked eye correspond to one brick seen in the telescope. Compare the result with the ratio between the focal lengths.
5. Look at the edges of a light object against the sky: coloured fringes appear, the trace of the chromatic aberration of a simple lens. Stopping down the objective with a perforated card reduces the fringes but makes the image darker.
6. In the evening, point the telescope at the Moon: with an objective of $1$ m focal length and an eyepiece of $5$ cm the magnification is about $20$, similar to that of Galileo’s spyglass.
:::

The experiment shows that the magnification depends on the ratio of the focal lengths, that the image is inverted and that a simple lens produces chromatic aberration, the defect that drove Newton to build a mirror telescope.

## Common mistakes {#errori}

::: errore Believing that magnification is the main quality of a telescope
The magnification is changed by replacing the eyepiece, and beyond a certain value it only makes the image larger and darker. The qualities that count are the diameter, which fixes the light gathered and the resolution, and the quality of the optics.
:::

::: errore Thinking that atmospheric refraction shifts all the stars in the same way
Refraction is zero at the zenith and grows rapidly towards the horizon, where it exceeds half a degree. A low star appears higher than it is, and its shift also depends on the wavelength.
:::

::: errore Confusing total reflection with the reflection of a mirror
A metal mirror reflects at every angle but absorbs part of the light; total reflection takes place only beyond the critical angle, and only in passing from a more refractive medium to a less refractive one, but it reflects all the light.
:::

::: errore Applying the conjugate-point equation to rays far from the axis
The equation $1/p+1/i=1/f$ holds for rays close to the axis. For very wide spherical mirrors the outer rays come to a focus at a different point, and the image suffers from spherical aberration: this is why telescope mirrors are paraboloids.
:::

::: errore Thinking that a larger telescope always gives sharper images from the ground
Without adaptive optics the turbulence of the atmosphere limits the sharpness to about one arcsecond whatever the diameter. A large telescope gathers more light and sees fainter objects; to see more detail we need adaptive optics or space.
:::

## Summary {#sintesi}

::: sintesi In short
- In reflection the angle of reflection is equal to the angle of incidence; in refraction Snell’s law holds, $n_1\sin\theta_1=n_2\sin\theta_2$, with $n=c/v$.
- Atmospheric refraction raises low stars, by about $34'$ at the horizon; dispersion separates the colours.
- Beyond the critical angle, $\sin\theta_c=n_2/n_1$, reflection is total; at Brewster’s angle, $\tan\theta_B=n_2/n_1$, the reflected light is polarised.
- For spherical mirrors and thin lenses $1/p+1/i=1/f$ holds with $m=-i/p$; for a mirror $f=R/2$, for a lens the lensmaker’s equation holds.
- Spherical aberration is eliminated with parabolic mirrors, chromatic aberration with achromatic doublets or by using mirrors.
- A telescope has angular magnification $f_{\rm ob}/f_{\rm oc}$ and image scale $206{,}265''/f_{\rm ob}$; the focal ratio fixes the brightness of extended images.
- The light gathered grows as $D^2$; the limiting magnitude grows by $5\log_{10}(D/d_p)$.
- From the $5$ m Hale telescope the path leads to the segmented mirrors of Keck, of the James Webb Space Telescope and of the Extremely Large Telescope, with $39$ m and $798$ segments.
:::

## Glossary {#glossario}

- **Geometrical optics**: description of light as straight rays, valid for obstacles much larger than the wavelength.
- **Refractive index**: ratio $c/v$ between the speed of light in a vacuum and in the medium.
- **Snell’s law**: law $n_1\sin\theta_1=n_2\sin\theta_2$ of refraction.
- **Dispersion**: dependence of the refractive index on the wavelength.
- **Atmospheric refraction**: deflection of starlight in the atmosphere, which makes the stars appear higher.
- **Critical angle**: angle of incidence beyond which reflection is total.
- **Brewster’s angle**: angle of incidence at which the reflected light is completely polarised.
- **Focal length**: distance between a mirror or a lens and the point where the rays parallel to the axis converge.
- **Spherical aberration**: defect of spherical mirrors and lenses, in which the outer rays come to a focus at a different point from the central ones.
- **Chromatic aberration**: defect of lenses, in which different colours come to a focus at different distances.
- **Angular magnification**: ratio between the angle under which an object is seen in the instrument and with the naked eye.
- **Image scale**: angle in the sky that corresponds to a unit of length in the focal plane.
- **Focal ratio**: ratio between focal length and diameter of the objective.
- **Limiting magnitude**: magnitude of the faintest stars visible with an instrument.
- **Adaptive optics**: real-time correction of atmospheric turbulence with a deformable mirror.

## Exercises {#esercizi}

::: esercizio A ray in water [base]
A ray of light passes from air into water, with $n=1.333$, at an angle of incidence of $45°$. Calculate the angle of refraction.
>>> soluzione
From Snell’s law $\sin\theta_2=\sin45°/1.333\approx0.530$, so $\theta_2\approx32.0°$: the ray bends towards the normal.
:::

::: esercizio A concave mirror [base]
A concave mirror has radius of curvature $2$ m. An object is $3$ m from the mirror. Calculate the position and the magnification of the image.
>>> soluzione
The focal length is $f=R/2=1$ m. From the conjugate-point equation $1/i=1-1/3=2/3$, so $i=1.5$ m. The magnification is $m=-i/p=-0.5$: a real, inverted image, half the size.
:::

::: esercizio Changing the eyepiece [base]
A telescope has an objective of focal length $900$ mm. Calculate the angular magnification with eyepieces of $25$ mm and of $10$ mm.
>>> soluzione
The magnification is the ratio between the focal lengths: $900/25=36$ and $900/10=90$. The image is inverted in both cases.
:::

::: esercizio A $20$ cm telescope [base]
How many times more light than a $7$ mm pupil does a $20$ cm telescope gather? What limiting magnitude does it reach, if the naked eye reaches $6$?
>>> soluzione
The ratio between the areas is $(200/7)^2\approx816$. The gain in magnitudes is $5\log_{10}(200/7)\approx7.3$, so the limiting magnitude is about $13.3$.
:::

::: esercizio The critical angle of a glass [base]
Calculate the critical angle for light passing from glass, with $n=1.52$, into air.
>>> soluzione
We have $\sin\theta_c=1/1.52\approx0.658$, so $\theta_c\approx41.1°$. A ray that strikes the inner surface at a larger angle is entirely reflected.
:::

::: esercizio The Moon in the focal plane [base]
A telescope has focal length $2$ m. Calculate the image scale in arcseconds per millimetre and the size of the image of the Moon, $31'$ wide.
>>> soluzione
The scale is $206{,}265''/2000\ {\rm mm}\approx103''$/mm. The Moon, $31'=1860''$, forms an image of about $1860/103\approx18$ mm.
:::

::: esercizio Red and blue in the same lens [medio]
A biconvex lens has surfaces of radius $20$ cm. The glass has index $1.53$ for blue light and $1.51$ for red light. Calculate the two focal lengths and their difference.
>>> soluzione
For a symmetrical biconvex lens $1/f=2(n-1)/R$, so $f=R/(2(n-1))$. We obtain $f_{\rm blu}\approx18.9$ cm and $f_{\rm red}\approx19.6$ cm: the two colours come to a focus about $0.7$ cm apart, and the image of a star is surrounded by a coloured halo.
:::

::: esercizio The setting Sun [medio]
At the horizon atmospheric refraction is about $34'$ and the apparent radius of the Sun about $16'$. When the lower edge of the Sun seems to touch the horizon, where would the Sun be without the atmosphere?
>>> soluzione
At that moment the centre appears at an altitude of $16'$. Refraction raises it by about $34'$, so its true altitude is about $16'-34'=-18'$, and the upper edge is at about $-2'$: the Sun is already entirely below the horizon.
:::

::: esercizio Reflections on water and on glass [medio]
Calculate Brewster’s angle for light reflected by water, $n=1.333$, and by a glass with $n=1.5$.
>>> soluzione
From $\tan\theta_B=n$ we obtain $\theta_B\approx53.1°$ for water and $\theta_B\approx56.3°$ for glass. At these angles the reflected light is polarised with the field parallel to the surface.
:::

::: esercizio Webb and Hubble [medio]
Hubble’s mirror has diameter $2.4$ m; that of the James Webb Space Telescope has a collecting area of about $25$ m². Calculate the ratio between the areas, using for Hubble the geometric area of the circle, and the gain in magnitudes.
>>> soluzione
The area of Hubble is $\pi\cdot1.2^2\approx4.5$ m², and the ratio is about $5.5$. The gain is $2.5\log_{10}5.5\approx1.9$ magnitudes. With Hubble’s effective area, reduced by the secondary mirror, the ratio rises to about six.
:::

::: esercizio The ELT and the eye [medio]
Calculate how many times more light than the eye, with a $7$ mm pupil, and than Hubble the Extremely Large Telescope gathers, with $978$ m², and the gain in magnitudes with respect to the eye.
>>> soluzione
The area of the pupil is $\pi(3.5\cdot10^{-3})^2\approx3.85\cdot10^{-5}$ m², and the ratio is about $2.5\cdot10^{7}$. The gain is $2.5\log_{10}(2.5\cdot10^{7})\approx18.5$ magnitudes. With respect to Hubble’s $4.5$ m² the ratio is about $220$.
:::

::: esercizio The exit pupil [medio]
The rays that come out of the eyepiece form a beam of diameter $D/M$, the exit pupil. For a $20$ cm telescope with an objective of focal length $1000$ mm, what minimum magnification is needed for all the light to enter a $7$ mm pupil, and with which eyepiece?
>>> soluzione
We need $D/M\le7$ mm, that is, $M\ge200/7\approx29$. The focal length of the eyepiece must be at most $1000/28.6\approx35$ mm; with a longer eyepiece part of the light gathered stays outside the eye.
:::

::: esercizio Telescope hours [avanzato]
For a point source limited by the noise of the sky the exposure time needed for a given precision is inversely proportional to the area of the telescope. If an observation requires one hour with a $10$ m telescope, how long would it take with a $1$ m one, and how long with the ELT, estimating the areas from the square of the diameters?
>>> soluzione
With $1$ m the time grows by $(10/1)^2=100$, so a hundred hours are needed. With the ELT it is reduced by $(39/10)^2\approx15$, and about one fifteenth of an hour is enough, about four minutes.
:::

::: esercizio The error in Hubble’s mirror [avanzato]
An astronomical mirror must have the correct shape to within about one twentieth of the wavelength. Compare the $2.2$ μm error of Hubble’s mirror with this tolerance for light of $633$ nm and with the wavelength of $500$ nm.
>>> soluzione
The tolerance is $633/20\approx32$ nm, and Hubble’s error was about $70$ times larger:

$$\frac{2200\ {\rm nm}}{31.7\ {\rm nm}}\approx69.$$

Compared with $500$ nm the error is more than four wavelengths: enough to scatter the light of a star into a halo.
:::

::: esercizio Galileo’s spyglass [avanzato]
Galileo’s spyglass used a converging objective and a diverging eyepiece. With an objective of focal length $1.0$ m and an eyepiece of focal length $-50$ mm, calculate the magnification and the length of the tube, knowing that the foci on the side of the eye coincide.
>>> soluzione
The magnification is $M=-f_{\rm ob}/f_{\rm oc}=+20$: the positive sign indicates an upright image, the advantage of the Galilean design for terrestrial use. The distance between the lenses is $f_{\rm ob}+f_{\rm oc}=1000-50=950$ mm, shorter than in a Keplerian telescope with the same magnification.
:::

::: esercizio Pixels and diffraction [avanzato]
A $8.2$ m telescope with focal ratio $15$ has a detector with $15$ μm pixels. Calculate the scale in arcseconds per pixel and compare it with the radius of the diffraction disc, $1.22\lambda/D$, at $2.2$ μm.
>>> soluzione
The focal length is $15\cdot8.2=123$ m and the scale $206{,}265''/123{,}000\ {\rm mm}\approx1.68''$/mm, that is, about $0.025''$ per pixel. The radius of the disc is

$$1.22\cdot\frac{2.2\cdot10^{-6}}{8.2}\cdot206{,}265''\approx0.068'',$$

about $2.7$ pixels: the diffraction-limited image, obtained with adaptive optics, is well sampled.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is D. Halliday, R. Resnick, J. Walker, *Fundamentals of Physics*, 12th extended edition, Wiley, 2022, modules 33.5 (reflection and refraction), 33.6 (total reflection), 33.7 (polarisation by reflection), 34.1 (plane mirrors), 34.2 (spherical mirrors), 34.3 (spherical refracting surfaces), 34.4 (thin lenses) and 34.5 (optical instruments); the astronomical orientation and the data come from the following primary sources.

1. G. Galilei, *Sidereus Nuncius*, Venice, 1610; I. Newton, *Philosophical Transactions of the Royal Society* 7, 4004 (1672): the reflecting telescope.
2. N. Pogson, *Monthly Notices of the Royal Astronomical Society* 17, 12 (1856): the magnitude scale.
3. G. G. Bennett, *Journal of Navigation* 35, 255 (1982): astronomical refraction near the horizon.
4. L. Allen and co-workers, *The Hubble Space Telescope Optical Systems Failure Report*, NASA, 1990: the error in the primary mirror.
5. M. W. McElwain and co-workers, *Publications of the Astronomical Society of the Pacific* 135, 058001 (2023): the telescope of the James Webb Space Telescope.
6. ESO, technical data sheets and schedule of the Extremely Large Telescope, 2025 update: diameter, segments, collecting area and first-light dates.
7. DESI Collaboration, *Astronomical Journal* 164, 207 (2022): the five-thousand-fibre instrument of the Mayall telescope.
