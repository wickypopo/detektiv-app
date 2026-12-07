import Win95Audio from "../components/Audio";
import { northpolePodcast } from "../data/data";

export default function PodcastProgram() {
  return (
    <article className="flex min-w-0 flex-1 flex-col gap-3 p-4">
      <h2 className="text-3xl">{northpolePodcast.title}</h2>
      <Win95Audio
        label={northpolePodcast.title}
        src={`${import.meta.env.BASE_URL}sounds/podcast.mpeg`}
      />
    </article>
  );
}
