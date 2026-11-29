# Periodos Historicos de Japón

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo
Al entrar en la página puedes ver el header, el cual es sticky, así que te sigue durante toda la página, en este header, encontraras un botón que pone modo, el cual, si le pulsas cambia entre modo oscuro y modo claro. Este cambia la imagen del hero, asi como el color de fondo de la página y el color de las letras.
Despues puedes ver un hero con una imagen y texto que te resumen de qué va la página, y despues de esto ya sí que puedes ver los periodos de la historia japonesa. Cuando haces más pequeña la página, como en un teléfono, el menu que sale en la parte superior, en el cual, si pulsas los botones de Incio y Periodos te llevan a la sección de eso, se convierte en un menu de hamburguesa.

## Uso de IA
La IA solo fue usada para pedir ayuda con la función de Articulo, la cual despues de intentarlo mucho no conseguia que me funcionara, así que le pedí a ChatGPT que me ayudara a ver como podía hacerla bien, y ya con eso me funcionó. Pero una cosa que me decía, es que pusiera tres parametros de entrada, el Nombre de la imagen, el periodo y los años, entonces decidí juntar lo del nombre de imagen y el periodo

## Autopsia
Cuando abres la página web, lo primero que hace es llamarse la función de App, la cual contiene toda la página web, en esta, al principio del todo, se define una variable constante que es un array con todos los periodos y sus respectivas fechas de duración. Despues, ya se empieza a geneeral el html, primero el header, el cual tiene un botón que cambia entre modo oscuro y luminoso, esto se hace mediante llamar a la función modoOscuro, el cual, tiene un toggle, para que si ya esta activado, se desactive, y llama a todos los elementos que tengan dark: y hace lo que haya destras de eso.
Despues, una vez creado el header y el hero, se llama a una función para crear Articulos dependiendo de la longitud del array de Periodos. La función que llama el map lo que hace es crear una base constante para los articulos, porque quiero que sean todos iguales, luego ya pasamos a crear los elementos de html, en el cual, le pasamos los valores de period y de years, los cuales eran parametros de entrada, y va poniendo cada articulo en el html.