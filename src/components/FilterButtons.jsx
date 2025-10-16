import { useRecoilState } from "recoil";
import { filterAtom } from "../recoil/filterAtom";

export default function FilterButtons() {
  const [filter, setFilter] = useRecoilState(filterAtom);

    return (
    <div>
        <button onClick={() => setFilter("todas")}>
            {filter === "todas" ? "👉 Todas" : "Todas"}
        </button>
        <button onClick={() => setFilter("concluídas")}>
            {filter === "concluídas" ? "👉 Concluídas" : "Concluídas"}
        </button>
        <button onClick={() => setFilter("pendentes")}>
            {filter === "pendentes" ? "👉 Pendentes" : "Pendentes"}
        </button>
    </div>
  );
}