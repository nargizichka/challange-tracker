
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './router/index.jsx'
import './i18n'
import 'remixicon/fonts/remixicon.css';

function App() {
    return (
        <BrowserRouter>
            <AppRoutes />
        </BrowserRouter>
    )
}

export default App
