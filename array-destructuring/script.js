console.log("========== PARTE A: Array ==========");

let categorias = ["gacha","moba","aventura","shooter", "j-rpg"];

console.log ("Array completo: ", categorias, "\nLa cantidad de categorías es de: ",categorias.length);

console.log ("El primer elemento es: ",categorias[0], "\n El ultimo elemento es: ",categorias[categorias.length-1])

categorias.push("battle royale");

console.log ("Array completo con el push anterior: ", categorias);

let categoriaquitada = categorias.pop();

console.log ("Array completo con el pop anterior: ", categorias);
console.log ("Categoria quitada: ",categoriaquitada);


console.log("========== PARTE B: Objeto ==========");

let usuario = {
    nombre: "Ivo Recalde",
    edad: 27,
    ciudad: "Posadas",
    temaFavorito: "Eternal sunshine de Ariana Grande"
}

console.log("Hola, mi nombre es: ",usuario.nombre, ", tengo ",usuario.edad, "años, vivo en la ciudad de ",usuario.ciudad, ", y mi canción favorita es ",usuario.temaFavorito);

usuario.nombre = "Ivo Gabriel Recalde";

console.log ("Ahora mi nombre es: ",usuario.nombre);

usuario.estadocivil= "Soltero";

console.log("Hola, mi nombre es:",usuario.nombre, ", tengo ",usuario.edad, "años, vivo en la ciudad de ",usuario.ciudad, ", y mi canción favorita es ",usuario.temaFavorito, "y mi estado civil es ",usuario.estadocivil);

console.log("Objeto completo: ", usuario);


console.log("========== PARTE C: Array de objetos ==========");

let catalogo=[
    {titulo: "21 Jump Street", categoria: "Comedia", puntaje:10, visto:true},
    {titulo: "22 Jump Street", categoria: "Comedia", puntaje:10, visto:true},
    {titulo: "Proyecto Almanaque", categoria: "Thriller", puntaje:10, visto:true},
    {titulo: "Hombres de negro", categoria: "Comedia", puntaje:10, visto:true}];

console.log("El titulo del primer elemento es:" ,catalogo[0].titulo,"\n y el puntaje del tercer elemento es: ",catalogo[2].puntaje); 

let estado = catalogo[1].visto;
if (estado === true){
    estado = "visto"
}else{
    estado ="pendiente";
}


console.log(catalogo[1].titulo, " - ", catalogo[1].categoria, " - ", catalogo[1].puntaje + "/10 - ", estado);

catalogo[1].puntaje = 9;

console.log ("De la pelicula anterior, actualicé su puntaje, tanto no me gustó, ahora es: ",catalogo[1].puntaje + "/10");

catalogo.push({ titulo: "Son como niños", categoria: "Comedia", puntaje: 10, visto: true });

console.log("Habiendo agregado un elemento más, la nueva cantidad total de elementos es de:",catalogo.length);


console.log("========== PARTE D: Destructuring ==========");

let {titulo, categoria, puntaje, visto} = catalogo[0];

let estado1 = visto;

if (estado1 === true){
    estado1 = "visto";
}else{
    estado1 = "pendiente";
}

console.log(titulo, " - ", categoria, " - ",puntaje + "/10 - ", estado1);


let {nombre, ciudad} = usuario;

console.log("El nombre extraído es: ",nombre, "y la ciudad extraida es: ",ciudad);


let [primero, segundo] = catalogo;

console.log("El titulo de la primer pelicula extraída es: ",primero.titulo, "\nEl titulo de la segunda pelicula extraída es: ",segundo.titulo);


console.log("========== PARTE E: Extra/Complementaria ==========");

let { titulo: tituloPelicula} = catalogo[0];

console.log("El titulo extraído es: ",tituloPelicula);

let {lateralidad = "Diestro"} = usuario;

console.log("La propiedad inexistente es lateralidad, la cual es: ",lateralidad);

let juego1 = "Expedition 33";
let juego2 = "Persona 5: Royal"

console.log("El juego 1 es: ",juego1," y el juego 2 es: ",juego2);

[juego1,juego2] = [juego2,juego1]

console.log("El juego 1 es: ",juego1," y el juego 2 es: ",juego2);
