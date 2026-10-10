// Videos fijos, provistos por Delucco — los visitantes nunca cargan nada acá,
// solo los reproducen. El orden entre los tres no importa.
const shortVideos = ["/videos/delucco-3.mp4", "/videos/impuestos-1.mp4", "/videos/reforma-1.mp4"];

function VideoShortCard({ src }: { src: string }) {
  return (
    <div className="short-card short-card-filled">
      <video src={src} className="h-full w-full object-cover" controls autoPlay muted loop playsInline />
    </div>
  );
}

export default function ContactVideos() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
      {shortVideos.map((src) => <VideoShortCard key={src} src={src} />)}
    </div>
  );
}
