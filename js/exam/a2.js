/* Eksami vastused 29...63: töö ja energia, gravitatsioon, impulss. Konspektid LAJSA5, LAJSA6, LAJSA7. */
(function () {
const R = String.raw;

A(29, [
  ['Definitsioon', R`Töö on keha liigutamine jõu mõjul.`],
  ['Valem konstantse jõu korral', R`Kui konstantne jõud liigutab keha piki sirget: $$A = Fs\cos\alpha = \vec F\cdot\vec s$$ $F$ on kehale mõjuv jõud, $s$ läbitud teepikkus, $\alpha$ nurk jõu mõjusirge ja liikumissuuna vahel. Töö on jõu- ja nihkevektori skalaarkorrutis.`],
  ['Ühik', R`1 džaul on töö, mis tehakse keha liigutamisel 1 meetri võrra jõu 1 njuuton toimel: $[A] = 1\ \text{N}\cdot\text{m} = 1\ \text{J}$.`]
], { src: 'LAJSA5, lk 1', fig: FIG.too });

A(30, [
  ['Millal kasutatakse', R`Kui trajektoor on kõver või jõud ei ole konstantne (sõltub koordinaatidest).`],
  ['Valem', R`$$A = \int_P^Q \vec F(x,y,z)\cdot d\vec s = \int_{x_P}^{x_Q} F_x\,dx + \int_{y_P}^{y_Q} F_y\,dy + \int_{z_P}^{z_Q} F_z\,dz$$ $P$ on trajektoori algus- ja $Q$ lõpp-punkt, $d\vec s = \vec i\,dx + \vec j\,dy + \vec k\,dz$ on nihke diferentsiaal.`]
], { src: 'LAJSA5, lk 1–2', fig: FIG.tooUld });

A(31, [
  ['Võimsus', R`Töötegemise kiirus: tehtud töö ja selleks kulunud aja jagatis: $$N = \frac{A}{t}$$`],
  ['Ühik', R`Seadme võimsus on 1 vatt, kui ta teeb 1 sekundi jooksul 1 džauli tööd: $[N] = 1\ \text{J/s} = 1\ \text{W}$.`]
], { src: 'LAJSA5, lk 2' });

A(32, [
  ['Tuletuskäik', [
    R`Kehale mõjub konstantne veojõud $\vec F$ ja keha läbib nihke $\vec s$. Tehtud töö on $A = \vec F\cdot\vec s$.`,
    R`Võimsuse saame, kui jagame töö ajaga: $N = \dfrac{A}{t} = \vec F\cdot\dfrac{\vec s}{t}$.`,
    R`Suhe $\dfrac{\vec s}{t}$ on keha kiirus $\vec v$, seega $N = \vec F\cdot\vec v$.`
  ]],
  ['Tulemus', R`$$N = \vec F\cdot\vec v$$ Sama veojõu korral on võimsus võrdeline kiirusega.`]
], { src: 'LAJSA5, lk 2' });

A(33, [
  ['Mõiste', R`Seadme kasutegur näitab, kui suure osa tema tehtud kogutööst moodustab kasulik töö.`],
  ['Valem', R`$$\eta = \frac{A_{kas}}{A_{kogu}}\cdot 100\%$$ $A_{kogu} = A_{kas} + Q$, kus $Q$ on töö käigus tekkinud soojus.`],
  ['Järeldus', R`Kasutegur on alati alla 100%, sest osa tööst kulub hõõrdejõudude ja keskkonnatakistuse ületamiseks. Heade diiselmootorite kasutegur on 40 kuni 45%.`]
], { src: 'LAJSA5, lk 3' });

A(34, [
  ['Dissipatiivjõud', R`Jõud, mille ületamisel tehtav töö muundub soojusenergiaks.`],
  ['Näited', R`Hõõrdejõud, keskkonnatakistus, mitteelastsel deformatsioonil tekkivad jõud.`]
], { src: 'LAJSA5, lk 3' });

A(35, [
  ['Energia', R`Keha võime teha tööd. Mõõdetakse džaulides. Mehaaniline energia jaguneb kineetiliseks ja potentsiaalseks.`]
], { src: 'LAJSA5, lk 3' });

A(36, [
  ['Definitsioon', R`Kineetiline energia on energia, mis kehal on liikumise tõttu. See võrdub tööga, mis kulub keha täielikuks peatamiseks.`],
  ['Tuletuskäik', [
    R`Pidurdame keha (mass $m$, algkiirus $v_0$) konstantse jõuga, mis on liikumisele vastu. Töö on $A = F_{res}s\cos 180° = -F_{res}s$.`,
    R`Newtoni II seadusest $F_{res} = ma$, seega $A = -mas$.`,
    R`Keha peatub: $v_0 + at = 0$, millest $t = -\dfrac{v_0}{a}$.`,
    R`Teepikkus peatumiseni: $s = v_0t + \dfrac{at^2}{2} = -\dfrac{v_0^2}{a} + \dfrac{v_0^2}{2a} = -\dfrac{v_0^2}{2a}$.`,
    R`Asendame $s$ töö valemisse: $A = -ma\cdot\left(-\dfrac{v_0^2}{2a}\right) = \dfrac{mv_0^2}{2}$.`
  ]],
  ['Valem', R`$$E_k = \frac{mv^2}{2}$$ Kehtib, kui keha kiirus on palju väiksem valguse kiirusest.`]
], { src: 'LAJSA5, lk 4–5' });

A(37, [
  ['Definitsioon', R`Potentsiaalne energia on energia, mis kehal on tema asendi tõttu. See võrdub tööga, mis kulub keha viimiseks sellesse asendisse.`],
  ['Ülestõstetud keha', [
    R`Keha tõstmiseks tuleb talle mõjuda jõuga, mis võrdub raskusjõuga: $F = mg$.`,
    R`Jõud on liikumise suunas, $\alpha = 0$ ja $\cos\alpha = 1$, seega töö kõrgusele $h$ tõstmisel on $A = Fh = mgh$.`,
    R`Definitsiooni järgi võrdub see potentsiaalse energiaga: $E_p = mgh$.`
  ]],
  ['Kehtivus', R`$E_p = mgh$ on ligikaudne: kõrgus peab olema palju väiksem Maa raadiusest, et $g$ võiks lugeda konstandiks.`],
  ['Elastselt deformeeritud keha', [
    R`Vedru venitamiseks vajalik jõud võrdub elastsusjõuga: $F = kx$. See kasvab koos deformatsiooniga, seega tuleb töö arvutada integraaliga.`,
    R`Venitame vedrut 0-st kuni pikkuseni $X$: $A = \displaystyle\int_0^X kx\,dx$.`,
    R`Integreerimine annab $A = \left.\dfrac{kx^2}{2}\right|_0^X = \dfrac{kX^2}{2}$.`,
    R`Definitsiooni järgi $E_p = \dfrac{kX^2}{2}$, kus $k$ on jäikus ja $X$ deformatsiooni pikkus.`
  ]]
], { src: 'LAJSA5, lk 5–7', fig: FIG.toste + FIG.vedru });

A(38, [
  ['Definitsioon', R`Konservatiivne jõud on jõud, mille vastu keha liigutamiseks tehtud töö avaldub potentsiaalsete energiate vahena: $$A = E_p - E_{p0} = \Delta E_p$$ $E_{p0}$ on potentsiaalne energia trajektoori alguses, $E_p$ lõpus. Konservatiivne jõud sõltub ainult keha koordinaatidest.`],
  ['Järeldused', R`1) Töö konservatiivse jõu vastu ei sõltu trajektoorist. 2) Töö mööda kinnist trajektoori on null.`],
  ['Näited', R`Elastsusjõud, gravitatsioonijõud, elektrostaatiline jõud.`]
], { src: 'LAJSA5, lk 7–8' });

A(39, [
  ['Skalaarse suuruse gradient', R`Vektor, mille projektsioonid on selle skalaarse suuruse osatuletised vastavate koordinaatide järgi: $$\text{grad}\,f = \vec i\,\frac{\partial f}{\partial x} + \vec j\,\frac{\partial f}{\partial y} + \vec k\,\frac{\partial f}{\partial z}$$`],
  ['Suund', R`Gradient näitab selle suuruse kõige kiirema kasvu suunda.`]
], { src: 'LAJSA5, lk 10' });

A(40, [
  ['Tuletuskäik', [
    R`Liigutame keha konservatiivse jõu $\vec F_k$ väljas. Selleks mõjutame teda jõuga $-\vec F_k$.`,
    R`Väikesel nihkel $d\vec s$ tehtud töö: $dA = -\vec F_k\cdot d\vec s = -F_{k,x}dx - F_{k,y}dy - F_{k,z}dz$.`,
    R`See töö võrdub potentsiaalse energia juurdekasvuga: $dE_p = -F_{k,x}dx - F_{k,y}dy - F_{k,z}dz$.`,
    R`Jagame suurusega $dx$: $\dfrac{\partial E_p}{\partial x} = -F_{k,x}\dfrac{\partial x}{\partial x} - F_{k,y}\dfrac{\partial y}{\partial x} - F_{k,z}\dfrac{\partial z}{\partial x}$.`,
    R`Koordinaadid on sõltumatud: $\dfrac{\partial x}{\partial x} = 1$, $\dfrac{\partial y}{\partial x} = \dfrac{\partial z}{\partial x} = 0$. Seega $F_{k,x} = -\dfrac{\partial E_p}{\partial x}$.`,
    R`Samamoodi $F_{k,y} = -\dfrac{\partial E_p}{\partial y}$ ja $F_{k,z} = -\dfrac{\partial E_p}{\partial z}$, mis kokku annab $\vec F_k = -\text{grad}\,E_p$.`
  ]],
  ['Tulemus', R`$$\vec F_k = -\text{grad}\,E_p = -\vec i\,\frac{\partial E_p}{\partial x} - \vec j\,\frac{\partial E_p}{\partial y} - \vec k\,\frac{\partial E_p}{\partial z}$$ Konservatiivne jõud on potentsiaalse energia gradiendi vastandvektor.`]
], { src: 'LAJSA5, lk 9–10' });

A(41, [
  ['Energia jäävuse seadus', R`Energia ei teki ega kao, kuid ta võib muunduda ühest liigist teise või kanduda üle ühelt kehalt teisele.`]
], { src: 'LAJSA5, lk 10' });

A(42, [
  ['Suletud süsteem', R`Süsteem, millele kas ei mõju väliseid jõude või need jõud tasakaalustavad üksteist. Samuti ei kandu ainet süsteemi ja ümbritseva keskkonna vahel üle.`],
  ['Mehaanilise energia jäävuse seadus', R`Suletud süsteemis, kus ei mõju dissipatiivseid jõude ja pole mitteelastseid deformatsioone, on kehade kineetiliste ja potentsiaalsete energiate summa jääv mistahes füüsikaliste protsesside käigus.`],
  ['Valem', R`$$\sum\vec F_{välis} = 0\ \text{ ja }\ \vec F_{dis} = 0\ \Rightarrow\ \sum_{i=1}^n (E_{k0i} + E_{p0i}) = \sum_{i=1}^n (E_{ki} + E_{pi})$$ Indeks 0 tähistab energiaid enne protsessi.`],
  ['Kui dissipatiivjõud mõjuvad', R`Siis muutub osa energiast soojuseks $Q$: $$\sum (E_{k0i} + E_{p0i}) = \sum (E_{kj} + E_{pj}) + Q$$`]
], { src: 'LAJSA5, lk 10–11' });

A(43, [
  ['Tuletuskäik', [
    R`Oletame, et liikuva keha massi juurdekasv $\Delta m = m(v) - m_0$ tuleb tema kineetilisest energiast: $E_k = K\Delta m$, kus $K$ on tundmatu konstant.`,
    R`Massi valemist $m(v) = \gamma m_0$ saame $E_k = Km_0(\gamma - 1)$.`,
    R`Väikeste kiiruste $v \ll c$ korral $\gamma = \left(1 - \dfrac{v^2}{c^2}\right)^{-1/2} \approx 1 + \dfrac{v^2}{2c^2}$.`,
    R`Asendame: $E_k \approx \dfrac{Km_0v^2}{2c^2}$. See peab võrduma klassikalise valemiga $\dfrac{m_0v^2}{2}$, järelikult $K = c^2$.`,
    R`Saame $E_k = \Delta m\,c^2 = m(v)c^2 - m_0c^2$.`,
    R`Esimene liige on keha koguenergia $E = mc^2 = \dfrac{m_0c^2}{\sqrt{1 - v^2/c^2}}$, teine seisuenergia.`
  ]],
  ['Koguenergia', R`$$E = mc^2 = \frac{m_0c^2}{\sqrt{1 - \frac{v^2}{c^2}}}$$`],
  ['Järeldus väikeste kiiruste korral', R`$$E \approx m_0c^2\left(1 + \frac{v^2}{2c^2}\right) = m_0c^2 + \frac{m_0v^2}{2}$$ Koguenergia on seisuenergia ja klassikalise kineetilise energia summa.`],
  ['Seisuenergia', R`Keha seisumassi ja valguse kiiruse ruudu korrutis: $E_0 = m_0c^2$.`]
], { src: 'LAJSA5, lk 11–13' });

A(44, [
  ['Näited', R`<ul>
<li><b>Puude põletamine.</b> Põlemissaaduste mass on tühiselt väike hulk väiksem puude ja hapniku esialgsest massist.</li>
<li><b>Tuumareaktsioon.</b> 1 kg uraani lõhustumisel muutub energiaks umbes 0,3 grammi massi.</li>
<li><b>Päike.</b> Kaotab soojus- ja valguskiirgusena igas sekundis ligikaudu 6 miljonit tonni massi (konspekti arv).</li>
<li><b>Aine ja antiaine annihilatsioon.</b> Kogu mass muutub energiaks: osakese ja antiosakese kohtumisel tekib kaks ülisuure energiaga footonit.</li></ul>`],
  ['Vastupidine protsess', R`Suure kiirusega elementaarosakeste põrkel võivad kineetilise energia arvel tekkida uued osakesed, näiteks elektron-positronpaar.`]
], { src: 'LAJSA5, lk 13–14' });

A(45, [
  ['Sõnastus', R`Kõik Universumi kehad mõjutavad teineteist tõmbejõududega, mis on võrdelised nende massidega ja pöördvõrdelised vahekauguse ruuduga.`],
  ['Valem', R`$$F_g = \frac{Gm_1m_2}{r^2}$$ $m_1$ ja $m_2$ on punktmasside massid, $r$ nendevaheline kaugus, $G = 6.67\cdot10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ gravitatsioonikonstant.`],
  ['Kehtivus', R`Kehtib punktmasside ja sümmeetrilise massijaotusega kerade korral. Kerade puhul mõõdetakse $r$ masskeskmete vahel.`]
], { src: 'LAJSA6, lk 1; week3.1, lk 6–7', fig: FIG.grav });

A(46, [
  ['Tuletuskäik', [
    R`Proovikeha $m$ on taevakeha (mass $M$, raadius $R$) pinnast kõrgusel $h$, seega masskeskmest kaugusel $R + h$.`,
    R`Temale mõjub gravitatsioonijõud $F_g = \dfrac{GMm}{(R+h)^2}$.`,
    R`Õhutakistuseta on see resultantjõud, Newtoni II seaduse järgi on kiirendus $g = \dfrac{F_g}{m}$.`,
    R`Asendame jõu ja taandame massi $m$: $g = \dfrac{GM}{(R+h)^2}$.`
  ]],
  ['Järeldus', R`Vaba langemise kiirendus ei sõltu proovikeha massist: erineva massiga kehad langevad ühesuguse kiirendusega. Pinnal ($h = 0$) on $g = GM/R^2$.`]
], { src: 'LAJSA6, lk 1–2', fig: FIG.vabaLang });

A(47, [
  ['Definitsioon', R`Esimene kosmiline kiirus on kiirus, millega peab liikuma kaaslane, et tiirelda ümber tsentraalkeha mööda ringikujulist orbiiti.`],
  ['Tuletuskäik', [
    R`Kaaslasele mõjub gravitatsioonijõud $F_g = \dfrac{GMm}{r^2}$ tsentraalkeha poole.`,
    R`Ringjoonel liikuvale kehale mõjub kesktõukejõud $F_{kt} = \dfrac{mv^2}{r}$, mis on suunatud keskpunktist eemale.`,
    R`Ringorbiidil peavad need tasakaalus olema: $\dfrac{mv^2}{r} = \dfrac{GMm}{r^2}$.`,
    R`Taandame $m$ ja $r$, avaldame kiiruse: $v_I = \sqrt{\dfrac{GM}{r}}$.`
  ]],
  ['Selgitused', R`$M$ on tsentraalkeha mass, $r$ kaugus tema masskeskmest. Kaaslase mass ei ole tähtis (eeldus: $m \ll M$).`]
], { src: 'LAJSA6, lk 3–4', fig: FIG.kosm1 });

A(48, [
  ['Tuletuskäik', [
    R`Kaaslane tiirleb konstantse kiirusega, seega periood on $T = \dfrac{s}{v_I}$.`,
    R`Orbiit on ring, ühe tiiru pikkus on $s = 2\pi r$.`,
    R`Kiirus on esimene kosmiline kiirus $v_I = \sqrt{\dfrac{GM}{r}}$.`,
    R`Asendame: $T = \dfrac{2\pi r}{\sqrt{GM/r}} = 2\pi\sqrt{\dfrac{r^3}{GM}}$.`
  ]],
  ['Rakendus 1: Kepleri III seadus', R`Võtame valemi ruutu. Sama tähe ümber tiirlevate planeetide jaoks on $\dfrac{4\pi^2}{GM}$ konstant, seega $$\frac{T_1^2}{r_1^3} = \frac{T_2^2}{r_2^3}$$ Tiirlemisperioodide ruudud on võrdelised orbiitide raadiuste kuupidega.`],
  ['Rakendus 2: planeetide kaugused', R`Kui ühe planeedi $T_1$ ja $r_1$ on teada ja teise periood on mõõdetud, siis $r_2 = r_1\sqrt[3]{T_2^2/T_1^2}$. Marsi periood on 1,88 aastat, sellest saame kauguseks Päikesest umbes 230 miljonit km.`],
  ['Rakendus 3: musta augu mass', R`Musta augu ümber tiirleva tähe perioodi ja orbiidi raadiuse järgi saab arvutada musta augu massi.`]
], { src: 'LAJSA6, lk 4–6 ja 13' });

A(49, [
  ['Maa raadius (Eratosthenes)', [
    R`Suvisel pööripäeval keskpäeval oli Päike ühes linnas täpselt seniidis, teises, 800 km kaugusel, paistis ta 7,2° nurga all vertikaali suhtes.`,
    R`Päikesekiired on paralleelsed, seega on ka Maa keskpunktis kahe linna vaheline nurk 7,2°.`,
    R`Täisring on $360 : 7.2 = 50$ korda suurem nurk, seega Maa ümbermõõt on $50\cdot 800\ \text{km} = 40\,000\ \text{km}$.`,
    R`Raadius: $R = \dfrac{40\,000\ \text{km}}{2\pi} \approx 6400\ \text{km}$.`
  ]],
  ['Kuu raadius (Aristarchos)', R`Kuuvarjutuse ajal võrdles ta Maa varju ja Kuu suurust. Maa raadius tuli neli korda suurem Kuu raadiusest, seega Kuu raadius on $6400 : 4 = 1600$ km.`]
], { src: 'LAJSA6, lk 6–7', fig: FIG.maaR, note: R`Konspektis on Päike seniidis Aleksandrias (A) ja 7,2° nurga all Syenes (S). Ajalooliselt oli see vastupidi: seniidis oli Päike lõunapoolses Syenes. Arvutust see ei muuda.` });

A(50, [
  ['Maa ja Kuu vahekaugus', [
    R`Mõõdame Maalt nurga, mille all paistab Kuu raadius: 0,25°.`,
    R`Vaatleja $O$, Kuu keskpunkt $P$ ja Kuu serv $Q$ moodustavad täisnurkse kolmnurga, kus $QP$ on Kuu raadius 1600 km.`,
    R`Tangensi definitsioonist $\tan 0.25° = \dfrac{QP}{OP}$.`,
    R`Kaugus: $OP = \dfrac{QP}{\tan 0.25°} \approx 370\,000\ \text{km}$ (konspektis ligikaudu 380 000 km).`
  ]],
  ['Maa ja Päikese vahekaugus', [
    R`Valime hetke, kui Päike valgustab täpselt poolt Kuud. Siis on kolmnurgas $OPQ$ (Maa, Kuu, Päike) Kuu juures täisnurk.`,
    R`Mõõdame Maalt nurga $\alpha$ Kuu ja Päikese suuna vahel.`,
    R`Koosinuse definitsioonist $\cos\alpha = \dfrac{OP}{OQ}$, kus $OP$ on juba teada Maa ja Kuu vahekaugus.`,
    R`Päikese kaugus: $OQ = \dfrac{OP}{\cos\alpha}$.`
  ]]
], { src: 'LAJSA6, lk 7–9', fig: FIG.kuuKaugus + FIG.paikeKaugus });

A(51, [
  ['Tuletuskäik', [
    R`Proovikeha $m$ viiakse taevakehast $M$ kauguselt $r_0$ kaugusele $r_1$. Kaugusel $r$ tõmbab teda tagasi jõud $F_g = \dfrac{GMm}{r^2}$.`,
    R`Eemale tõmbav jõud peab olema sama suur. Jõud sõltub kaugusest, seega kasutame integraali: $A = \displaystyle\int_{r_0}^{r_1}\dfrac{GMm}{r^2}\,dr$.`,
    R`Integreerime: $A = \left.-\dfrac{GMm}{r}\right|_{r_0}^{r_1}$.`,
    R`Asendame rajad: $A = \dfrac{GMm}{r_0} - \dfrac{GMm}{r_1}$.`
  ]],
  ['Seos potentsiaalse energiaga', R`Gravitatsioonijõud on konservatiivne, seega $A = E_{p1} - E_{p0}$. Võrdlusest saame $$E_p = -\frac{GMm}{r}$$ Nullnivoo on lõpmata kaugel.`]
], { src: 'LAJSA6, lk 9–10', fig: FIG.gravToo });

A(52, [
  ['Tuletuskäik', [
    R`Võtame töö valemi proovikeha viimiseks kauguselt $r$ kaugusele $r_1$: $A = \dfrac{GMm}{r} - \dfrac{GMm}{r_1}$.`,
    R`Lõpmata kaugele viimiseks läheme piirile: $A_\infty = \displaystyle\lim_{r_1\to\infty}\left(\dfrac{GMm}{r} - \dfrac{GMm}{r_1}\right)$.`,
    R`Esimene liige ei sõltu $r_1$-st. Teise liikme nimetaja läheneb lõpmatusele, seega liige ise läheneb nullile.`,
    R`Tulemus: $A_\infty = \dfrac{GMm}{r}$.`
  ]],
  ['Selgitused', R`$M$ on taevakeha mass, $m$ proovikeha mass, $r$ proovikeha algne kaugus taevakeha masskeskmest. „Lõpmata kaugel“ tähendab praktikas, et gravitatsioonijõud on esialgsega võrreldes tühine.`]
], { src: 'LAJSA6, lk 10' });

A(53, [
  ['Definitsioon', R`Teine kosmiline kiirus on selline algkiirus, mis tuleb anda proovikehale taevakeha pinnal, et ta eemalduks taevakehast lõpmata kaugele.`],
  ['Tuletuskäik', [
    R`Viskame keha pinnalt (kaugus $R$ keskmest) algkiirusega $v_0$ üles. Kõrgusel $h$ ta peatub.`,
    R`Gravitatsioonijõu vastu tehtud töö on $A = \dfrac{GMm}{R} - \dfrac{GMm}{R+h}$.`,
    R`See töö tehti kineetilise energia arvel: $\dfrac{mv_0^2}{2} = \dfrac{GMm}{R} - \dfrac{GMm}{R+h}$.`,
    R`Avaldame algkiiruse: $v_0 = \sqrt{\dfrac{2GM}{R} - \dfrac{2GM}{R+h}}$.`,
    R`Keha lendab lõpmata kaugele, kui $h \to \infty$. Siis teine liige läheneb nullile ja $v_{II} = \sqrt{\dfrac{2GM}{R}}$.`
  ]],
  ['Selgitused', R`$M$ on taevakeha mass, $R$ tema raadius. Õhutakistust ei arvestata.`]
], { src: 'LAJSA6, lk 10–12', fig: FIG.kosm2 });

A(54, [
  ['Must auk', R`Taevakeha, mille gravitatsioon on nii tugev, et isegi valgus ei suuda tema pinnalt lahkuda.`],
  ['Schwarzschildi raadius', R`Raadius, milleni taevakeha peab kokku tõmbuma, et muutuda mustaks auguks: $$r_s = \frac{2GM}{c^2}$$`],
  ['Põhjendus', [
    R`Ükski keha ei saa liikuda valgusest kiiremini.`,
    R`Taevakehalt ei saa lahkuda, kui tema teine kosmiline kiirus on vähemalt $c$. Piirjuhul $c = \sqrt{\dfrac{2GM}{R}}$.`,
    R`Võtame ruutu: $c^2 = \dfrac{2GM}{R}$.`,
    R`Avaldame raadiuse: $R = r_s = \dfrac{2GM}{c^2}$.`
  ]],
  ['Suurusjärk', R`Maa puhul umbes 1 cm, Päikese puhul umbes 3 km.`]
], { src: 'LAJSA6, lk 12' });

A(55, [
  ['Tekkimise käik', [
    R`Aktiivse tähe sees toimuvad termotuumareaktsioonid hoiavad temperatuuri kõrgena. Tugev siserõhk tasakaalustab tähte kokku suruva gravitatsioonijõu.`,
    R`Kui reaktsioonid lakkavad, siis täht jahtub ja gravitatsioonijõud saab siserõhust suuremaks.`,
    R`Täht hakkab kokku tõmbuma. Raadiuse vähenedes gravitatsioonijõud kasvab (pöördvõrdeline raadiuse ruuduga), seega kokkutõmbumine jätkub.`,
    R`Kui raadius on võrdne Schwarzschildi raadiusega, ei pääse enam ka valgus tähe pinnalt välja ja täht on must auk.`
  ]],
  ['Tingimus', R`Tähe mass peab olema vähemalt 2,5 Päikese massi.`],
  ['Kuidas musta auku avastada', R`Ta mõjutab ümbrust ainult gravitatsiooniväljaga. Tema ümber tiirleva tähe perioodi ja orbiidi raadiuse järgi saab arvutada musta augu massi.`]
], { src: 'LAJSA6, lk 12–13' });

A(56, [
  ['Mõiste', R`Keha impulss on keha massi ja kiiruse korrutis.`],
  ['Valem', R`$$\vec p = m\vec v$$ Impulss on vektor, tema suund ühtib kiiruse suunaga.`]
], { src: 'LAJSA7, lk 1' });

A(57, [
  ['Tuletuskäik konstantse jõu korral', [
    R`Kehale massiga $m$ mõjub konstantne resultantjõud, ta saab kiirenduse $\vec a = \dfrac{\vec F_{res}}{m}$.`,
    R`Aja $\Delta t$ pärast on kiirus $\vec v = \vec v_0 + \vec a\Delta t = \vec v_0 + \dfrac{\vec F_{res}}{m}\Delta t$.`,
    R`Korrutame massiga: $\vec p = \vec p_0 + \vec F_{res}\Delta t$.`,
    R`Impulsi muut on $\Delta\vec p = \vec p - \vec p_0 = \vec F_{res}\Delta t$. See ongi jõuimpulss.`
  ]],
  ['Definitsioon', R`Jõuimpulss konstantse jõu korral on resultantjõu ja tema mõjumisaja korrutis. See võrdub keha impulsi muuduga.`],
  ['Üldine valem', R`Kui jõud ei ole konstantne: $$\Delta\vec p = \int_{t_1}^{t_2}\vec F_{res}(t)\,dt$$ Sama kehtib iga projektsiooni kohta, nt $\Delta p_x = \int F_{res,x}(t)\,dt$.`]
], { src: 'LAJSA7, lk 1' });

A(58, [
  ['Sõnastus', R`Keha impulsi tuletis aja järgi võrdub kehale mõjuva resultantjõuga.`],
  ['Valem', R`$$\dot{\vec p} = \vec F_{res}$$`],
  ['Miks see on üldisem', R`Arvutame tuletise korrutisest $m\vec v$: $$\vec F_{res} = \frac{dm}{dt}\vec v + m\vec a$$ Kuju $\vec F = m\vec a$ kehtib ainult konstantse massi korral, see valem ka siis, kui keha mass muutub.`]
], { src: 'LAJSA7, lk 2' });

A(59, [
  ['Tuletuskäik', [
    R`Süsteemis on $n$ keha. Algne koguimpulss on $\vec p_{\Sigma0} = \sum\vec p_{0i}$.`,
    R`Aja $\Delta t$ pärast on $i$-nda keha impulss $\vec p_i = \vec p_{0i} + \vec F_{res,i}\Delta t$.`,
    R`Liidame kõik kehad ja jagame jõud sise- ja välisjõududeks: $\sum\vec p_i = \sum\vec p_{0i} + \sum\vec F_{sise,i}\Delta t + \sum\vec F_{välis,i}\Delta t$.`,
    R`Newtoni III seaduse järgi kompenseerivad sisejõud üksteist paarikaupa, seega $\sum\vec F_{sise,i} = 0$.`,
    R`Jääb $\sum\vec p_i = \sum\vec p_{0i} + \sum\vec F_{välis,i}\Delta t$. Kui ka välisjõudude summa on null, siis koguimpulss ei muutu.`
  ]],
  ['Sõnastus', R`Suletud süsteemis olevate kehade impulsside vektoriaalne summa on jääv suurus.`],
  ['Valem', R`$$\sum\vec F_{välis} = 0\ \Rightarrow\ \sum_{i=1}^n\vec p_{0i} = \sum_{j=1}^m\vec p_j$$ Vasakul on impulsid enne, paremal pärast. Kehade arv võib muutuda: seadus kehtib ka siis, kui kehad purunevad või kokku jäävad.`],
  ['Projektsioonides', R`Kui välisjõudude projektsioonide summa on null ainult ühe telje sihis, siis on impulss jääv selle telje sihis.`]
], { src: 'LAJSA7, lk 2–4' });

A(60, [
  ['Mõiste', R`Absoluutselt mitteelastsel põrkel jäävad kehad pärast põrget kokku.`],
  ['Lõppkiirus', [
    R`Impulss enne põrget: $\vec p_0 = m_1\vec v_{01} + m_2\vec v_{02}$.`,
    R`Pärast põrget liigub põrkeprodukt massiga $m_1 + m_2$ kiirusega $\vec v$: $\vec p = (m_1 + m_2)\vec v$.`,
    R`Impulss on jääv: $m_1\vec v_{01} + m_2\vec v_{02} = (m_1 + m_2)\vec v$.`,
    R`Avaldame kiiruse: $\vec v = \dfrac{m_1\vec v_{01} + m_2\vec v_{02}}{m_1 + m_2}$.`
  ]],
  ['Soojusenergia', [
    R`Kineetiline energia enne põrget: $E_{k0} = \dfrac{m_1v_{01}^2}{2} + \dfrac{m_2v_{02}^2}{2}$.`,
    R`Kineetiline energia pärast põrget: $E_k = \dfrac{(m_1 + m_2)v^2}{2}$.`,
    R`Deformatsioon on mitteelastne ja osa energiast muutub soojuseks: $E_{k0} = E_k + Q$.`,
    R`Avaldame soojuse: $Q = \dfrac{m_1v_{01}^2}{2} + \dfrac{m_2v_{02}^2}{2} - \dfrac{(m_1 + m_2)v^2}{2}$.`
  ]]
], { src: 'LAJSA7, lk 4–6', fig: FIG.porge1 });

A(61, [
  ['Mõiste', R`Absoluutselt elastsel põrkel on kehade deformatsioonid elastsed, pärast põrget liiguvad kehad eraldi.`],
  ['Tuletuskäik (kiirused samal sirgel)', [
    R`Impulsi jäävus: $m_1v_{01} + m_2v_{02} = m_1v_1 + m_2v_2$. Mehaanilise energia jäävus: $\dfrac{m_1v_{01}^2}{2} + \dfrac{m_2v_{02}^2}{2} = \dfrac{m_1v_1^2}{2} + \dfrac{m_2v_2^2}{2}$.`,
    R`Viime $m_1$ vasakule ja $m_2$ paremale: $m_1(v_{01} - v_1) = m_2(v_2 - v_{02})$ ja $m_1(v_{01}^2 - v_1^2) = m_2(v_2^2 - v_{02}^2)$.`,
    R`Kirjutame ruutude vahed lahti ja jagame teise võrrandi esimesega: $v_{01} + v_1 = v_{02} + v_2$.`,
    R`Avaldame $v_2 = v_{01} + v_1 - v_{02}$ ja asendame impulsi jäävuse võrrandisse.`,
    R`Saame $v_1 = \dfrac{2m_2v_{02} + (m_1 - m_2)v_{01}}{m_1 + m_2}$.`,
    R`Sümmeetria tõttu $v_2 = \dfrac{2m_1v_{01} + (m_2 - m_1)v_{02}}{m_1 + m_2}$.`
  ]],
  ['Üldjuht', R`Kui algkiirused pole paralleelsed, kehtivad samad valemid vektoritega ja projektsioonides.`],
  ['Erijuhud', R`<ul><li>Võrdsed massid: kehad vahetavad kiirused, $\vec v_1 = \vec v_{02}$, $\vec v_2 = \vec v_{01}$.</li><li>Põrge paigalseisva palju raskema kehaga: $\vec v_1 \approx -\vec v_{01}$, raske keha kiirus on väga väike.</li></ul>`]
], { src: 'LAJSA7, lk 6–8', fig: FIG.porge2 });

A(62, [
  ['Valem', R`$$\vec p = m\vec v = \frac{m_0\vec v}{\sqrt{1 - \frac{v^2}{c^2}}}$$ $m_0$ on seisumass, $\vec v$ keha kiirus, $c$ valguse kiirus vaakumis.`],
  ['Põhjendus', R`Keha mass sõltub kiirusest. Impulsi valemisse $\vec p = m\vec v$ tuleb panna liikuva keha mass $m(v) = \dfrac{m_0}{\sqrt{1 - v^2/c^2}}$.`]
], { src: 'LAJSA7, lk 8–9' });

A(63, [
  ['Tuletuskäik', [
    R`Koguenergia ja impulss on $E = \dfrac{m_0c^2}{\sqrt{1 - v^2/c^2}}$ ja $p = \dfrac{m_0v}{\sqrt{1 - v^2/c^2}}$.`,
    R`Võtame mõlemad ruutu: $E^2 = \dfrac{m_0^2c^4}{1 - v^2/c^2}$ ja $p^2 = \dfrac{m_0^2v^2}{1 - v^2/c^2}$.`,
    R`Arvutame summa $m_0^2c^4 + p^2c^2 = m_0^2c^4 + \dfrac{m_0^2v^2c^2}{1 - v^2/c^2}$.`,
    R`Viime ühisele nimetajale: $\dfrac{m_0^2c^4\left(1 - \frac{v^2}{c^2}\right) + m_0^2v^2c^2}{1 - v^2/c^2} = \dfrac{m_0^2c^4}{1 - v^2/c^2}$.`,
    R`See on $E^2$, seega $E^2 = m_0^2c^4 + p^2c^2$.`
  ]],
  ['Täisnurkne kolmnurk', R`Seos on nagu Pythagorase teoreem: kaatetid on $m_0c^2$ ja $pc$, hüpotenuus on $E$. Massikaatet on antud keha jaoks konstantne. Massikaateti lähisnurga siinus on $\sin\varphi = \dfrac{pc}{E} = \dfrac{v}{c}$.`]
], { src: 'LAJSA7, lk 9–10', fig: FIG.kolmnurk });
})();
