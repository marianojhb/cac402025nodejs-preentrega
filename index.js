import { request } from './request.js'
import chalk from "chalk";

const API = 'https://fakestoreapi.com/';

const argumentos = process.argv.slice(2);

// No se proveen argumentos:
if(argumentos.length < 2 ) 
{
    console.log("Faltan argumentos");
    process.exit()
}

const method = argumentos.shift(); // Saco del Array GET/PUT/DELETE

switch (method.toUpperCase())
{
    case 'GET':
        if (argumentos.length == 1 && (argumentos[0] === ('products') || argumentos[0].startsWith('products/')))
        {
            request(API + argumentos);

        } else {
            console.log(chalk.bgBlackBright.red("❌ Error en la sintaxis o en la cantidad de argumentos"));
            console.log(chalk.bgBlackBright("El uso correcto es:"));
            console.log(chalk.bgBlackBright("'node index.js GET products'"));
            console.log(chalk.bgBlackBright("'node index.js GET products/<id_number>'"));
        }
        break;

    case 'POST':
        if (argumentos.length < 5 && !argumentos[0].startsWith('products')) 
        {
            console.log(chalk.red.bgBlackBright("❌ Error en la sintaxis o en la cantidad de argumentos"));
            console.log(chalk.bgBlackBright("El uso correcto es:"));
            console.log(chalk.bgBlackBright("'node index.js POST <titulo> <precio> <descripcion> <categoria> <img_url:opcional>'"));
            console.log(chalk.bgBlackBright("y los campos vacíos con comillas '' o \"\" "));
            process.exit();
        }

        const [, title = '', price=0, description='', category='', image= ''] = argumentos; // Destructuring operator

        const producto = {title: `${title}`, price: `${price}`, description: `${description}`, category: `${category}`, image: `${image}` }; 
        request(API+'products',{
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        })
        break;

    case 'DELETE':
        if (argumentos.length != 1 || !argumentos[0].startsWith('products')) 
        {
            console.log(chalk.red.bgBlackBright("❌ Error en la sintaxis o en la cantidad de argumentos"));
            console.log(chalk.bgBlackBright("El uso correcto es:"));
            console.log(chalk.bgBlackBright("'node index.js DELETE products/<id>'"));
            process.exit();
        }
        request(API + argumentos, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
        });        
        break;
    default:
        console.log(chalk.bgRed("Comando no reconocido"));
}

    
    
    





