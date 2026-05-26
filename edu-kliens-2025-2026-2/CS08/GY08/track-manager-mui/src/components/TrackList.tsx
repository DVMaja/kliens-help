import { Grid } from "@mui/material";
import type { Track } from "../data/track";
import { TrackCard } from "./TrackCard";

interface Props {
  tracks: Track[];
  onSelect: (track: Track) => void;
}

export function TrackList({ tracks, onSelect }: Props) {
  return (
    <Grid container spacing={2}>
      {tracks.map((track) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={track.id}>
          <TrackCard track={track} onSelect={onSelect} />
        </Grid>
      ))}
    </Grid>
  );
}
