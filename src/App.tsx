import {useLoadPets} from "./dataForApp.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import Home from "./Home.tsx";
import PetOverview from "./PetOverview.tsx";
import PetDetails from "./PetDetails.tsx";
import NewPet from "./NewPet.tsx";


function App() {

    useLoadPets();

    const router = createBrowserRouter([
        {
            path: "/",
            element: <Home />,
            children: [
                { path: "/pets", element: <PetOverview /> },
                { path: "/pet/:petId", element: <PetDetails /> },
                { path: "/new-pet", element: <NewPet /> },
            ],
        },
    ]);

    return <RouterProvider router={router} />;
}

export default App
