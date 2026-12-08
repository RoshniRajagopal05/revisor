
import { useEffect, useState } from 'react';
import api from './services/api';

function App() {
    const [message, setMessage] = useState('Connecting...');

    useEffect(() => {
        api.get('health/')
            .then((response) => {
                setMessage(response.data.message);
            })
            .catch((error) => {
                console.error('API Error:', error);
                setMessage('Backend connection failed!');
            });
    }, []);

    return (
        <div>
            <h1>Revisor</h1>
            <p>{message}</p>
        </div>
    );
}

export default App;

