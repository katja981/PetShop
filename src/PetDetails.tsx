import {AllPetsAtom} from "./PetAtom.ts";
import {useAtom} from "jotai";
import {useNavigate, useParams} from "react-router";

export type PetIdParameter = {
    petId: string
}

export interface Pet {
    id: string
    name: string
    breed: string
    imgurl: string
    sold: boolean
}

export default function PetDetails() {

    const {petId} = useParams<PetIdParameter>();
    const navigate = useNavigate();
    const [allPets, setAllPets] = useAtom(AllPetsAtom);

    const pet = allPets.find(p => p.id === petId);
    if (!pet) {
        return <div className="p-4">Pet not found</div>
    }

    const rename = () => {
        setAllPets(prev =>
        prev.map(p => (p.id === pet.id ? {...p, name: "This is a new name"} : p))
        )
    }

    const toggleSold = () => {
        setAllPets(prev =>
        prev.map(p => (p.id === pet.id ? {...p, sold: !p.sold} : p)))
    }

    const deletePet = () => {
        setAllPets(prev =>
        prev.filter(p => p.id !== pet.id));
        navigate("/pets");
    }

    return (
        <div className="p-4 space-y-4">
            <h2 className="text-2x1 font-bold">{pet.name}</h2>
            <div className="opacity-80">{pet.breed}</div>
            <img src={pet.imgurl} alt={pet.name} className="max-w-sm rounded" />'
            <div>
                Status:{" "}
                <span className={pet.sold ? "text-error" : "text-success"}>
                    {pet.sold ? "SOLD" : "Available"}
                </span>
            </div>

            <div className="flex gap-3">
                <button className="btn btn-soft" onClick={rename}>Rename</button>
                <button className="btn btn-soft" onClick={toggleSold}>
                    {pet.sold ? "Mark as available" : "Mark as sold"}
                </button>
                <button className="btn btn-error btn-soft" onClick={deletePet}>Delete</button>
            </div>
        </div>
    )
}