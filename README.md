<p align="center"><img src="icon.png" width="96" alt="Icono de AlarmClock: un despertador blanco sobre negro"></p>

```text
               ·.    +    \      . |      |        / .       /   ·    ·
   .              .         \      |      |      /         /         ·  ·
     ..   +        \         \     |      |     /         /    ·
      .-.             \      \                  /      /                  +
          --.           \         ·  · ·  · ·        /           ...      .
             --         \    · ·               ·     /         --            .
                '-.        ·    ░░░░░░░░░░░░░░   · ·       .-'
                   ''    ·   ░░░░▒▒▒▒▒▒▒▒▒▒▒▒░░░░    ·   ''               ....
      ....             ·   ░░░▒▒▒▒▓▓▓▓▓▓▓▓▓▓▒▒▒▒░░░   ·             ..-- '
          ' ---..     ·  ░░░▒▒▒▓▓▓▓▓██████▓▓▓▓▓▒▒▒░░░   ·    ..--- '
                 '   ·                                  ·   '
      ░░░░          ·   ░░▒▒▓▓▓████████████████▓▓▓▒▒░░               ░░░░
   ░░░░░░░░░░░░░░░  ·                                    ·  ░░░░░░░░░▒▒▒▒░░░
───────────────────────▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀───────────────────────
 -            -~    -    ·----─────════════─── ─----·· ~- -         ~
                  ~      · ----────════════────- --··~ ~                    ~
       -                -- · --────════════────--- ~    ~-  ~       ~  - ~
                  -        -·- -────══════────---·     ~ --
                       -     ·-- ───══════─ ─---·         ~      ~     -
       .       .              ·--- ─══════──- -·         .
                   .           ·--───════───--·       .   .
                       .         --──════──--.      .       .

       ▄▀▀▄  █     ▄▀▀▄  █▀▀▄  █▄ ▄█      ▄▀▀▀  █     ▄▀▀▄  ▄▀▀▀  █  ▄▀
       █▄▄█  █     █▄▄█  █▄▄▀  █ ▀ █      █     █     █  █  █     █▀▀▄
       ▀  ▀  ▀▀▀▀  ▀  ▀  ▀  ▀  ▀   ▀       ▀▀▀  ▀▀▀▀   ▀▀    ▀▀▀  ▀   ▀

         ·  despertador con amanecer para teles samsung  ·  tizen  ·
```

Un despertador para la tele Samsung que te despierta con luz en vez de con un susto. Cuando llega la hora, la pantalla amanece poco a poco durante 90 segundos y un pitido suave va subiendo hasta que te levantas.

## Una noche con AlarmClock

```text
  23:41 · la pones           06:59 · se enciende        07:00 · amanece

  ┌────────────────────┐     ┌────────────────────┐     ┌────────────────────┐
  │                    │     │                    │     │▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓│
  │       23:41        │     │       23:41        │     │▓▓▓▓▓▓ 07:00 ▓▓▓▓▓▓▓│
  │                    │     │                    │     │▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒│
  │  ┌────┐   ┌────┐   │ ──► │    Sonará 07:00    │ ──► │▒▒▒ Buenos días ▒▒▒▒│
  │  │ 07 │ : │ 00 │   │     │      (mañana)      │     │░░░░░░░░░░░░░░░░░░░░│
  │  └────┘   └────┘   │     │                    │     │░░░░░░░░░░░░░░░░░░░░│
  │ [ Activar alarma ] │     │ SmartThings: 06:59 │     │░░░░░░░░░░░░░░░░░░░░│
  └─────────┬──────────┘     └─────────┬──────────┘     └─────────┬──────────┘
        ════╧════                  ════╧════                  ════╧════

    eliges la hora con        SmartThings enciende        Tizen abre la app
  el mando y la activas      la tele un minuto antes        y empieza la luz
```

Para que la tele esté encendida a esa hora, la app te dice cuándo tiene que encenderla SmartThings: un minuto antes de la alarma. Crea esa rutina en la app SmartThings y sube el volumen en ella, porque el pitido nunca pasa del volumen de la tele.

## Los 90 segundos del amanecer

```text
   100 % ┤                                       ♪  ♪▄▄█
         │                              ♪  ♪▄▄♪▄████████
         │                     ♪  ♪  ♪▄▄████████████████
         │            ♪  ♪  ♪▄▄▄▄███████████████████████
         │   ♪  ♪  ♪  ▄▄▄███████████████████████████████
         │♪   ▄▄▄▄██████████████████████████████████████
     0 % └┬──────────────┬──────────────┬──────────────┬
         0 s           30 s           60 s           90 s

        ███  luz de la pantalla: de negro a luz cálida
        ♪    pitido: empieza al 12 % y llega al 100 %
```

La luz y el volumen suben a la vez. Para pararla, **OK** o **Volver**. La alarma es de un solo uso: cuando suena, se desactiva.

## Con el mando

```text
        ╭───────────╮
        │  ○     ●  │      ▲ ▼      cambiar la hora
        │           │               (mantén pulsado para ir rápido)
        │     ▲     │
        │  ◄  OK  ► │      ◄ ►      moverte entre HORA, MIN y el botón
        │     ▼     │
        │           │      OK       activar · desactivar · parar
        │  VOLVER   │
        │           │      VOLVER   parar la alarma o salir
        │   · · ·   │
        ╰───────────╯      0 – 9    teclear la hora con un teclado USB
```

## Por dentro

- **Suena aunque cierres la app.** Programa una alarma del sistema Tizen que vuelve a abrirla a su hora, y guarda la hora para no perderla al relanzarse.
- **Negro puro en reposo**, para no castigar los paneles OLED. La pantalla se mantiene encendida mientras la alarma está puesta.
- **Sin archivos de audio.** El pitido es una onda cuadrada de 1000 Hz generada en el momento con WebAudio.

## Instalarla

La app es un proyecto web de Tizen para televisores Samsung y está en la carpeta `AlarmClock/`.

1. Pon la tele en modo desarrollador: en Apps, teclea 1 2 3 4 5 con el mando, actívalo y escribe la IP de tu ordenador.
2. Abre `AlarmClock/` con Tizen Studio o con la extensión de Tizen para VS Code.
3. Fírmala con tu certificado de Samsung y lánzala en la tele.

Al principio de `main.js` puedes cambiar lo que dura el amanecer (`SUNRISE_MS`) y cuántos minutos antes enciende SmartThings la tele (`WAKE_DELAY_MIN`).
