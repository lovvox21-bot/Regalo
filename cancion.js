// Pega la letra completa de cada canción, una frase por línea.
// Los tiempos de "canta" ya están puestos.

const CANCIONES = [
  {
    titulo: "Iris - Goo Goo Dolls",
    archivo: "Goo goo Dolls.mp4",
    canta: "0:12-1:07, 1:20-1:57, 3:31-4:24",
    letra: `Yo renunciaría a la eternidad para tocarte | And I'd give up forever to touch you
Porque sé que, de alguna manera, me sientes | 'Cause I know that you feel me somehow
Eres lo más cercano que estaré del paraíso | You're the closest to heaven that I'll ever be
Y no me quiero ir a casa ahora|  And I don't wanna go home right now

Y todo lo que puedo saborear es este momento | And all I can taste is this moment
Y todo lo que puedo respirar es tu vida |  And all I can breathe is your life
Porque, tarde o temprano, se terminará | And sooner or later it's over
Solo no quiero extrañarte esta noche | I just don't wanna miss you tonight

Y no quiero que el mundo me vea | And I don't want the world to see me
Porque no creo que ellos entenderían | 'Cause I don't think that they'd understand
Cuando todo está hecho para romperse|  When everything's made to be broken
Solo quiero que sepas quién soy | I just want you to know who I am

Y no puedes luchar contra las lágrimas que no llegan |  And you can't fight the tears that ain't coming
O el momento de la verdad en tus mentiras | Or the moment of truth in your lies
Cuando todo se siente como una película | When everything feels like the movies
Sí, sangras solo para saber que estás vivo | Yeah, you bleed just to know you're alive

Y no quiero que el mundo me vea | And I don't want the world to see me
Porque no creo que ellos entiendan | 'Cause I don't think that they'd understand
Cuando todo está hecho para ser roto | When everything's made to be broken
Solo quiero que sepas quién soy |  I just want you to know who I am

Y no quiero que el mundo me vea | And I don't want the world to see me
Porque no creo que ellos entenderían | 'Cause I don't think that they'd understand
Cuando todo está hecho para ser roto | When everything's made to be broken
Solo quiero que sepas quién soy |  I just want you to know who I am
Solo quiero que sepas quién soy | I just want you to know who I am
Solo quiero que sepas quién soy | I just want you to know who I am


    `
  },
  {
    titulo: "Wildest Dreams - Taylor Swift",
    archivo: "wildest dreams.mp4",
    // un tiempo por cada frase, en orden; "pausa" = pantalla limpia
    canta: `0:13, 0:16, 0:20, 0:23, 0:25, 0:28, 0:31, 0:34,
            0:38, 0:40, 0:43, 0:46, 0:49, 0:51, 0:54, 0:58,
            1:02, pausa 1:06, 1:09, 1:13, 1:18, 1:20, 1:22, 1:25,
            1:28, 1:32, 1:35, 1:38, 1:41, 1:44, 1:47, 1:49,
            1:52, 1:55, 1:58, pausa 2:01, 2:04, 2:08, 2:11, 2:13,
            2:15, 2:17, 2:19, 2:21, 2:24, 2:27, 2:30, 2:33,
            2:35, 2:38, 2:41, 2:43, 2:45, 2:47, 2:50, 2:53,
            2:56, 2:58, 3:00, 3:02, 3:05, 3:09, 3:13, 3:18,
            3:22, 3:26, pausa 3:34`,
    letra: ` Él dijo: «Vamos a salir de este pueblo» He said, | "Let's get out of this town
Conduzcamos fuera de la ciudad, lejos de las multitudes» | Drive out of the city, away from the crowds"
Pensé: «Ni el cielo puede ayudarme ahora» |  I thought, "Heaven can't help me now"
Nada dura para siempre |  Nothing lasts forever
Pero esto va a acabar conmigo | But this is gonna take me down

Él es tan alto y endemoniadamente guapo |  He's so tall and handsome as hell
Es tan malo, pero lo hace tan bien |  He's so bad, but he does it so well
Puedo ver el final incluso cuando esto apenas comienza | I can see the end as it begins
Mi única condición es... | My one condition is...
Di que me recordarás | Say you'll remember me

De pie, con un bonito vestido | Standin' in a nice dress
Mirando el atardecer, cariño | Starin' at the sunset, babe
Labios rojos y mejillas sonrosadas | Red lips and rosy cheeks
Di que volverás a verme |  Say you'll see me again
Aunque sea solamente en tus...  | Even if it's just in your...
Sueños más salvajes, ah, | ha Wildest dreams, ah, ha
Sueños más salvajes, ah, | ha Wildest dreams, ah, ha

Yo dije: «Nadie tiene por qué saber lo que hacemos» | I said, "No one has to know what we do"
Sus manos están en mi cabello, su ropa está en mi habitación | His hands are in my hair, his clothes are in my room
Y su voz es un sonido familiar | And his voice is a familiar sound
Nada dura para siempre  | Nothin' lasts forever

Pero esto se está poniendo interesante | But this is gettin' good now
Él es tan alto y endemoniadamente guapo |  He's so tall and handsome as hell
Es tan malo, pero lo hace tan bien | He's so bad, but he does it so well

Y cuando hayamos compartido nuestro último beso...  |   And when we've had our very last kiss...
Esta será mi última petición | My last request it is
Di que me recordarás | Say you'll remember me
De pie, con un bonito vestido |  Standin' in a nice dress
Mirando el atardecer, cariño  | Starin' at the sunset, babe

Labios rojos y mejillas sonrosadas | Red lips and rosy cheeks
Di que volverás a verme | Say you'll see me again
Aunque sea solamente en tus... | Even if it's just in your...
Sueños más salvajes, ah, ha |  Wildest dreams, ah, ha (Ha, ha)
Sueños más salvajes, ah, ha |  Wildest dreams, ah, ha

Me recordarás cuando mires hacia atrás | You'll see me in hindsight
Enredada contigo durante toda la noche |  Tangled up with you all night
Haciendo que todo | arda Burnin' it down
Algún día, cuando me dejes...  | Someday, when you leave me...
Apuesto a que estos recuerdos... |  I bet these memories...
Te acompañarán a todas partes | Follow you around

Me recordarás cuando mires hacia atrás | You'll see me in hindsight
Enredada contigo durante toda la noche | Tangled up with you all night
Haciendo (haciendo) que todo (todo) arda (arda) | Burnin' (Burnin') it (It) down (Down)
Algún día, cuando me dejes...  | Someday, when you leave me...
Apuesto a que estos recuerdos...  |  I bet these memories...
Te (te) seguirán (seguirán) a todas partes (a todas partes) |  Follow (Follow) you (You) around (Around)

(Te acompañarán a todas partes) | (Follow you around)
Di que me recordarás. | Say you'll remember me
De pie, con un bonito vestido. | Standing in a nice dress
Mirando el atardecer, cariño. |  Starin' at the sunset, babe
Labios rojos y mejillas sonrosadas. | Red lips and rosy cheeks
Di que volverás a verme. |  Say you'll see me again

Aunque sea solo una ilusión. |  Even if it's just pretend
Di que me recordarás. |  Say you'll remember me
De pie, con un bonito vestido. |  Standin' in a nice dress
Mirando el atardecer, cariño. |  Starin' at the sunset, babe
Labios rojos y mejillas sonrosadas. |  Red lips and rosy cheeks

Di que volverás a verme. |  Say you'll see me again
Aunque sea solamente en tus (solo imagínalo, solo imagínalo)... |  Even if it's just in your (Just pretend, just pretend)
Sueños más salvajes, ah, ha. | Wildest dreams, ah, ha (Ah-ah)
Sueños más salvajes, ah, ha. |  Wildest dreams, ah, ha
Aunque sea solamente en tus... |   Even if it's just in your
En tus sueños más salvajes, ah, ha. |  In your wildest dreams, ah, ha
En tus sueños más salvajes, ah, ha. | In your wildest dreams, ah, ha
    `
  },
  {
    titulo: "Lord Huron - The Night We Met",
    archivo: "The Night We Met.mp4",
    canta: "0:31-1:11, 1:13-1:25, 1:28-3:02",
    letra: `No soy el único viajero | I am not the only traveler
Que todavía no ha pagado su deuda | Who has not repaid his debt
He estado buscando un camino que pueda seguir de nuevo | I've been searching for a trail to follow again
Llévame de vuelta a la noche en que nos conocimos | Take me back to the night we met
Y entonces puedo decirme a mí mismo...  |  And then I can tell myself...
¿Qué demonios se supone que debo hacer? |   ¿What the hell I'm supposed to do?

Y entonces puedo decirme a mí mismo... |  And then I can tell myself...
Que no debo seguir viajando contigo |  Not to ride along with you
Te tuve por completo y luego casi por completo, después un poco y ahora ya no te tengo | I had all and then most of you, some and now none of you
Llévame de vuelta a la noche en que nos conocimos | Take me back to the night we met
No sé qué se supone que debo hacer, atormentado por tu recuerdo |  I don't know what I'm supposed to do, haunted by the ghost of you
Oh, llévame de vuelta a la noche en que nos conocimos |  Oh, take me back to the night we met
Cuando la noche estaba llena de terrores... |  When the night was full of terrors...

Y tus ojos estaban llenos de lágrimas |  And your eyes were filled with tears
Cuando todavía no me habías tocado |  When you had not touched me yet
Oh, llévame de vuelta a la noche en que nos conocimos |  Oh, take me back to the night we met

Te tuve por completo y luego casi por completo, después un poco y ahora ya no te tengo | I had all and then most of you, some and now none of you
Llévame de vuelta a la noche en que nos conocimos |  Take me back to the night we met
No sé qué se supone que debo hacer, atormentado por tu recuerdo | I don't know what I'm supposed to do, haunted by the ghost of you
Llévame de vuelta a la noche en que nos conocimos | Take me back to the night we met
    `
  },
  {
    titulo: "Eugenia León - Luna De Octubre ft. Carla Morrison",
    archivo: "Eugenia León - Luna De Octubre ft. Carla Morrison.mp4",
    canta: "0:29-1:06, 1:07-1:39, 1:40-2:07, 2:08-2:36, 2:37-3:03",
    letra: ` DE LAS LUNAS LA DE OCTUBRE ES MáS HERMOSA 
PORQUE EN ELLA SE REFLEJA LA QUIETUD 
DE DOS ALMAS  QUE HAN QUERIDO SER DICHOSAS 
 AL ARRULLO DE SU PLENA JUVENTUD 
 CORAZóN,  QUE HAS SENTIDO EL CALOR 
 DE UNA LINDA MUJER  EN LAS NOCHES DE OCTUBRE 
 CORAZóN,  QUE HAS SABIDO SUFRIR 
 QUE HA SABIDO QUERER DESAFIANDO EL DOLOR 
 HOY QUE EMPIEZA LA VIDA TAN SOLO AL PENSAR  QUE TU AMOR SE DESCUBRE 
 EL CASTIGO DE AYER  QUE ME DISTE TAN CRUEL 
PARECE QUE MURIó  SI ME VOY 
NO PERTURBES JAMáS LA RISUEñA ILUSIóN 
DE MIS SUEñOS DORADOS  SI ME VOY, 
 NUNCA PIENSES JAMáS  QUE ES CON úNICO FIN  DE ESTAR LEJOS DE TI 
VIVIRé CON LA ETERNA PASIóN QUE SENTí 
DESDE EL DíA EN QUE TE VI DESDE EL DíA EN QUE SOñé 
 QUE SERíAS PARA Mí 
    `
  },
  {
    titulo: "Milo j, Silvio Rodríguez - Luciérnagas",
    archivo: "Luciérnagas.mp4",
    // un tiempo por cada frase, en orden; "pausa" = pantalla limpia
    canta: `0:12, 0:16, 0:21, 0:28, 0:34, 0:39, 0:44, 0:51,
            pausa 0:57, 0:59, 1:03, 1:06, 1:10, 1:13, 1:16, 1:18,
            1:28, 1:33, 1:38, 1:44, 1:50, 1:55, 2:01, 2:07,
            2:11, 2:16, 2:20, 2:25, 2:30, 2:33, 2:36, 2:38,
            2:41, 2:44, 2:47, 2:49, 2:52, 2:55, 2:58, 3:00,
            pausa 3:03`,
    letra: `
Le cebé uno al cielo para ver si tal vez mirabas para acá
Yo sé que murió tu amanecer y su razón de anaranjar
Porque siempre queremos volver a donde uno antes fue feliz
Y nos olvidamos que vivir es estar ahora, es estar aquí

Miro las luciérnagas que habían bien en lo profundo, en tu corazón
Veo cómo bailan en un rosario, acostumbradas a oír tu voz
Si miro tu rostro, vuelvo a nacer, pasará la vida y no volverás
Yo no veo tu cara en el ataúd, veo un ser de luz desaparecer

Me voy
Desaparecer
Siempre
Me voy
Desaparecer
Siempre

Ya me siento un niño de papel que vive con miedo de olvidar
Cuando sonrojabas esas mejillas con sentimientos de cristal
Por la noche exploto y pienso en terminar con todo y volver a mí
Hoy la vida llora porque perdió otra hermosa flor de su jardín

Miro las luciérnagas que habían bien en lo profundo, en tu corazón
Veo cómo bailan en un rosario, acostumbradas a oír tu voz
Si miro tu rostro, vuelvo a nacer, pasará la vida y no volverás
Yo no veo tu cara en el ataúd, veo un ser de luz

Dicen que el ser humano valora el tiempo cuando no hay
Pero juraría que disfruté cada segundito que hubo a la par
De tu presencia
Esa esencia rota, pero fiel, que dejó tu ausencia
Esa ciencia loca de resolver

Te veo, te sueño y te extraño (Me voy)
Te veo, te sueño y te extraño
Te veo, te sueño y te extraño
(Siempre) Te veo, te sueño y te extraño

Te veo, te sueño y te extraño (Me voy)
Te veo, te sueño y te extraño
Te veo, te sueño y te extraño
(Siempre) Te veo, te sueño y te extraño

Te veo, te sueño, te extraño
Te veo, te sueño, te extraño
Te veo, te sueño, te extraño
Te veo, te sueño, te extraño

    `
  },
   {
    titulo: "Serenata - Lupita Infante",
    archivo: "Serenata - Lupita Infante.mp4",
    // 24 tiempos = 24 líneas de letra ("pausa" no cuenta)
    canta: `0:17, 0:23, 0:28, pausa 0:37, 0:39, 0:45, 0:52, 0:58,
            1:08, 1:15, 1:21, 1:27, pausa 1:37, 1:39, 1:44, 1:50,
           2:00, pausa 2:16, 2:25, 2:33, 2:40, 2:49,
            2:54, 3:02, 3:11, pausa 3:29`,
    letra: `No es normal que te traiga serenata
Pero ya mi corazón no puede más
No me importa lo que digan tus vecinos
No entenderán... lo que sentimos
Un te amo por mensaje es muy frío
Lo antiguo siempre gana en el amor
Con mariachi gritaré que eres mío
Para querer... tengo mi estilo
Eres tu lo más grande de mi vida
Es chiquito el mundo si me miras
He venido a recordarte que te amo como no tе lo imaginas...
Eres tu la pasión que no se acaba
Dе tus besos estoy enamorada
No te asuste que a tu casa se aparezca cantando una dama...
¿Quién dijo que las mujeres... no llevan serenata?...
Eres tu lo más grande de mi vida
Es chiquito el mundo si me miras
He venido a recordarte que te amo como no te lo imaginas...
Eres tu la pasión que no se acaba
De tus besos estoy enamorada
No te asustes que a tu casa se aparezca cantando una dama...
¿Quién dijo que las mujeres... no llevan serenata?
    `
  },
  {
    titulo: "Elton John - Don't Go Breaking My Heart",
    archivo: "elton john, kiki dee - don't go breaking my heart.mp4",
        canta:  `0:15, 0:18, 0:21, 0:23, 0:25, pausa 0:29,
      0:35, 0:39, 0:42, pausa 0:45, 0:51, 0:53,
      0:55, 0:57, 1:01, 1:05, 1:11, 1:14,
      pausa 1:17, 1:19, 1:21, pausa 1:26, 1:36, 1:40,
      1:43, 1:47, 1:51, 1:55, 1:58, 1:59,
      pausa 2:04, 2:10, 2:14, 2:17, 2:20, 2:22,
      2:25, 2:32, 2:36, 2:40, 2:46, pausa 2:51,
      3:14, 3:17, 3:19, 3:22, 3:26, 3:29,
      3:33, 3:36, 3:38, 3:41, 3:43, 3:46,
      3:48, 3:50, 3:52, 3:53, 3:55, 3:57,
      4:00, 4:02, 4:04, 4:07, 4:09, 4:12`,
    letra: `  
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No podría hacerlo ni aunque lo intentara. | I couldn't if I tried.
Oh, cariño, ¿y si me pongo inquieto? | Oh, honey, if I get restless.
Cariño, tú no eres de ese tipo. | Baby, you're not that kind.
No vayas rompiendo mi corazón. | Don't go breaking my heart.
Me quitas el peso de encima. | You take the weight off of me.
Oh, cariño, cuando llamas a mi puerta. | Oh, honey, when you knock on my door.
Oh, te di mi llave. | Oh, I gave you my key.
Ay, nadie lo sabe. | Oh, nobody knows it.
Cuando estaba triste. | When I was down.
Yo era tu payaso. | I was your clown.
Oh, nadie lo sabe (nadie lo sabe). | Oh, nobody knows it (nobody knows it).
Desde el principio. | Right from the start.
Te di mi corazón. | I gave you my heart.
Oh, te di mi corazón. | Oh, I gave you my heart.
Así que no me rompas el corazón. | So don't go breaking my heart.
No iré rompiendo tu corazón. | I won't go breaking your heart.
No vayas rompiendo mi corazón. | Don't go breaking my heart.
Y nadie nos dijo. | And nobody told us.
Porque nadie nos enseñó. | 'Cause nobody showed us.
Y ahora depende de nosotros, cariño. | And now it's up to us, babe.
Oh, creo que podemos conseguirlo. | Oh, I think we can make it.
Así que no me malinterpretes. | So don't misunderstand me.
Tú pones la luz en mi vida. | You put the light in my life.
Oh, pones la chispa en la llama. | Oh, you put the spark to the flame.
Tengo tu corazón en mi punto de mira. | I've got your heart in my sights.
Ay, nadie lo sabe. | Oh, nobody knows it.
Cuando estaba triste. | When I was down.
Yo era tu payaso. | I was your clown.
Oh, nadie lo sabe (nadie lo sabe). | Oh, nobody knows it (nobody knows it).
Desde el principio. | Right from the start.
Te di mi corazón. | I gave you my heart.
Oh, te di mi corazón. | Oh, I gave you my heart.
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No iré rompiendo tu corazón. | I won't go breaking your heart.
No vayas rompiendo mi corazón. | Don't go breaking my heart.
Ay, nadie lo sabe. | Oh, nobody knows it.
Cuando estaba triste. | When I was down.
Yo era tu payaso. | I was your clown.
Desde el principio. | Right from the start.
Te di mi corazón. | I gave you my heart.
Oh, te di mi corazón. | Oh, I gave you my heart.
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No iré rompiendo tu corazón. | I won't go breaking your heart.
No me vayas a romper... | Don't go breaking my...
No me vayas a romper... | Don't go breaking my...
No me vayas a romper (no me vayas a romper el corazón). | Don't go breaking my (don't go breaking my heart).
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper (no te voy a romper el corazón). | Don't go breaking my (I won't go breaking your heart).
No vayas rompiendo mi corazón. | Don't go breaking my heart.
No me vayas a romper el corazón. | Don't go breaking my heart.


    `
  },
 {
    titulo: "Nickelback - Far Away",
    archivo: "Nickelback - Far Away.mp4",
    canta: `0:08, 0:11, 0:14, 0:17, 0:20, 0:24,
      0:29, 0:36, 0:39, 0:42, 0:45, 0:49,
      0:53, 0:57, 1:01, pausa 1:04, 1:15, 1:18,
      1:21, 1:24, 1:28, 1:30, 1:33, 1:36,
      1:38, 1:45, 1:48, 1:52, 1:55, 1:57,
      2:00, 2:04, 2:09, 2:15, 2:19, 2:23,
      2:26, 2:30, 2:37, 2:41, 2:44, 2:48,
      2:51, 2:54, 2:58, 3:01, 3:05, 3:09,
      3:13, 3:16, 3:20, 3:24, 3:28, 3:32,
      3:37, 3:41, 3:45, 3:50, pausa 3:54`,
    letra: ` Esta vez, este lugar. | This time, this place.
Mal usado, errores. | Misused, mistakes.
Demasiado tiempo, demasiado tarde. | Too long, too late.
¿Quién era yo para hacerte esperar? | Who was I to make you wait?


Solo una oportunidad, solo un respiro. | Just one chance, just one breath.
Por si acaso solo queda uno. | Just in case there's just one left.
Porque sabes, sabes, sabes que... | 'Cause you know, you know, you know...
Te amo. | I love you.
Te he amado todo este tiempo. |I have loved you all along.
Y te extraño. |And I miss you.

Llevo demasiado tiempo lejos. | Been far away for far too long.
Sigo soñando... | I keep dreaming...
Que estarás conmigo y que nunca te irás. | You'll be with me and you'll never go.
Dejaría de respirar... | Stop breathing...
Si ya no te vuelvo a ver. | If I don't see you.
De rodillas, te lo pediré... | On my knees, I'll ask...
Una última oportunidad. | Last chance...

Para un último baile. | For one last dance.
Porque contigo soportaría... | 'Cause with you, I'd withstand...
Todo el infierno por sostener tu mano. | All of hell to hold your hand.

Lo daría todo, lo daría todo por nosotros. | I'd give it all, I'd give for us.
Daría cualquier cosa, pero no me rendiré. | Give anything, but I won't give up.
Porque... | 'Cause...
Sabes, sabes, sabes que... | You know, you know, you know...

Te amo. | I love you.
Te he amado todo este tiempo. | I loved you all along.
Y te extraño. | And I miss you.
Llevo demasiado tiempo lejos. | Been far away for far too long.
Sigo soñando... | I keep dreaming...

Que estarás conmigo y que nunca te irás. | You'll be with me and you'll never go.
Dejaría de respirar... | Stop breathing...
Si ya no te vuelvo a ver. | If I don't see you anymore.
Tan lejos (tan lejos). | So far away (so far away).

Llevo demasiado tiempo lejos. | Been far away for far too long.
Tan lejos (tan lejos). | So far away (so far away).
Llevo demasiado tiempo lejos. | Been far away for far too long.

Pero sabes, sabes, sabes que... | But you know, you know, you know...
Yo quería. | I wanted.
Yo quería que te quedaras. | I wanted you to stay.
Porque necesitaba... | 'Cause I needed...

Necesito oírte decir... | I need to hear you say...
Que te amo (te amo). | I love you (I love you).
Te he amado todo este tiempo. | I loved you all along.
Y te perdono (te perdono). | And I forgive you (I forgive you).
Por haber estado lejos durante demasiado tiempo. | For being away for far too long.
Así que sigue respirando. | So keep breathing.

Porque ya no me iré de tu lado. | 'Cause I'm not leaving you anymore.
Créelo. | Believe it.
Aférrate a mí y nunca me sueltes. | Hold on to me and never let me go.
Sigue respirando. |  Keep breathing.
Porque ya no me iré de tu lado. | 'Cause I'm not leaving you anymore.
Créelo. | Believe it.

Aférrate a mí, nunca me sueltes. | Hold on to me, never let me go.
Suéltame... | Let me go...
Aférrate a mí, nunca me sueltes. | Hold on to me, never let me go.
Suéltame... | Let me go...
Aférrate a mí, nunca me sueltes. | Hold on to me, never let me go.
`
   
  },
  {
    titulo: "Est - Your Last",
    archivo: "Your Last.mp4",
            canta: `0:20, 0:25, 0:29, 0:34, 0:39, 0:44, 0:48, 0:54,
      1:00, 1:04, 1:08, 1:11, 1:14, 1:17, 1:23, 1:26, 1:29, 1:34, pausa 1:39,
      1:43, 1:47, 1:51, 1:56, 2:00, 2:05, 2:09, 2:15,
      2:20, 2:25, 2:30, 2:33, 2:36, 2:41, 2:45, 2:48,
      2:51, 2:54, 2:57, 3:04, 3:07, 3:10, 3:14, pausa 3:18`,
    letra: ` ¿Por qué nunca había conocido, nunca había encontrado | Why, why have I never met, never found
A alguien que se parezca a ti? Nadie es como tú | Anyone who looks like you? No one is like you
Haces sonreír a mi corazón,  |  You make my heart smile,
Cuando tantas otras personas solo me han hecho sufrir |  When so many others have only made me feel hurt.

Y cada vez termino pensando demasiado |  And every time, I end up overthinking
Y sintiéndome un poco herido |  And feeling a little hurt.
Hasta el día en que te acercaste más a mí, |  Until the day you came closer,
Me hiciste darme cuenta... | You made me realize...

Que el amor no tiene por qué doler | That love doesn't have to hurt
No quiero ser tu primer amor, |  I don't want to be your first love,
Quiero ser tu... | I want to be your...
Último amor. ¿Podría ser yo esa persona? |  Last love. Could I be the one?
Un sueño del que nunca quisiera despertar |  A dream I never want to wake up from

Ese tipo de amor con el que la gente sueña... | The kind of love people dream about...
Dicen que el amor es fácil, | They say love is easy,
Pero para mí nunca ha sido fácil | But it has never been easy for me
Ahora que estás aquí, por favor, déjame... |  Now that you're here, please let me be...
¿Podrías dejarme ser tu último amor? |  Could you let me be your last love?

¿De verdad podría ser posible? Por favor, dímelo |  Could it really be possible? Please tell me
¿Sientes lo mismo? Porque me haces volver a creer en el amor |  Do you feel the same? Because you make me believe in love again
¿Te quedarías conmigo de ahora en adelante, por favor? | Would you please stay with me from now on?
¿Podrías hacerlo? |  Could you?
En el momento en que te acercaste a mí, | The moment you came closer to me,
Me hiciste darme cuenta... | You made me realize...

Por fin supe lo que quería en la vida | I finally knew what I wanted in life
No quiero ser tu primer amor; quiero ser tu... |  I don't want to be your first love; I want to be your...
Último amor. ¿Podría ser yo esa persona? |  Last love. Could I be the one?
Un sueño del que nunca quisiera despertar. |  A dream I never want to wake up from.

Ese tipo de amor que dicen que es fácil | The kind of love people say is easy
Nunca ha sido fácil para mí  | Has never been easy for me
Ahora que estás aquí, por favor, déjame... | Now that you're here, please let me be...
¿Podrías dejarme ser tu último amor? | Could you let me be your last love?

No quiero ser tu primer amor, |  I don't want to be your first love,
Quiero ser tu último amor | I want to be your last love
¿Podría ser tu último amor? |  Could I be your last love?
Un sueño del que nunca quisiera despertar |  A dream I never want to wake up from

Ese tipo de amor que dicen que es fácil... | The kind of love people say is easy...
Nunca ha sido fácil para mí, |  Has never been easy for me,
Hasta el día en que llegaste a mi vida |  Until the day you came along
Por favor, déjame ser tu último amor | Please let me be your last love
¿Podrías dejarme ser esa persona? | Could you let me be the one?
    `
  },
   {
    titulo: "If I Could Tell Her - DEAR EVAN HANSEN",
    archivo: "If I Could Tell Her - DEAR EVAN HANSEN.mp4",
    canta: `0:01, 0:03, 0:07, 0:09,
      0:10, 0:14, 0:20, 0:25, 0:30, 0:34,
      0:40, 0:43, 0:46, 0:49, 0:54, 0:59,
      1:04, 1:08, 1:14, 1:17, 1:19, 1:22,
      1:25, 1:31, 1:35, 1:40, pausa 1:44,
      1:47, 1:49, 1:50, 1:52, 1:56, 2:01,
      2:03, 2:07, 2:08, 2:13, 2:18, 2:23,
      2:28, 2:31, 2:32, 2:33, 2:36, 2:39,
      2:45, 2:49, 2:52, 2:54, 2:57, 3:02,
      3:06, 3:09, 3:11, 3:12, 3:15, 3:19,
      3:22, 3:24, 3:26, 3:29, 3:36, 3:44,
      3:49, 3:55, pausa 4:00`,
    letra: `He pensado que eras increíble | He thought you were awesome
¿Pensó que era increíble? ¿Mi hermano? | He thought I was awesome? My brother?
¿Cómo? | How?
Bueno...  |    Well...
Dijo que no hay nada como tu sonrisa, |  He said, there's nothing like your smile,
Tan sutil, perfecta y auténtica | Sort of subtle and perfect and real
Dijo que nunca imaginaste lo maravilloso |  He said, you never knew how wonderful
Que esa sonrisa puede hacer sentir a alguien |  That smile could make someone feel
Y sabía que cuando te aburres, | And he knew whenever you get bored,
Dibujas estrellas en los puños de tus | jeans You scribble stars on the cuffs of your jeans
Y se dio cuenta de que todavía  | And he noticed that you still
Respondes los cuestionarios que aparecen en esas |  Fill out the quizzes that they put in those
Revistas para adolescentes |  Teen magazines
Pero se guardó todo eso en su mente |  But he kept it all inside his head
Lo que veía, nunca lo decía | What he saw, he left unsaid
Y aunque quería hacerlo, no podía hablar contigo | And though he wanted to, he couldn't talk to you
No encontraba la manera, |  He couldn't find a way,
Pero siempre decía: |  But he would always say:
Si pudiera decírselo, | If I could tell her,
Contarle todo lo que veo en ella | Tell her everything I see
Si pudiera decírselo, |  If I could tell her,
Que ella lo es todo para mí | How she's everything to me
Pero estamos a millones de mundos de distancia | But we're a million worlds apart
Y no sé ni siquiera cómo empezar | And I don't know how I would even start
Si pudiera decírselo |  If I could tell her
Si pudiera decírselo |  If I could tell her
¿Dijo algo más? | Did he say anything else?
¿Sobre ti? |  About you?
No importa, en realidad tampoco me interesa |   Nevermind, I don't really care anyway
No, no, no. Dijo muchísimas cosas, solo intento recordar las mejores  | No no no, he said so many things, I'm just trying to remember the best ones
Pensaba que eras realmente bonita | He thought you looked really pretty
(Tartamudeando) Te quedaba genial |  (Stammering) It looked pretty cool
Cuando te pusiste mechones color índigo en el cabello | When you put indigo streaks in your hair
¿De verdad?  |  He did?
(Risas) Y se preguntaba cómo habías aprendido a bailarm | (Laughing) And he wondered how you learned to dance
Como si el resto del mundo no existiera |  Like all the rest of the world isn't there
Pero se guardó todo eso en su mente | But he kept it all inside his head
Lo que veía, nunca lo decía |  What he saw, he left unsaid
Si pudiera decírselo, | If I could tell her,
Contarle todo lo que veo en ella | Tell her everything I see
Todo | Everything
Si pudiera decírselo, | If I could tell her,
Que ella lo es todo para mí |  How she's everything to me
Oh, pero estamos a millones de mundos de distancia | Oh, but we're a million worlds apart
Y no sé ni siquiera cómo empezar | And I don't know how I would even start
Si pudiera decírselo | If I could tell her
Si pudiera decírselo | If I could tell her
Si pudiera decírselo | If I could tell her
Pero ¿qué haces cuando existe una distancia tan enorme? | But what do you do when there's this great divide?
Él parecía estar tan lejos | He just seemed so far away
¿Y qué haces cuando la distancia |  And what do you do when the distance
Es demasiado grande? | Is too wide?
Es como si no supiera nada |  It's like I don't know anything
¿Y cómo se dice...? | And how do you say...
Te amo | I love you
Te amo | I love you
Te amo | I love you
Te amo | I love you
Si pudiera decírselo | If I could tell her
Te amo |  I love you
Pero estamos a millones de mundos de distancia |  But we're a million worlds apart
Y no sé ni siquiera cómo empezar | And I don't know how I would even start
Si pudiera decírselo | If I could tell her
Si pudiera... | If I could...`,
  },

    {
    titulo: "Superpoder-Zoe Gotusso",
    archivo: "Superpoder-Zoe Gotusso.mp4",
     canta: `0:09, 0:17, 0:26, 0:34, 0:43, 0:52,
      pausa 1:01, 1:08, 1:16, 1:24, 1:33, 1:41`,
    letra: `Señora señorona, que tiene arrugas en la piel 
    Si se le borra la memoria, 90 años va a perder 
    Tiene un cuaderno donde anota, recetas que quiero comer 
    Cuál es tu plato favorito, cuál es Uf el asado, seguro lo hace bien 
    Tiene un superpoder, en las manos 
    Que nos da de comer rico y sano

Hoy me acordé de mi abuelita, y espero que esté bien 
Es mi persona favorita, de mi mamá también 
Tiene un superpoder, en las manos 
Que nos da de comer, rico y sano`
  },
    {
    titulo: "Charlie Zaa & Leslie Grace - Nuestro Juramento",
    archivo: "Charlie Zaa & Leslie Grace - Nuestro Juramento.mp4",
    canta: `0:22, 0:30, 0:37, 0:45, 0:53, 0:56,
      1:08, 1:16, 1:24, 1:32, 1:39, 1:51,
      1:55, 2:03, 2:10, 2:18, pausa 2:26, 2:41,
      2:49, 2:56, 3:05, 3:12, 3:20, 3:28,
      3:35, 3:43, pausa 3:48`,
    letra: `No puedo verte triste porque me matas.
Tu carita de pena, mi dulce amor.
Me duele tanto el llanto que tú derramas,
Que se llena de angustia mi corazón.
Yo sufró lo indecible.
Si te entristeces, no quiero que la duda te haga llorar.
Hemos jurado amarnos hasta la muerte.
Y si los muertos aman, después de muertos amarnos más.
Si yo muero primero, es tu promesa.
Sobre mi cadáver dejar caer.
Y  todo el llanto que brote de tu tristeza y que todos se enteren.
Fui tu querer.
Si tú mueres primero, yo te prometo
Escribiré la historia de nuestro amor
Con toda el alma llena de sentimiento.
Escribiré con sangre, con tinta sangre del corazón.

Si yo muero primero, es tu promesa.
Sobre mi cadáver dejar caer.
Y todo el llanto que brote en tu tristeza.
Y que todos se enteren, fui tu querer.
Si tú mueres primero, yo te prometo
Escribir la historia de nuestro amor
Con toda el alma llena de sentimiento.
La escribiré con sangre, con tinta sangre del corazón.
La escribiré con sangre, con tinta sangre del corazón.
`
  },
    {
    titulo: "Super Psycho Love - Simon Curtis",
    archivo: "Super Psycho Love - Simon Curtis.mp4",
     canta: `0:09, 0:11, 0:12, 0:14, 0:16, 0:17,
      0:18, 0:21, 0:23, 0:24, 0:26, 0:28,
      0:30, 0:32, 0:34, 0:36, 0:39, 0:41,
      0:43, 0:46, 0:49, 0:50, 0:51, 0:52,
      0:53, 0:55, 1:03, 1:17, 1:19, 1:22,
      1:24, 1:26, 1:29, 1:31, 1:33, 1:35,
      1:37, 1:39, 1:41, 1:43, 1:46, 1:49,
      1:50, 1:51, 1:53, 1:54, 1:56, 1:58,
      pausa 2:02, 2:28, 2:30, 2:33, 2:36, 2:38,
      2:41, 2:43, 2:45, 2:46, 2:49, 2:52,
      2:54, 2:56, 2:58, 3:00, 3:01, 3:03,
      3:04, 3:06, 3:07, 3:10, 3:13, 3:15,
      3:18, 3:20, 3:22, 3:24, 3:25, 3:27,
      3:29, 3:31`,
    letra: `Últimamente algo me vuelve loco. | Something lately drives me crazy.
Tiene que ver con cómo me haces | Has to do with how you make me
Luchar para conseguir tu atención. | Struggle to get your attention.
Llamarte me provoca aprensión. | Calling you brings apprehension.
Mensajes tuyos y | Texts from you and
Sexo contigo | Sex from you
Son cosas que no son tan poco comunes. | Are things that are not so uncommon.
Coquetear contigo, tú estás totalmente en eso. | But with you, you're all about it.
Dime... | Tell me...
¿Por qué me haces sentir que no me quieres? | Why I feel unwanted?
Demonios, si no querías que yo también te quisiera, | Damn, if you didn't want me back,
¿Por qué tenías que actuar así? | Why'd you have to act like that?
Es confuso hasta lo más profundo, | It's confusing to the core,
Porque sé que lo deseas. | 'Cause I know you want it.
Oh, y si no quieres tener | Oh, and if you don't wanna be
Algo serio conmigo, | Something substantial with me,
Entonces, ¿por qué me das más? | Then why do you give me more?
Cariño, sé que lo deseas. | Babe, I know you want it.
Dime que me quieres todos los días, | Say that you want me every day,
Que me quieres de todas las maneras, | That you want me every way,
Que me necesitas. | That you need me.
Me tienes completamente trastornado. | Got me trippin'.
Un amor súper psicópata. | Super psycho love.
Apunta y aprieta el gatillo, | Aim, pull the trigger,
Siente cómo el dolor se hace más intenso, | Feel the pain getting bigger,
Enloquezco por este sentimiento amargo. | Go insane from the bitter feeling.
Enloqueciendo por un amor súper psicópata. | Trippin' super psycho love.
Llévame a rincones oscuros, | Pull me off to darkened corners,
Donde todas las demás miradas nos evitan. | Where all other eyes avoid us.
Dime cómo te hipnotizo. | Tell me how I mesmerize you.
Te amo y te desprecio. | I love you and despise you.
De vuelta entre la multitud, donde me ignoras. | Back to the crowd where you ignore me.
Con esa mirada seductora que les das a quienes estuvieron antes que yo. | Bedroom eyes to those before me.
¿Cómo se supone que debo soportarlo? | How am I supposed to handle
Encendí la mecha, pero no la vela. | Lit the fuse and missed the candle.
Demonios, si quieres dejarme ir, | Damn, if you wanna let me go,
Cariño, por favor, solo házmelo saber. | Baby, please, just let me know.
No vas a salirte con la tuya | You're not gonna get away with
Haciéndome creer que me quieres. | Leading me on.
Dime que me quieres todos los días, | Say that you want me every day,
Que me quieres de todas las maneras, | That you want me every way,
Que me necesitas. | That you need me.
Me tienes completamente trastornado. | Got me trippin'.
Un amor súper psicópata. | Super psycho love.
Apunta y aprieta el gatillo, | You pull the trigger,
Siente cómo el dolor se hace más intenso, | Feel the pain getting bigger,
Enloquezco por este sentimiento amargo. | Go insane from the bitter feeling.
Enloqueciendo por este sentimiento amargo. | From the bitter feeling.
Di que me quieres. | Say you want me.
Di que me necesitas. | Say you need me.
Arranca mi corazón lentamente | Tear my heart out slow
Y hazme sangrar. | And bleed me.
Me quieres. | You want me.
Me necesitas. | You need me.
Vas a | You're gonna
Estar conmigo. | Be with me.
Sé que tú también me quieres. | I know you want me too.
Creo que tú también me quieres. | I think you want me too.
Por favor, dime que tú también me quieres. | Please say you want me too.
Porque vas a | Because you're going to
Decirme que me quieres todos los días, | Say that you want me every day,
Que me quieres de todas las maneras, | That you want me every way,
Que me necesitas. | That you need me.
Me tienes completamente trastornado. | Got me trippin'.
Un amor súper psicópata. | Super psycho love.
Apunta y aprieta el gatillo, | Pull the trigger,
Siente el dolor, | Feel the pain,
Siente cómo el dolor se hace más intenso, | Feel the pain getting bigger,
Enloquezco por este sentimiento amargo. | Go insane from the bitter feeling.
Enloqueciendo por un amor súper psicópata. | Trippin' super psycho love.
Dime que me quieres todos los días, | Say that you want me every day,
Que me quieres, | That you want me,
Me tienes completamente trastornado. | Got me trippin'.
Un amor súper psicópata. | Super psycho love.
Apunta y aprieta el gatillo, | Pull the trigger,
Siente cómo el dolor se hace más intenso, | Feel the pain getting bigger,
Enloquezco por este sentimiento amargo. | Go insane from the bitter feeling.
Enloqueciendo por un amor súper psicópata. | Trippin' super psycho love.
Oh... | Oh...


`
      .split('\n').map(s => s.trim())
      .filter(s => s && !/^\d+:\d\d$|segundo|^\[/.test(s))
      .join('\n'),
    
  },
    {
    titulo: "Underwater - Nikki Flores",
    archivo: "Underwater - Nikki Flores.mp4",
     canta: `0:11, 0:16, 0:21, 0:26, 0:30, 0:34,
      0:39, 0:44, 0:48, 0:53, 0:58, 1:02,
      1:05, 1:09, 1:14, 1:21, pausa 1:27, 1:29,
      1:34, 1:39, 1:44, 1:49, 1:54, 1:56,
      1:58, 2:03, 2:10, 2:14, 2:16, pausa 2:24,
      2:54, 2:59, 3:04, 3:08, 3:10, 3:14,
      3:24, 3:28, pausa 3:33, 3:36`,
    letra: `Si pudiera trazar una línea alrededor de mí mismo. | If I could draw a line around myself.
Si pudiera ser invisible, nadie podría lastimarme ahora. | If I could be invisible, no one could hurt me now.
Y nunca necesitaría a nadie más. | And I would never need nobody else.
Pero es demasiado tarde | But it's too late.
Eres todo lo que juré que nunca sería. | You're everything I swore I'd never be.
Me estás haciendo querer algo de lo que estaba bien sin tener. | You're making me want something I was doing fine without.
Como una ola, te estás estrellando sobre mí.| Like a wave, you're crashing over me.
Y es demasiado tarde. | And it's too late.
Es demasiado tarde. | It's too late.
Estoy por encima de mi cabeza y no hay salida. | I'm over my head and there's no way out.
Es como si estuviera bajo el agua, tratando de no ahogarme. | It's like I'm underwater, trying not to drown.
Cuanto más duro lucho... | The harder I fight...
Más profundo caigo. | The deeper I fall.
Ojalá pudiera... | I wish I...
Ojalá pudiera oír, pero no recuerdo cómo. | I wish that I could hear, but I can't remember how.
Y la marea no puede salvarme ahora. | And the tide can't save me now.
Estás extendiendo tu mano para atraerme hacia ti. | You're reaching out your hand to pull me in.
Ojalá no te quisiera, pero no puedo resistirme.|  I wish I didn't want you, but I'm helpless to resist.
Estoy atrapado en una lucha que no puedo ganar. |  I'm caught up in a struggle I can't win.
Cuando es demasiado tarde... | When it's too late...
Es demasiado tarde.|  It's too late.
Estoy por encima de mi cabeza... |  I'm over my head...
Y no hay salida.|  And there's no way out.
Es como si estuviera bajo el agua, tratando de no ahogarme. | It's like I'm underwater, trying not to drown.
Cuanto más duro lucho, más profundo caigo. |  The harder I fight, the deeper I fall.
¿Qué tengo tanto miedo de arriesgarlo todo? |  What am I so afraid to risk it all?
Ojalá pudiera... |  I wish I...
Recordar cómo. |  Remember how.
Estoy por encima de mi cabeza y no hay salida. |  I'm over my head and there's no way out.
Es como si estuviera bajo el agua, tratando de no ahogarme. |  It's like I'm underwater, trying not to drown.
Cuanto más duro lucho, más profundo... | The harder I fight, the deeper I...
Caigo. | Fall.
Tengo tanto miedo de arriesgarlo todo. |  I am so afraid to risk it all.
Ojalá pudiera oír, pero no recuerdo cómo. | I wish that I could hear, but I can't remember how.
Estoy bajo el agua. | I'm underwater.
Estoy bajo el agua. | I'm underwater.
Y la marea no puede salvarme ahora. | And the tide can't save me now.
`
  },
  {
    titulo: "Jim Yosef x RIELL - Hate You",
    archivo: "Jim Yosef x RIELL - Hate You.mp4",
   canta: `0:10, 0:13, 0:16, 0:19, 0:21, 0:23,
      0:25, 0:28, 0:30, 0:32, 0:34, 0:35,
      0:39, 0:43, 0:45, 0:47, 0:49, 0:52,
      pausa 1:02, 1:04, pausa 1:12, 1:13, 1:16, 1:19,
      1:23, 1:26, 1:28, 1:30, 1:34, 1:37,
      1:39, 1:41, 1:43, pausa 1:51, 1:53, pausa 1:56,
      2:05, 2:08, 2:12, 2:16, 2:18, 2:21,
      2:25, 2:28, 2:32, pausa 2:41, 2:52, pausa 3:01,
      3:02, 3:11, 3:14`,
    letra: ` No reconozco quién está en mi cama. | I don't recognize who's in my bed.
Sé que solía amarlo, pero no puedo fingir. | I know I used to love him, but I can't pretend.
Todo lo que hacemos es gritar y pelear. | All we do is scream and fight.

Cruel durante el día, amante egoísta por la noche. | Cruel during the day, selfish lover at night.
¿Soy una desconocida para ti también? | Am I a stranger to you too?
No me ames como prometiste. | Don't love me like you promised.
Entonces, ¿por qué estoy tan triste por dejarte? | So why am I so sad to leave you?

Porque soy yo, haciendo todo lo que puedo | Because it's me, doing everything I can
Para justificar tu arrogancia, | To justify your arrogance,
Tu crueldad y tu indiferencia. | Your cruelty and your neglect.
No puedo fingir porque... | I can't pretend 'cause...

Sé que ya no hay forma de salvarnos. | I know there's no way to save us now.
A estas alturas, estoy agotada de complacerte. | At this point, I'm just burned out from pleasing you.

Lo odio, lo odio, odio que te odie. | I hate it, I hate it, I hate that I hate you.
Eres una piedra fría al tacto. | Cold stone to the touch.
Tienes los ojos vacíos, no eres suficiente. | Empty eyes, you are not enough.

Eres tan egoísta que no puedo seguirte el ritmo. | So selfish, can't keep up.
Lo odio, lo odio, odio que te odie. | I hate it, I hate it, I hate that I hate you.
Odio que te odie. | Hate that I hate you.

¿Piensas en ello como yo? | Do you think about it like I do?
¿Piensas en mí cuando estás con alguien nuevo? | Do you think of me when you're with someone new?
Intentando trazar un mapa en mi cabeza | Trying to map out in my head
Cómo llegamos hasta aquí, desde donde empezamos. | How we got here from where we started.
Tómalo o déjalo, debería haberme ido. | Take it or leave it, I should have gone.

Me quedé atrapada intentando corregir tus errores. | I got stuck trying to right your wrongs.
Haciendo todo lo que puedo, intentando comprometerme.  | Doing what I can, I compromise and bleed.
Me arrodillé para nada, porque eres... | I got down on my knees for nothing, 'cause you're...

Una piedra fría al tacto. | Cold stone to the touch.
Tienes los ojos vacíos, no eres suficiente. | Empty eyes, you are not enough.
Eres tan egoísta que no puedo seguirte el ritmo. | So selfish, can't keep up.

Lo odio, lo odio, odio que te odie. | I hate it, I hate it, I hate that I hate you.
Odio que te odie. | Hate that I hate you.
Sé que ya no hay forma de salvarnos. | I know there's no way to save us now.
A estas alturas, estoy agotada de complacerte. | At this point, I'm just burned out from pleasing you.

Por complacerte, por complacerte, por complacerte. | To please you, to please you, to please you.
Sé que ya no hay forma de salvarnos. | There's no saving us at this point.
A estas alturas, estoy agotada de complacerte. | At this point, I'm just burned out from pleasing you.

Por complacerte, por complacerte, por complacerte. | To please you, to please you, to please you.
Ya no hay forma de salvarnos. | There's no saving us.
A estas alturas... | At this point...

Odio que te odie. | Hate that I hate you.
Odio que te odie. | Hate that I hate you.
Ah, odio, odio que te odio. | I hate, I hate that I hate you.

Odio que te odie. | I hate that I hate you.
Odio odiar, odio odiar que te odio. | I hate that I hate that I hate that I hate you.
`
  },
   {
    titulo: "Me entrego - Kurt ft. Juan Solo",
    archivo: "Me entrego - Kurt ft. Juan Solo.mp4",
     canta:  `0:21, 0:24, pausa 0:27, 0:30, 0:33, pausa 0:38,
      0:40, 0:43, pausa 0:47, 0:49, 0:53, 0:59,
      1:02, 1:07, 1:10, 1:16, 1:19, 1:23,
      1:30, pausa 1:35, 1:39, 1:43, 1:49, 1:53,
      pausa 1:57, 1:59, 2:03, 2:09, 2:13, 2:18,
      2:21, 2:26, 2:29, 2:35, 2:38, 2:41,
      2:43, 2:46, 2:49, 2:52, 2:56, 3:02,
      3:04, 3:08, 3:11, 3:13`,
    letra: `Te despertaré
Con un cafecito en la mañana
Y te ofrezco un abrazo
Para ver un nuevo amanecer
Y dibujaré
Mil caricias sobre tu cintura
Y con mucha ternura
Tatuaré mis besos en tu piel
Yo por ti
Venzo mi miedo a las alturas
Y me echo a volar
Y vuelvo a ver esa película romántica
Si me lo pides, a bailar aprendo
Yo quiero ser el hombre de tus sueños
Yo por ti me entrego
Oh, no, no
Yo te cuidaré
Y seré cómplice de tus locuras
Y en las noches de lluvia
Bajo las sábanas te abrazaré
Y me inventaré
Mil maneras para enamorarte
Y en lugar de una rosa
Mi vida entera te regalaré
Yo por ti
Venzo mi miedo a las alturas
Y me echo a volar
y vuelvo a ver esa película romántica
Si me lo pides, a bailar aprendo
Yo quiero ser el hombre de tus sueños
Eres exactamente
Todo lo que un día soñé
Tú me das fuerzas
Y por tu amor recuperé mi fe
Verte feliz
Es lo único que quiero
Y de tu mano
Conocer el cielo
Yo por ti
Yo por ti
Me entrego
`
   
  },

];


// ---------- De aquí para abajo no necesitas cambiar nada ----------

CANCIONES.forEach(c => {
  const frases = c.letra.split('\n').map(f => f.trim()).filter(Boolean);
  const seg = t => t.split(':').reduce((total, n) => total * 60 + Number(n), 0);
  const conTiempo = /^(\d+:\d\d)(?:\s+(.*))?$/;

  // letra con tiempos escritos al lado
  if (frases.some(f => conTiempo.test(f))) {
    const grupos = [];
    frases.forEach(f => {
      const m = f.match(conTiempo);
      if (m) grupos.push({ t: seg(m[1]), frases: m[2] && m[2] !== '-' ? [m[2]] : [] });
      else if (grupos.length) grupos[grupos.length - 1].frases.push(f);
    });
    c.letra = grupos.flatMap((g, i) => {
      if (!g.frases.length) return [[g.t, '']];
      const fin = grupos[i + 1] ? grupos[i + 1].t : g.t + 5 * g.frases.length;
      return g.frases.map((f, j) => [g.t + j * (fin - g.t) / g.frases.length, f]);
    });
    return;
  }

  // "canta" con un tiempo por frase: "0:13, 0:16, pausa 1:06, 1:09"
  const lista = (c.canta || '').split(',').map(x => x.trim()).filter(Boolean);
  if (lista.length && !lista.some(x => x.includes('-'))) {
    let n = 0;
    c.letra = lista.map(x => x.startsWith('pausa')
      ? [seg(x.slice(5).trim()), '']
      : [seg(x), frases[n++] || '']);
    return;
  }

  // letra sin tiempos: se reparte en los tramos de "canta"
  const tramos = (c.canta || '').split(',').filter(t => t.includes('-'))
    .map(t => t.split('-').map(x => seg(x.trim())));

  if (!tramos.length) {
    c.letra = frases.map((f, i) => [i * 5, f]);
    return;
  }

  const total = tramos.reduce((suma, [a, b]) => suma + b - a, 0);
  const nueva = [];
  let usadas = 0, cantado = 0;
  tramos.forEach(([a, b]) => {
    cantado += b - a;
    const hasta = Math.round(frases.length * cantado / total);
    const grupo = frases.slice(usadas, hasta);
    grupo.forEach((f, i) => nueva.push([a + i * (b - a) / grupo.length, f]));
    nueva.push([b, '']);
    usadas = hasta;
  });
  c.letra = nueva;
});

// PARA AJUSTAR: presiona M justo cuando empieza cada frase (y P en cada pausa).
// En la consola (F12) sale la línea lista para copiar en "canta".
let anotados = [], sonando = '';
document.addEventListener('keydown', e => {
  const tecla = e.key.toLowerCase();
  if (tecla !== 'm' && tecla !== 'p') return;
  if (sonando !== audio.src) { sonando = audio.src; anotados = []; }
  const s = Math.floor(audio.currentTime);
  const hora = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  anotados.push(tecla === 'p' ? 'pausa ' + hora : hora);
  console.log('canta: "' + anotados.join(', ') + '",');
  
});