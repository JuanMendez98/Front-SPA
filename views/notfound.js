export function render(){

    const section = document.createElement('section');


    section.innerHTML = `

        <h1> PAGINA NO ENCONTRADA </h1>
        <p> La pagina a la cual estas navegando no existe </p>
        <a href="#/"> Volver a inicio </a>
    `;

    return section
};