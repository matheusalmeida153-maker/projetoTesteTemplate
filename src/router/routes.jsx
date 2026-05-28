import { createBrowserRouter } from "react-router-dom"; 
import Home from "../pages/Home";
import Jogos from "../pages/Jogos";
import Jogadores from "../pages/Jogadores";
import Selecoes from "../pages/Selecoes";
import Estadios from "../pages/Estadios";

const router = createBrowserRouter([
    {path: "/", element: <Home />},
    {path: "/jogos", element: <Jogos />},
    {path: "/jogadores", element: <Jogadores />},
    {path: "/estadios", element: <Estadios />},
    {path: "/selecoes", element: <Selecoes />},
])

export default router;
