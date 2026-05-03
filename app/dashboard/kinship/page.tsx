import KinshipFinder from "@/components/KinshipFinder";
import { fetchAllRows, getSupabase } from "@/utils/supabase/queries";

export const metadata = {
  title: "Tra cứu danh xưng",
};

export default async function KinshipPage() {
  type KinshipPerson = {
    id: string;
    full_name: string;
    gender: "male" | "female" | "other";
    birth_year: number | null;
    birth_order: number | null;
    generation: number | null;
    is_in_law: boolean;
    avatar_url: string | null;
  };

  type KinshipRelationship = {
    type: string;
    person_a: string;
    person_b: string;
  };

  const supabase = await getSupabase();

  const [personsData, relationships] = await Promise.all([
    fetchAllRows<KinshipPerson>(
      supabase,
      "persons",
      "id, full_name, gender, birth_year, birth_order, generation, is_in_law, avatar_url",
      { orderBy: "id" },
    ),
    fetchAllRows<KinshipRelationship>(
      supabase,
      "relationships",
      "type, person_a, person_b",
      {
        orderBy: "id",
      },
    ),
  ]);

  const persons = [...personsData].sort((a, b) => {
    const yearA = a.birth_year ?? Number.MAX_SAFE_INTEGER;
    const yearB = b.birth_year ?? Number.MAX_SAFE_INTEGER;
    if (yearA !== yearB) return yearA - yearB;
    return a.full_name.localeCompare(b.full_name, "vi");
  });

  return (
    <div className="flex-1 w-full relative flex flex-col pb-12">
      <div className="w-full relative z-20 py-6 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <h1 className="title">Tra cứu danh xưng</h1>
        <p className="text-stone-500 mt-1 text-sm">
          Chọn hai thành viên để tự động tính cách gọi theo quan hệ gia phả
        </p>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">
        <KinshipFinder
          persons={persons}
          relationships={relationships}
        />
      </main>
    </div>
  );
}
