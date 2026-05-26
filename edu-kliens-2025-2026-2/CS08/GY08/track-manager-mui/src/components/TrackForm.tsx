import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import useForm, { type FormValues } from "../hooks/useForm";
import type { Track } from "../data/track";
import { v4 as uuidv4 } from "uuid";
import { useEffect } from "react";

const INITIAL_VALUES: FormValues = {
  title: "ALMA",
  artist: "",
  genre: "rock",
  rating: "4",
  isFavorite: false,
};

interface TrackFormProps {
  addTrack: (track: Track) => void;
}

export function TrackForm({ addTrack }: TrackFormProps) {
  const { formState, handleInput, handleCheck, handleSelect } =
    useForm(INITIAL_VALUES);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    addTrack({
      id: uuidv4(),
      title: formState.title,
      artist: formState.artist,
      length: "0:00",
      rating: Number(formState.rating),
      thumbnailURL: "",
      spotifyURL: "",
      chordsURL: "",
      lyricsURL: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <TextField
          label="Title"
          name="title"
          value={formState.title}
          onChange={handleInput}
        />
        <TextField
          label="Artist"
          name="artist"
          value={formState.artist}
          onChange={handleInput}
        />

        <FormControl fullWidth>
          <InputLabel id="track-genre-label">Genre</InputLabel>
          <Select
            labelId="track-genre-label"
            label="Genre"
            name="genre"
            value={formState.genre}
            onChange={handleSelect}
          >
            <MenuItem value="rock">Rock</MenuItem>
            <MenuItem value="pop">Pop</MenuItem>
            <MenuItem value="soundtrack">Soundtrack</MenuItem>
            <MenuItem value="alternative">Alternative</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="track-rating-label">Rating</InputLabel>
          <Select
            labelId="track-rating-label"
            label="Rating"
            name="rating"
            value={formState.rating}
            onChange={handleSelect}
          >
            <MenuItem value="1">1 / 5</MenuItem>
            <MenuItem value="2">2 / 5</MenuItem>
            <MenuItem value="3">3 / 5</MenuItem>
            <MenuItem value="4">4 / 5</MenuItem>
            <MenuItem value="5">5 / 5</MenuItem>
          </Select>
        </FormControl>

        <FormControlLabel
          control={
            <Checkbox
              checked={formState.isFavorite}
              name="isFavorite"
              onChange={handleCheck}
            />
          }
          label="Mark as favorite"
        />

        <Button type="submit" variant="contained">
          Add Track
        </Button>
      </Stack>
    </form>
  );
}
