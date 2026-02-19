const categories = [
  "Music",
  "Gaming",
  "Movies",
  "News",
  "Sports",
  "Education",
  "Technology",
];

export default function SideBar({ setSelectedCategory }) {
  return (
    <div className="w-48 p-4 bg-black hidden md:block">
      {categories.map((cat) => (
        <p
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          className="cursor-pointer mb-3 hover:text-red-500"
        >
          {cat}
        </p>
      ))}
    </div>
  );
}
