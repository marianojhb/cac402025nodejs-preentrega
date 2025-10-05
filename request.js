import  chalk from 'chalk';

// Funcion genérica
export async function request(url, opciones = {})
{
    try
    {
        const response = await fetch (url, opciones);
        console.log(chalk.bgGreen("Status:"),response.status);
        const text = await response.text();
        if (!text) 
        {
            console.log(chalk.red("Respuesta vacía o JSON inválido."));
            return; // cortar ejecución
        }
        const data = JSON.parse(text); // <-- parsear manualmente
        console.log(chalk.bgBlue("Respuesta:"), data);
    } 
    catch (e)
    {
        console.log(chalk.red("Error"),e);
    } 
    finally {
        console.log(chalk.bgGreen("Fetch terminado."));
    }
}