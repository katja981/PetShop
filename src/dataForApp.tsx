import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { AllPetsAtom } from "./PetAtom.ts";

export function useLoadPets() {
    const setAllPets = useSetAtom(AllPetsAtom);

    useEffect(() => {
        (async () => {
            const res = await fetch("https://api-divine-grass-2111.fly.dev/GetPets");
            const allPets = await res.json();
            setAllPets(allPets);
        })();
    }, [setAllPets]);
}