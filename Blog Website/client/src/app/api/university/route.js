import { universities } from "@/data/data";

export async function GET(request) {
  const data = universities;

  const { searchParams } = new URL(request.url);
  const searchTerm = searchParams.get('search')?.toLowerCase() || '';
  const id = searchParams.get('id');

  // Single university request
  if (id) {
    const university = data.find(uni => 
      uni.University.toLowerCase().replace(/ /g, '-') === id.toLowerCase()
    );
    return university 
      ? Response.json(university)
      : Response.json({ error: "University not found" }, { status: 404 });
  }

  // Filter universities
  const filtered = data.filter(uni => {
    const searchContent = [
      uni.University,
      uni.City,
      ...uni.Core_Majors
    ].join(' ').toLowerCase();
    return searchContent.includes(searchTerm);
  });

  return Response.json(filtered);
}