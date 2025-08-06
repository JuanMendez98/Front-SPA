export function render(){
    const section = document.createElement('section');

    section.innerHTML = `
    
        <div> 
            <form id="register-form"> 
                <h1> Register </h1>
                
                <label for="email" required> Email </label>
                <input type="email" id="email" name="email" placeholder="Correo electronico" required/>

                <label for="password" required> Contraseña </label>
                <input type="password" id="password" name"password" placeholder"Contraseña" required/>

                <button type="submit"> Enviar </button>
            </form>
        </div>

        <p> Ya tienes cuenta? <a href="#/login"> Inicia sesion </a> </p>
        
        <p> <a href="#/"> Volver a inicio </a> </p>
        <> </>
    `;

    section.querySelector('#register-form').addEventListener(('submit'), (e) => {
        e.preventDefault();
        alert("Aqui se hace la conexion del register con el back")
    });


    return section
};