export default function GalleryPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-purple-600">Gallery Page</h1>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="h-32 bg-purple-200 rounded"></div>
        <div className="h-32 bg-purple-200 rounded"></div>
        <div className="h-32 bg-purple-200 rounded"></div>
        <div className="h-32 bg-purple-200 rounded"></div>
      </div>
    </div>
  );
}