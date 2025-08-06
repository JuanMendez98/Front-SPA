const routes = {
    '#/'        : () => import('./views/home.js'),
    '#/about'   : () => import('./views/about.js'),
    '#/login'   : () => import('./views/login.js'),
    '#/register': () => import('./views/register.js')
}
const notFount = () => import('./views/notfound.js');
const navContainer = document.querySelector('#nav-container');

export async function router(hash) {
    const app = document.querySelector('#app');
    const route = hash || '#/';
    const viewModule = routes[route]  || notFount;

    // Ocultar nav en login y register
    if (route === '#/login' || route === '#/register') {
            navContainer.style.display = 'none';
    } else {
            navContainer.style.display = 'block';
            
    }

    try {
        const module = await viewModule();
        app.innerHTML = '';
        app.appendChild(await module.render())
    } catch (error) {
        console.error( 'Error al cargar la vista', error);
        app.innerHTML = '<h2> Error al cargar la vista </h2>';
    }
};

