/** La relazione principale di ogni unità, scritta per il compositore delle formule (3.1.0). Dice la stessa cosa del
 * campo `formula` del modello in curriculum.js, che resta la forma in testo semplice; tests/fogli.test.mjs controlla
 * che le due abbiano le stesse grandezze e gli stessi numeri. */
import { inglese } from '../lingua.js';
const F = {
    'math-c01': String.raw`y=x\left(1+\dfrac{a}{100}\right)`, 'math-c02': String.raw`y=(x-a)(x+a)=x^2-a^2`, 'math-c03': String.raw`y=\sqrt{x-a}`,
    'math-c04': String.raw`r(x)=ax+b-(-x+4)`, 'math-c05': String.raw`m(x)=ax+b,\quad\text{ammissibile se }m\ge 0`, 'math-c06': String.raw`y=a\,e^{bx}`,
    'math-c07': String.raw`d=\sqrt{(x-a)^2+b^2}`, 'math-c08': String.raw`y=a(x-b)^2`, 'math-c09': String.raw`y=a\sin(x+b)`,
    'math-c10': String.raw`P(k)=\binom{n}{k}p^k(1-p)^{n-k}`, 'math-c11': String.raw`\text{Area}=\dfrac{\text{base}\times\text{altezza}}{2}`, 'math-a': String.raw`P(x)=(x-a)^2(x+2)`,
    'math-b': String.raw`\text{Ampiezza}(n)=\dfrac{a}{2^n}`, 'math-p01': String.raw`S_n=\dfrac{a\left(1-b^{\,n+1}\right)}{1-b}`, 'math-p02': String.raw`\lVert v_n\rVert=\sqrt{a^{2n}+b^{2n}}`,
    'math-p03': String.raw`\operatorname{Re}(z^n)=a^n\cos(nb)`, 'math-p04': String.raw`A(x)=\int_0^x a\,t^2\,dt=\dfrac{a\,x^3}{3}`, 'math-p05': String.raw`z_{n+1}=\dfrac{1}{2}\left(z_n+\dfrac{a}{z_n}\right)`,
    'math-p06': String.raw`x'=a\cos\theta-b\sin\theta`, 'math-p07': String.raw`H(p)=-p\log_a p-(1-p)\log_a(1-p)`, 'math-p08': String.raw`x_{n+1}=a\,x_n(1-x_n)`,
    'math-p09': String.raw`y=\sin x+\dfrac{a\sin 3x}{3}+\dfrac{b\sin 5x}{5}`, 'math-p10': String.raw`R_{\mathrm{eq}}=\dfrac{x\,a}{x+a}`, 'math-p11': String.raw`T=b+(80-b)\,e^{-at}`, 'math-p12': String.raw`E_n=a\left(n+\dfrac12\right)`,
    'physics-01': String.raw`\sigma_{\text{media}}=\dfrac{a}{\sqrt n}`, 'physics-02': String.raw`|\vec v|=\sqrt{v_x^2+v_y^2}`, 'physics-03': String.raw`s(t)=at+b`, 'physics-04': String.raw`s(t)=bt+\dfrac{at^2}{2}`,
    'physics-05': String.raw`y=x\tan\theta-\dfrac{g\,x^2}{2v_0^2\cos^2\theta}`, 'physics-06': String.raw`a=\dfrac{F}{m}`, 'physics-07': String.raw`F_{s,\max}=\mu_s N`, 'physics-08': String.raw`K=\dfrac{mv^2}{2}`,
    'physics-09': String.raw`p=mv`, 'physics-10': String.raw`I=mr^2`, 'physics-11': String.raw`\tau=rF\sin\theta`, 'physics-12': String.raw`g(r)=\dfrac{\mu}{r^2}`, 'physics-13': String.raw`v_c=\sqrt{\dfrac{\mu}{r}}`,
    'physics-14': String.raw`\Delta p=\rho g h`, 'physics-15': String.raw`F_A=\rho g V`, 'physics-16': String.raw`x(t)=A\cos(\omega t)`, 'physics-17': String.raw`y(x)=A\sin\dfrac{2\pi x}{\lambda},\quad t=0`, 'physics-18': String.raw`p=\dfrac{nRT}{V}`,
    'physics-19': String.raw`Q=mc\,\Delta T`, 'physics-20': String.raw`\eta_C=1-\dfrac{T_f}{T_c}`, 'physics-21': String.raw`E=\dfrac{k\,q}{r^2}`, 'physics-22': String.raw`U=qV`, 'physics-23': String.raw`I=\dfrac{V}{R}`,
    'physics-24': String.raw`\varepsilon(t)=-\Phi_0\,\omega\cos(\omega t)`, 'physics-25': String.raw`E_{\mathrm{tot}}=\dfrac{n\,hc}{\lambda},\quad hc\approx 1239{,}842\ \mathrm{eV\,nm}`,
    'physics-26': String.raw`a=\dfrac{2S_0}{c\,\sigma}\left(\dfrac{1\ \mathrm{UA}}{r}\right)^2`, 'physics-27': String.raw`m_{\lim}=m_{\text{occhio}}+5\log_{10}\dfrac{D}{d_p}`, 'physics-28': String.raw`\dfrac{I}{I_0}=\cos^2\dfrac{\pi\Delta}{\lambda}`,
    'physics-29': String.raw`\theta=1{,}22\,\dfrac{\lambda}{D}`, 'physics-30': String.raw`\dfrac{L}{L_S}=\left(\dfrac{R}{R_S}\right)^2\left(\dfrac{T}{T_S}\right)^4`,
    'physics-31': String.raw`g(r)=\begin{cases}g_s\,\dfrac{r}{R}&r<R\\[6pt]g_s\left(\dfrac{R}{r}\right)^2&r\ge R\end{cases}`, 'physics-32': String.raw`r=\dfrac{m\,v}{q\,B}`, 'physics-33': String.raw`B=B_0\left(\dfrac{R}{r}\right)^3`,
    'physics-34': String.raw`f=\dfrac{1}{2\pi\sqrt{LC}}`, 'physics-35': String.raw`\dfrac{M}{M_s}=\tanh\dfrac{\mu_B B}{kT}`, 'physics-36': String.raw`\Delta t=\gamma\tau=\dfrac{\tau}{\sqrt{1-\beta^2}}`, 'physics-37': String.raw`\dfrac{1}{\lambda}=R_H\left(\dfrac{1}{n_1^2}-\dfrac{1}{n_2^2}\right)`,
    'physics-38': String.raw`t=\dfrac{T_{1/2}}{\ln 2}\,\ln\left(1+\dfrac{D}{P}\right)`, 'physics-39': String.raw`t=t_S\left(\dfrac{M}{M_S}\right)^{1-\alpha}`, 'physics-40': String.raw`v=H_0\,d`,
    'chemistry-01': String.raw`\rho=\dfrac{m}{V}`, 'chemistry-02': String.raw`m_{\text{media}}=x\,m_1+(1-x)\,m_2`, 'chemistry-03': String.raw`n=\dfrac{m}{M}`, 'chemistry-04': String.raw`\Delta E=13{,}6\,Z^2\left(1-\dfrac{1}{n^2}\right)`, 'chemistry-05': String.raw`r=\dfrac{52{,}9\,n^2}{Z_{\mathrm{eff}}}`,
    'chemistry-06': String.raw`U=-\dfrac{138{,}935456\,|z_1z_2|}{r}`, 'chemistry-07': String.raw`U=D\left(1-e^{-b\left(\frac{r}{r_0}-1\right)}\right)^2-D`, 'chemistry-08': String.raw`d=\sqrt{2\,l^2(1-\cos\theta)}`,
    'chemistry-09': String.raw`U=4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12}-\left(\dfrac{\sigma}{r}\right)^{6}\right]`, 'chemistry-10': String.raw`V=\dfrac{nRT}{p},\quad p=1\ \mathrm{atm}`, 'chemistry-11': String.raw`Q=mL`, 'chemistry-12': String.raw`C_f=\dfrac{C_i\,V_i}{V_f}`,
    'chemistry-13': String.raw`s(s+c)=K_{sp}`, 'chemistry-14': String.raw`2\,\mathrm{H_2}+\mathrm{O_2}\rightarrow 2\,\mathrm{H_2O};\quad n_{\text{acqua}}=\min\left(n_{\mathrm{H_2}},\,2n_{\mathrm{O_2}}\right)`,
    'chemistry-15': String.raw`m_{\text{reale}}=\dfrac{\text{resa}\times m_{\text{teorica}}}{100}`, 'chemistry-16': String.raw`q_{\text{reazione}}=-m\,c\,\Delta T,\quad c=4{,}184\ \mathrm{\tfrac{J}{g\,K}}`, 'chemistry-17': String.raw`[A](t)=[A]_0\,e^{-kt}`, 'chemistry-18': String.raw`k(T)=A\,e^{-\frac{E_a}{RT}}`,
    'chemistry-19': String.raw`[B]_{\mathrm{eq}}=\dfrac{C_{\mathrm{tot}}\,K}{1+K}`, 'chemistry-20': String.raw`K(T)=K_0\exp\left[-\dfrac{\Delta H}{R}\left(\dfrac1T-\dfrac1{T_0}\right)\right]`, 'chemistry-21': String.raw`[\mathrm{H^+}]=\dfrac{C+\sqrt{C^2+4K_w}}{2},\quad \mathrm{pH}=-\log_{10}[\mathrm{H^+}]`,
    'chemistry-22': String.raw`\mathrm{pH}=\mathrm{p}K_a+\log_{10}\dfrac{[\mathrm{A^-}]}{[\mathrm{HA}]}`, 'chemistry-23': String.raw`E=E^\circ-\dfrac{0{,}05915935}{n}\log_{10}Q`, 'chemistry-24': String.raw`\mathrm{C}_n\mathrm{H}_{2n+2}:\quad\mathrm{O_2}\text{ richiesto}=\dfrac{m(3n+1)}{2}`, 'chemistry-25': String.raw`M_{\text{catena}}\approx n\,M_{\text{unità}}`,
    'biology-01': String.raw`T_{eb}=\dfrac{1}{\dfrac{1}{373{,}15}-\dfrac{R\,\ln(p/101{,}325)}{\Delta H}}-273{,}15`, 'biology-02': String.raw`\dfrac{S}{V}=\dfrac{6}{d},\quad d=a\times\text{fattore}`, 'biology-03': String.raw`\dfrac{c_{int}}{c_{est}}=1-e^{-\frac{3Pt}{r}}`, 'biology-04': String.raw`\dfrac{k}{A}=e^{-\frac{E_a}{RT}}`,
    'biology-05': String.raw`M_{org}=\text{flusso}\times\text{frazione}\times\text{tempo}`, 'biology-06': String.raw`ee_n=\dfrac{ee_0\,g^n}{\sqrt{1+ee_0^2\left(g^{2n}-1\right)}}`, 'biology-07': String.raw`c(t)=\dfrac{P}{k}\left(1-e^{-kt}\right),\quad k=\dfrac{\ln 2}{t_{1/2}}`, 'biology-08': String.raw`v=\dfrac{V_{\max}[S]}{K_m+[S]}`,
    'biology-09': String.raw`\Delta G=\Delta G^\circ-4RT\ln10\,\log p_{\mathrm{H_2}}+RT\ln10\,\log\dfrac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}},\quad \Delta G^\circ=-130{,}6\ \mathrm{kJ/mol}`, 'biology-10': String.raw`N_n=N_0(1+f)^n`, 'biology-11': String.raw`m(t)=\dfrac{\alpha}{\delta}\left(1-e^{-\delta t}\right),\quad m(0)=0`, 'biology-12': String.raw`P(\text{almeno un errore})=1-(1-\mu)^n`,
    'biology-13': String.raw`p'=\dfrac{p(1+s)}{1+sp}`, 'biology-14': String.raw`\sigma_p=\sqrt{\dfrac{p(1-p)}{2N}}`, 'biology-15': String.raw`\text{Differenze attese}=\dfrac{3}{4}\,L\left(1-e^{-\frac{4d}{3}}\right)`, 'biology-16': String.raw`t=\dfrac{t_{1/2}}{\ln 2}\,\ln\left(1+\dfrac{D}{P}\right)`, 'biology-17': String.raw`\mathrm{O_2}(t)=S\,\tau\left(1-e^{-t/\tau}\right)`,
    'biology-18': String.raw`S=10^{-D/D_{10}}`, 'biology-19': String.raw`\mathrm{ATP}=\text{resa}\times\text{glucosio}`, 'biology-20': String.raw`\text{Assimilazione}=\dfrac{A_{\max}\,I}{K+I}-R_d,\quad R_d=2`, 'biology-21': String.raw`N=\dfrac{K}{1+\left(\dfrac{K}{10}-1\right)e^{-rt}}`, 'biology-22': String.raw`d=\sqrt{\dfrac{L}{S_{\mathrm{eff}}}}`,
    'biology-23': String.raw`T_s=T_e\left(1+\dfrac{3\tau}{4}\right)^{1/4}-273{,}15`, 'biology-24': String.raw`P=365{,}25\,\sqrt{\dfrac{a^3}{M}}\ \text{giorni}`, 'biology-25': String.raw`T=\left[\dfrac{917\,L(1-A)}{\sigma}\right]^{1/4}-273{,}15`, 'biology-26': String.raw`\mathrm{GEL}=\dfrac{V}{4\pi R^2}`,
    'biology-27': String.raw`c(t)=c_0\,e^{-t/\tau}`, 'biology-28': String.raw`p=\rho\,g\,h`, 'biology-29': String.raw`v_f=R\,\sqrt{\dfrac{8\pi G\rho}{3}}`, 'biology-30': String.raw`H=\dfrac{RT}{Mg}`, 'biology-31': String.raw`\delta=\left(\dfrac{R_p}{R_s}\right)^2`, 'biology-32': String.raw`\Delta D=\dfrac{2HR_p}{R_s^2}`,
    'biology-33': String.raw`F=\dfrac{c}{\tau}`, 'biology-34': String.raw`S=10^{-\frac{d\,t}{D_{10}}}`, 'biology-35': String.raw`N=\left(R_*\,f_p\,n_e\right)\left(f_l\,f_i\,f_c\right)L`
};
/** Le poche parole dentro le formule, nelle due lingue del sito. */
const PAROLE = {
    occhio: 'eye', reale: 'actual', teorica: 'theoretical', catena: 'chain', 'unità': 'unit', glucosio: 'glucose', media: 'mean', acqua: 'water', reazione: 'reaction', ' richiesto': ' required',
    fattore: 'factor', flusso: 'flux', frazione: 'fraction', tempo: 'time', 'almeno un errore': 'at least one error', resa: 'yield', giorni: 'days', base: 'base', altezza: 'height', Area: 'Area',
    'Differenze attese': 'Expected differences', Assimilazione: 'Assimilation', Ampiezza: 'Width', 'ammissibile se ': 'allowed if '
};
/** La relazione dell'unità in TeX, con la virgola o il punto decimale della lingua del sito; null se manca. */
export function formulaTeX(id, en = inglese) {
    const f = F[id]; if (!f) return null;
    return en ? f.replace(/(\d)\{,\}(?=\d)/g, '$1.').replace(/\\text\{([^}]*)\}/g, (_, p) => `\\text{${PAROLE[p] || p}}`).replace(/\\mathrm\{UA\}/g, String.raw`\mathrm{AU}`) : f;
}
export const FORMULE = F;
