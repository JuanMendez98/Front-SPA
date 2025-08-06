export function render (){
    const section = document.createElement('section');
    
    section.innerHTML = `
        <h1> iniciar sesion </h1>
        <form id="login-form">  

            <label for="email"> Correo </label>
            <input type="email" id="email" name="email" placeholder="Correo electronico" required/>
            <br/>
            <label for="password"> Contraseña </label>
            <input type="password" id="password" name="password" placeholder="Contraseña" required/>    
            
            <button type="submit"> Ingresar </button>    

        </form>

        <p> No tienes cuenta? <a href="#/register"> Regsitrate aqui </a>  </p>

        <p> <a href="#/"> Volver a inicio </a> </p>    
        
        <> </>    
    `;

    section.querySelector('#login-form').addEventListener(('submit'), (e) => {
        e.preventDefault();
        alert('Aqui se hara la comunicacion del login con el back')
    });


    return section
};