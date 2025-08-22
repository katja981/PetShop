import {Outlet} from "react-router/internal/react-server-client";
import {useNavigate} from "react-router";


export default function Home() {

    const navigate = useNavigate()

    return <div>

        <h1 className="text-4xl font-bold text-center mb-4">
            Welcome to My PetShop!
        </h1>

        <nav className="flex justify-center items-center gap-3 flex-wrap p-3 border-b">
                <button
                    className="btn btn-soft btn-secondary"
                    onClick={() =>
                        navigate("/")
                    }>Home</button>
                <button
                    className="btn btn-soft btn-secondary"
                    onClick={() => {
                        navigate(-1)
                    }}>Go back</button>
                <button
                    className="btn btn-soft btn-secondary"
                    onClick={() => {
                        navigate('/pets')
                    }}>Pets</button>
        </nav>

        <Outlet></Outlet>

        <br/>
        <hr/>
    </div>
}