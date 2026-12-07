/* Eksami vastused 1...28: kinemaatika, relatiivsusteooria, Newtoni seadused, hõõrde- ja takistusjõud.
   Koostatud ainult kursuse konspektide järgi (week1.1 ... week4.1). */
(function () {
const R = String.raw;

A(1, [
  ['Kohavektor', R`Koordinaatide alguspunkti ja punktmassi ühendav vektor:
$$\vec r(t) = \vec i\,x(t) + \vec j\,y(t) + \vec k\,z(t)$$ kus $\vec i, \vec j, \vec k$ on x-, y- ja z-telje sihilised ühikvektorid.`],
  ['Koordinaadid', R`Punktmassi koordinaadid on tema kohavektori projektsioonid. Liikuval kehal on need aja funktsioonid.`],
  ['Kohavektori moodul', R`Keha kaugus koordinaatide alguspunktist: $$r = \sqrt{x^2 + y^2 + z^2}$$`],
  ['Nihkevektor', R`Vektor, mis ühendab trajektoori alguspunkti lõpp-punktiga: $$\Delta\vec r = \vec r(t) - \vec r_0$$`]
], { src: 'week1.1, lk 4–5; week2.3, lk 1–2', fig: FIG.koha });

A(2, [
  ['Kiirusvektor', R`Kohavektori esimene tuletis aja järgi: $$\vec v = \dot{\vec r} = \vec i\,\dot x + \vec j\,\dot y + \vec k\,\dot z = (v_x, v_y, v_z)$$ Kiirusvektor on alati suunatud piki trajektoori puutujat.`],
  ['Kiirendusvektor', R`Kiirusvektori esimene ehk kohavektori teine tuletis aja järgi: $$\vec a = \dot{\vec v} = \ddot{\vec r} = (a_x, a_y, a_z)$$`],
  ['Projektsioonid', R`Kiiruse projektsioonid on koordinaatide tuletised, kiirenduse projektsioonid kiiruse projektsioonide tuletised:
$$v_x = \dot x,\quad v_y = \dot y,\quad v_z = \dot z$$ $$a_x = \dot v_x = \ddot x,\quad a_y = \dot v_y = \ddot y,\quad a_z = \dot v_z = \ddot z$$`],
  ['Moodulid', R`$$v = \sqrt{v_x^2 + v_y^2 + v_z^2},\qquad a = \sqrt{a_x^2 + a_y^2 + a_z^2}$$`]
], { src: 'week1.1, lk 5–6' });

A(3, [
  ['Põhimõte', R`Integreerimine on tuletise võtmise pöördtehe. Kuna $a_x = \dot v_x$ ja $v_x = \dot x$, saab kiiruse kiirendusest ja koordinaadi kiirusest integraaliga.`],
  ['Valemid', R`$$v_x = \int a_x\,dt,\qquad x = \int v_x\,dt$$ Samasugused valemid kehtivad y- ja z-telje sihis.`],
  ['Integreerimiskonstandid', R`Määramata integraalile lisandub konstant: kiiruse puhul algkiirus $v_{0x}$, koordinaadi puhul algkoordinaat $x_0$. Need leitakse lisatingimustest.`]
], { src: 'week1.1, lk 7; week1.2, lk 2–3' });

A(4, [
  ['Eeldus', R`Ühtlaselt muutuv liikumine on selline, kus kiirus muutub mistahes võrdsete ajavahemike jooksul sama suuruse võrra. Siis $\vec a = \text{const}$.`],
  ['Tuletuskäik', [
    R`Liikumine on ühtlaselt muutuv, seega $a_x = \text{const}$.`,
    R`Integreerime kiirendust: $v_x = \int a_x\,dt = a_x t + C$.`,
    R`Hetkel $t = 0$ on kiirus $v_{0x}$, seega $C = v_{0x}$ ja $v_x(t) = v_{0x} + a_x t$.`,
    R`Integreerime kiirust: $x = \int (v_{0x} + a_x t)\,dt = v_{0x}t + \dfrac{a_x t^2}{2} + C_2$.`,
    R`Hetkel $t = 0$ on koordinaat $x_0$, seega $C_2 = x_0$ ja $x(t) = x_0 + v_{0x}t + \dfrac{a_x t^2}{2}$.`
  ]],
  ['Tulemus', R`$$x = x_0 + v_{0x}t + \frac{a_x t^2}{2},\qquad v_x = v_{0x} + a_x t$$ y- ja z-telje sihis on valemid samasugused.`]
], { src: 'week1.1, lk 3–4 ja 7' });

A(5, [
  ['Telgede valik', R`Alguspunkt on maapinnal viskamiskoha all, x-telg on rõhtsihis, z-telg püstsihis. Siis $x_0 = 0$. Õhutakistust ei arvestata.`],
  ['Kiirendus ja algkiirus projektsioonides', R`$$a_x = 0,\quad a_z = -g,\qquad v_{0x} = v_0\cos\alpha,\quad v_{0z} = v_0\sin\alpha$$`],
  ['Liikumisvõrrandid x-telje sihis', R`$$x = v_0 t\cos\alpha,\qquad v_x = v_0\cos\alpha$$`],
  ['Liikumisvõrrandid z-telje sihis', R`$$z = z_0 + v_0 t\sin\alpha - \frac{gt^2}{2},\qquad v_z = v_0\sin\alpha - gt$$`]
], { src: 'week1.1, lk 9–10', fig: FIG.vise });

A(6, [
  ['Lennuaeg', [
    R`Keha visatakse maapinnalt ja ta langeb maapinnale: $z_0 = 0$ ja $z = 0$.`,
    R`Asendame z-telje võrrandisse: $0 = v_0 t\sin\alpha - \dfrac{gt^2}{2} = \left(v_0\sin\alpha - \dfrac{gt}{2}\right)t$.`,
    R`Lahend $t = 0$ on viskehetk ehk võõrlahend, seega peab sulgavaldis olema null.`,
    R`Lennuaeg: $t = \dfrac{2v_0\sin\alpha}{g}$.`
  ]],
  ['Lennukaugus', R`Asendame lennuaja võrrandisse $x = v_0 t\cos\alpha$:
$$x = \frac{2v_0^2\sin\alpha\cos\alpha}{g} = \frac{v_0^2\sin 2\alpha}{g}$$ Suurim on see $\alpha = 45°$ korral.`],
  ['Lennukõrgus', [
    R`Kõrgeimas punktis on kiiruse z-projektsioon null: $v_0\sin\alpha - g\bar t = 0$.`,
    R`Üleslennu aeg: $\bar t = \dfrac{v_0\sin\alpha}{g}$.`,
    R`Asendame selle võrrandisse $z = v_0\bar t\sin\alpha - \dfrac{g\bar t^2}{2}$.`,
    R`Suurim kõrgus: $z_{max} = \dfrac{v_0^2\sin^2\alpha}{2g}$.`
  ]],
  ['Üldjuht, kui visatakse kõrguselt $z_0$', R`$$t = \frac{v_0\sin\alpha + \sqrt{v_0^2\sin^2\alpha + 2gz_0}}{g},\qquad x = v_0 t\cos\alpha,\qquad z_{max} = z_0 + \frac{v_0^2\sin^2\alpha}{2g}$$`]
], { src: 'week1.1, lk 10–11 ja 14–16', fig: FIG.viseMax });

A(7, [
  ['Vektorkujul', R`$$\vec v_2 = \vec v_{12} + \vec v_1$$ $\vec v_1$ on keha kiirus esimese taustsüsteemi suhtes, $\vec v_{12}$ esimese taustsüsteemi kiirus teise suhtes ja $\vec v_2$ keha kiirus teise taustsüsteemi suhtes.`],
  ['Projektsioonides', R`$$v_{2x} = v_{12x} + v_{1x},\quad v_{2y} = v_{12y} + v_{1y},\quad v_{2z} = v_{12z} + v_{1z}$$`],
  ['Summaarse kiiruse moodul', R`$$v_2 = \sqrt{(v_{12x} + v_{1x})^2 + (v_{12y} + v_{1y})^2 + (v_{12z} + v_{1z})^2}$$ Paralleelsete kiiruste moodulid liidetakse või lahutatakse: $v_2 = v_1 \pm v_{12}$. Ristuvate kiiruste korral $v_2 = \sqrt{v_1^2 + v_{12}^2}$.`]
], { src: 'week1.1, lk 16–18', fig: FIG.kiirused });

A(8, [
  ['Ühtlane sirgjooneline liikumine', R`Liikumine, mille trajektoor on sirge ja mille korral keha läbib mistahes võrdsete ajavahemike jooksul võrdsed teepikkused.`],
  ['Inertsiaalsüsteem', R`Süsteem, mis kas seisab paigal või liigub ühtlaselt ja sirgjooneliselt.`]
], { src: 'week1.1, lk 1–2; week2.1, lk 1' });

A(9, [
  ['1. postulaat', R`Kõik füüsikalised protsessid kulgevad kõigis inertsiaalsüsteemides ühtemoodi.`],
  ['2. postulaat', R`Valguse kiirus vaakumis, 300 000 km/s, on kõigis inertsiaalsüsteemides ühesugune ja see on suurim võimalik kiirus looduses.`]
], { src: 'week2.1, lk 1' });

A(10, [
  ['Definitsioon', R`Keha omapikkus $l_0$ on pikkus, mille mõõdab selle kehaga kaasa liikuv vaatleja.`],
  ['Valem', R`$$l = l_0\sqrt{1 - \frac{v^2}{c^2}} = \frac{l_0}{\gamma}\quad\Rightarrow\quad l_0 = \gamma l$$`],
  ['Selgitused', R`$l$ on keha liikumissuunaline pikkus paigaloleva vaatleja jaoks, $v$ keha kiirus, $c$ valguse kiirus vaakumis ja $\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}$ Lorentzi tegur. Kuna ruutjuur on ühest väiksem, siis $l < l_0$: liikuv keha on paigaloleva vaatleja jaoks liikumise suunas lühenenud.`]
], { src: 'week2.1, lk 4–6' });

A(11, [
  ['Definitsioon', R`Liikuva keha omaaeg $t_0$ on aeg, mida näitab selle kehaga kaasa liikuv kell.`],
  ['Valem', R`$$t = \frac{t_0}{\sqrt{1 - \frac{v^2}{c^2}}} = \gamma t_0\quad\Rightarrow\quad t_0 = t\sqrt{1 - \frac{v^2}{c^2}}$$`],
  ['Selgitused', R`$t$ on aeg paigaloleva kella järgi, $v$ keha kiirus, $c$ valguse kiirus vaakumis, $\gamma$ Lorentzi tegur. $t_0 < t$, seega liikuvas taustsüsteemis kulgeb aeg aeglasemalt kui paigalseisvas.`]
], { src: 'week2.1, lk 2–4' });

A(12, [
  ['Paralleelsed kiirused', R`$$v_2 = \frac{v_1 + v_{12}}{1 + \frac{v_1 v_{12}}{c^2}}$$ $v_1$ on keha kiirus esimeses taustsüsteemis, $v_{12}$ esimese taustsüsteemi kiirus teise suhtes, $v_2$ keha kiirus teise taustsüsteemi suhtes.`],
  ['Ristuvad kiirused', R`Selle juhu valemit üleslaaditud konspektides ei ole. Lisa see loengust ise oma vastusesse.`],
  ['Järeldus 1: väikesed kiirused', R`Kui $v_1, v_{12} \ll c$, siis $\dfrac{v_1v_{12}}{c^2} \approx 0$ ja saame klassikalise valemi $v_2 = v_1 + v_{12}$.`],
  ['Järeldus 2: üks kiirus on $c$', R`Kui $v_1 = c$, siis $$v_2 = \frac{c + v_{12}}{1 + \frac{v_{12}}{c}} = c$$ Valguse kiirus on kõigis inertsiaalsüsteemides sama ja kiiruste liitmisel ei saa valguse kiirusest suuremat kiirust.`]
], { src: 'week2.1, lk 9–10', miss: 'part' });

A(13, [
  ['Newtoni I seadus ehk inertsiseadus', R`Kui kehale ei avalda mõju teised kehad või need mõjud tasakaalustuvad, siis keha kas seisab paigal või liigub ühtlaselt ja sirgjooneliselt.`],
  ['Järeldus', R`Keha kiiruse muutmiseks on vaja teiste kehade mõju, iseenesest keha kiirus ei muutu.`]
], { src: 'week3.1, lk 1' });

A(14, [
  ['Inerts', R`Keha võime säilitada oma liikumist või paigalseisu, s.t avaldada vastupanu katsetele muuta tema kiirust.`],
  ['Mass', R`Keha inertsi mõõt. Mida suurem on mass, seda raskem on keha kiirust muuta.`],
  ['Massiühik', R`SI-s 1 kg. See on võrdne 1 liitri destilleeritud vee massiga temperatuuril 4 °C.`],
  ['Tihedus', R`Keha massi ja ruumala jagatis: $$\rho = \frac{m}{V},\qquad [\rho] = 1\ \frac{\text{kg}}{\text{m}^3}$$`]
], { src: 'week3.1, lk 1' });

A(15, [
  ['Sõnastus', R`Kehale mõjuv resultantjõud on võrdne keha massi ja kiirenduse korrutisega.`],
  ['Valem', R`$$\vec F_{res} = m\vec a$$ $\vec F_{res}$ on kehale mõjuvate kõigi jõudude vektorsumma, $m$ keha mass ja $\vec a$ keha kiirendus.`],
  ['Projektsioonides', R`$$F_{res,x} = \sum_{i=1}^n F_{ix} = ma_x$$ ja samamoodi y- ja z-telje sihis.`]
], { src: 'week3.1, lk 1' });

A(16, [
  ['Jõud', R`Füüsikaline suurus, mis väljendab ühe keha mõju teisele.`],
  ['Resultantjõud', R`Kehale mõjuvate kõigi jõudude vektoriaalne summa: $$\vec F_{res} = \sum_{i=1}^n \vec F_i$$`],
  ['Jõuühik', R`1 njuuton on jõud, mis annab kehale massiga 1 kg kiirenduse 1 m/s²: $$[F] = [m][a] = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2} = 1\ \text{N}$$`]
], { src: 'week3.1, lk 1–2' });

A(17, [
  ['Newtoni III seadus ehk vastasmõju seadus', R`Kui üks keha mõjutab teist jõuga, siis teine keha mõjutab esimest täpselt sama suure, kuid vastassuunalise jõuga. Need jõud on alati samaliigilised.`],
  ['Järeldus', R`Newtoni III seadusest järelduvad mehaanikas jäävusseadused.`]
], { src: 'week3.1, lk 2' });

A(18, [
  ['Definitsioon', R`Inertsijõud on fiktiivne jõud, mis mõjub kiirendusega liikuvates süsteemides asuvatele kehadele ja on suunatud süsteemi kiirendusele vastu.`],
  ['Valem', R`$$\vec F_i = -m\vec a_{süs},\qquad F_i = ma_{süs}$$ $m$ on keha mass, $\vec a_{süs}$ süsteemi kiirendus. Miinus näitab, et jõud on suunatud kiirendusele vastu.`],
  ['Miks seda vaja on', R`Newtoni seadused ei kehti kiirendusega liikuvas taustsüsteemis. Inertsijõu lisamisega saab neid ka seal kasutada. Näide: auto pidurdab ja reisija liigub ettepoole, kuigi talle mõjuvad jõud on tasakaalus.`]
], { src: 'week3.1, lk 2–3' });

A(19, [
  ['Valem', R`$$F_{kt} = \frac{mv^2}{r}$$ $m$ on keha mass, $v$ keha kiirus, $r$ kaugus pöörlemisteljest.`],
  ['Selgitus', R`Kesktõukejõud ehk tsentrifugaaljõud on inertsijõud, mis mõjub pöörlevas taustsüsteemis asuvale kehale ja on suunatud pöörlemisteljest eemale. Valem tuleb inertsijõu valemist $F_i = ma$, kui kiirendus on kesktõmbekiirendus $a = v^2/r$ (see on suunatud telje poole).`],
  ['Näited', R`<ul><li>tsentrifuug: pesu kuivatamine pesumasinas, erineva tihedusega ainete eraldamine;</li><li>karussell: kettkarusselli istmed kalduvad teljest eemale;</li><li>auto kurvis: liiga suure kiirusega on oht teelt välja sõita.</li></ul>`]
], { src: 'week3.1, lk 3' });

A(20, [
  ['Seisumass', R`Keha mass taustsüsteemis, mille suhtes keha seisab paigal.`],
  ['Liikuva keha mass', R`$$m(v) = \frac{m_0}{\sqrt{1 - \frac{v^2}{c^2}}} = \gamma m_0$$ $m_0$ on seisumass, $v$ keha kiirus, $c$ valguse kiirus vaakumis. Liikuva keha mass on alati seisumassist suurem.`],
  ['Järeldus 1: $v \\ll c$', R`Siis $\sqrt{1 - v^2/c^2} \approx 1$ ja $m(v) \approx m_0$. Väikeste kiiruste korral võib massi lugeda konstandiks.`],
  ['Järeldus 2: $v \\to c$', R`Nimetaja läheneb nullile ja mass kasvab piiramatult. Seepärast ei saa nullist erineva seisumassiga keha kunagi valguse kiirust saavutada. Valguse kiirusega liiguvad ainult osakesed, mille seisumass on null (footon, graviton).`]
], { src: 'week3.1, lk 4–5' });

A(21, [
  ['Põhjused', R`1) kokkupuutuvate pindade konarused, 2) pinnamolekulide vastastikune tõmbejõud. Molekulidevahelised jõud on elektrilised, seega on hõõrdejõu tegelik põhjus elektromagnetiline vastasmõju.`],
  ['Valem', R`$$F_h = \mu N$$ $N$ on pindu vastamisi suruv jõud, $\mu$ hõõrdetegur. Rõhtsal pinnal $F_h = \mu mg$, kaldpinnal $F_h = \mu mg\cos\alpha$.`],
  ['Suund', R`Hõõrdejõud püüab takistada keha liikumist pinnal, ta on liikumissuunale vastu: $\vec F_h \uparrow\downarrow \vec v$.`]
], { src: 'week4.1, lk 1–2', fig: FIG.hoore });

A(22, [
  ['Tuletuskäik', [
    R`Lahutame raskusjõu $m\vec g$ kaheks: kaldpinnaga paralleelne $F_\parallel$ ja ristuv $F_\perp$.`,
    R`Jooniselt: $F_\parallel = mg\sin\alpha$ ja $F_\perp = N = mg\cos\alpha$.`,
    R`Hõõrdejõud on $F_h = \mu N = \mu mg\cos\alpha$.`,
    R`Piirjuhul, kui keha veel püsib, on $F_\parallel = F_h$, seega $mg\sin\alpha = \mu mg\cos\alpha$.`,
    R`Jagame suurusega $mg\cos\alpha$ ja saame piirjuhul $\tan\alpha = \mu$.`
  ]],
  ['Tingimus', R`Keha jääb kaldpinnale püsima, kui kaldenurga tangens ei ületa hõõrdetegurit: $$\tan\alpha \le \mu$$`]
], { src: 'week4.1, lk 2–3', fig: FIG.kald });

A(23, [
  ['Definitsioon', R`Laminaarne voolamine tekib siis, kui keha kiirus keskkonnas on väike. Keskkond jaguneb keha ümber kihtideks, mis libisevad üksteise peal, ei segune ja liiguvad kehaga kaasa. Mida kaugemal kiht kehast on, seda väiksem on tema kiirus. (<i>Lamina</i> on ladina keeles kiht, plaat.)`],
  ['Takistusjõu sõltuvus kiirusest', R`Takistusjõud on võrdeline keha kiirusega: $$F_t \sim v$$`]
], { src: 'week4.1, lk 3–4', fig: FIG.laminaar });

A(24, [
  ['Põhjus', R`Laminaarsel voolamisel tekib takistus üksteisel libisevate kihtide hõõrdumisest. Vedelikes on selle peamine põhjus naaberkihtide molekulide vahelised tõmbejõud.`],
  ['Sõltuvus temperatuurist', R`Temperatuuri tõustes takistus väheneb.`],
  ['Põhjendus', R`Mida kõrgem on temperatuur, seda kiiremini molekulid liiguvad. Kiiremini liikuvate molekulide vahel pääsevad tõmbejõud vähem mõjule.`]
], { src: 'week4.1, lk 3–5' });

A(25, [
  ['Põhjus', R`Gaasis on molekulide vahekaugused suured ja tõmbejõud tühised. Molekulid mõjutavad üksteist ainult põrgetega, seega on kihtidevahelise hõõrdumise peamine põhjus naaberkihtide molekulide vahelised põrked.`],
  ['Sõltuvus temperatuurist', R`Temperatuuri tõustes takistus suureneb (vedelikega võrreldes vastupidi).`],
  ['Põhjendus', R`Kõrgemal temperatuuril liiguvad molekulid kiiremini ja põrked nende vahel on tugevamad.`]
], { src: 'week4.1, lk 4–5' });

A(26, [
  ['Definitsioon', R`Kui keha kiirus ületab teatud kriitilise väärtuse, siis seni paralleelselt liikunud kihid segunevad ja keha ümber tekivad keerised. Sellist voolamist nimetatakse turbulentseks. Kriitiline kiirus sõltub keha kujust ja mõõtmetest ning keskkonna omadustest.`],
  ['Takistusjõu sõltuvus kiirusest', R`Takistusjõud on võrdeline kiiruse ruuduga: $$F_t \sim v^2$$ Keeriste tekitamiseks kulub lisaenergiat, seepärast on takistus märgatavalt suurem kui laminaarsel voolamisel.`]
], { src: 'week4.1, lk 5' });

A(27, [
  ['Põhimõte', R`Voolujooneline ehk tilgakujuline keha laseb keskkonna kihtidel sujuvalt libiseda. Terav tagaosa ei lase keha taha hõrendust tekkida, seega on keeriseid vähem. Sama ristlõikega kehade takistus: plaat 100%, kera 50%, tilk 5%.`],
  ['Näited loodusest', R`Kalad, vaalad, delfiinid, pingviinid ja hülged: nende kehakuju võimaldab vees kiiresti liikuda väikese energiakuluga.`],
  ['Näited tehnikast', R`Autod ja reisilennukid ehitatakse voolujoonelised, et õhk voolaks nende ümber võimalikult laminaarselt ja kütust kuluks vähem. Ka helikiirusest aeglasemad miinipilduja mürsud ja lennukipommid on tilgakujulised.`]
], { src: 'week4.1, lk 6–9' });

A(28, [
  ['Mis toimub', R`Helist kiirem keha tõukab oma esiotsaga keskkonda ettepoole ja tema ees tekib lööklaine, mis on seda tugevam, mida suurem on kiirus. Takistus on palju suurem kui alla helikiiruse ja voolujoonelisest kujust pole enam kasu. Hõõrdumisel tekib ka palju soojust.`],
  ['Kuidas takistust vähendada', R`Kehale tehakse terav koonusekujuline ots, mis tõukab keskkonda kõrvale, mitte ettepoole.`],
  ['Näited', R`<ul><li>ülehelikiirusega hävitajad on koonusekujulise ninaga;</li><li>kahurite ja haubitsate mürsud on terava otsaga;</li><li>meteoor kuumeneb atmosfääris nii tugevasti, et väiksemad aurustuvad või põlevad ära;</li><li>mööduva ülehelikiirusega lennuki lööklaine on kuulda pauguna.</li></ul>`]
], { src: 'week4.1, lk 8–9' });
})();
