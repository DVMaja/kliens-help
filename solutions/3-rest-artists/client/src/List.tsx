import type { FormDataType } from "./App";
import { useGetArtistsQuery } from "./states/apiSlice";

interface ListProps {
  onSelect: (formData: FormDataType, id: number) => void;
}

export default function List({ onSelect }: ListProps) {
  const { data, isLoading } = useGetArtistsQuery();

  if (isLoading) {
    <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Artists</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((artist) => (
            <tr key={artist.id}>
              <td>{artist.name}</td>
              <td>
                <button
                  className="waves-effect waves-light btn"
                  onClick={() =>
                    onSelect(
                      {
                        name: artist.name,
                        year: artist.year,
                        biography: artist.biography,
                      },
                      artist.id,
                    )
                  }
                >
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
