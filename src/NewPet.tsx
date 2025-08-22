import {useSetAtom} from "jotai";
import {useNavigate} from "react-router";
import {AllPetsAtom} from "./PetAtom.ts";
import {type FormEvent, useState} from "react";
import type {Pet} from "./PetDetails.tsx";


export default function NewPet() {

    const setAll = useSetAtom(AllPetsAtom);
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [breed, setBreed] = useState("");
    const [imgurl, setImgurl] = useState("");

    async function onSubmit(e: FormEvent) {
        e.preventDefault();

        try {
         const res = await fetch("https://api-divine-grass-2111.fly.dev/CreatePet", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({name, breed, imgurl, sold: false}),
         })
            const created: Pet = await res.json();
            setAll(prev => [created, ...prev]);
            navigate("/pets");
        } catch (error) {
            alert("Failed to create pet");
            console.error(error);
        }
    }

    return (
        <form onSubmit={onSubmit} className="p-4 space-y-4 max-w-md">
            <h2 className="text-x1 font-semibold">Create new pet</h2>

            <label className="form-control">
                <span className="label-text">Name</span>
                <input className="input input-bordered" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>

            <label className="form-control">
                <span className="label-text">Breed</span>
                <input className="input input-bordered" value={breed} onChange={(e) => setBreed(e.target.value)} required />
            </label>

            <label className="form-control">
                <span className="label-text">Image URL</span>
                <input className="input input-bordered" value={imgurl} onChange={(e) => setImgurl(e.target.value)} />
            </label>

            <button className="btn btn-primary">Create</button>
        </form>
    )
}