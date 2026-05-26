import type React from "react";
import {
  useAddAristMutation,
  useUpdateArtistMutation,
} from "./states/apiSlice";
import type { FormDataType } from "./App";

interface DetailsProps {
  formState: FormDataType;
  selectedId: number | null;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function Details({ formState, selectedId, onChange }: DetailsProps) {
  const [add] = useAddAristMutation();
  const [update] = useUpdateArtistMutation();
  // state for errors

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    // validation

    if (selectedId) {
      const newArtist = await update({
        artist: formState,
        id: selectedId,
      }).unwrap();
      console.log(newArtist);
    } else {
      const newArtist = await add(formState).unwrap();
      console.log(newArtist);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Details</h2>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formState.name}
          onChange={onChange}
        />
      </div>
      <div>
        <label htmlFor="name">Year:</label>
        <input
          type="number"
          id="year"
          name="year"
          value={formState.year}
          onChange={onChange}
        />
      </div>
      <div>
        <label htmlFor="name">Biography:</label>
        <input
          type="text"
          id="biography"
          name="biography"
          value={formState.biography ?? ""}
          onChange={onChange}
        />
      </div>
      <button className="waves-effect waves-light btn" type="submit">
        {selectedId ? "Save" : "Add"}
      </button>
    </form>
  );
}

export default Details;
