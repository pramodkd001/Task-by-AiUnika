import Map from "@/components/Map";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-6">Next.js with Mapbox</h1>
      <div className="w-full max-w-6xl h-[600px] rounded-lg overflow-hidden shadow-lg">
        <Map />
      </div>
    </main>
  );
}
