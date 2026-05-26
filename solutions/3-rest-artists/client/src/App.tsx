import { useState } from "react";
import Details from "./Details";
import List from "./List";

export interface FormDataType {
  name: string;
  year: number;
  biography: string | null;
}

const INITIAL_STATE: FormDataType = {
  name: "",
  year: 2000,
  biography: "",
};

function App() {
  const [formState, setFormState] = useState<FormDataType>(INITIAL_STATE);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const target = e.target;
    setFormState({ ...formState, [target.name]: target.value });
  };

  const handleSelectArtist = (formData: FormDataType, id: number) => {
    setSelectedId(id);
    setFormState(formData);
  };

  const handleNewArtisClick = () => {
    setSelectedId(null);
    setFormState(INITIAL_STATE);
  };

  return (
    <div>
      <div className="row">
        <div className="col s6">
          <List onSelect={handleSelectArtist}></List>
        </div>
        <div className="col s6">
          <Details
            formState={formState}
            onChange={handleInput}
            selectedId={selectedId}
          ></Details>
        </div>
      </div>
      <span>
        <button
          className="waves-effect waves-light btn"
          onClick={handleNewArtisClick}
        >
          New artist
        </button>
      </span>
    </div>
  );
}

export default App;
