import express, { urlencoded } from 'express';
import cors from 'cors';

import client from './src/common/db.js';
import routes from './src/pelicula/routes.js';
import actorRoutes from './src/actor/routes.js';


const PORTS = 3000 || 4000;
const app = express();

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
    return res.send('Bienvenido al cine Iplacex');
});

app.use('/api', routes);
app.use('/api', actorRoutes);


try {
    await client.connect();
    console.log('Conectado al cluster de MongoDB Atlas');

    app.listen(PORTS, () => {
        console.log(`Servidor corriendo en http://localhost:${PORTS}`);
    })
} catch (e) {
    console.log('Error al conectar con el cluster de MongoDB Atlas');
    process.exit(1);
};


/*
const PORTS = [3000, 4000];

try {
    await client.connect();
    console.log('Conectado al cluster de MongoDB Atlas');

    PORTS.forEach(port => {
        app.listen(port, () => {
            console.log(`Servidor corriendo en http://localhost:${port}`);
        });
    });
    
} catch (e) {
    console.log('Error al conectar con el cluster de MongoDB Atlas');
    process.exit(1);
}
*/
