import {useAtom} from "jotai";
import {AllPetsAtom} from "./PetAtom.ts";
import {Link} from "react-router";


export default function PetOverview() {
    const [allPets] = useAtom(AllPetsAtom);

    return (
      <div className="p-4 space-y-3">
          <div className="mb-2">
              <Link to="/new-pet" className="btn btn-success btn-soft">+ New Pet</Link>
          </div>

          {allPets.map(pet => (
              <div key={pet.id} className="flex items-center justify-between border rounded p-3">
                  <div>
                      <div className="font-semibold">{pet.name}</div>
                      <div className="text-sm opacity-70">{pet.breed} • {pet.sold ? "SOLD" : "Available"}</div>
                  </div>
                  <Link to={`/pet/${pet.id}`} className="btn btn-secondary btn-soft">Details</Link>
              </div>
          ))}
      </div>
    );
}