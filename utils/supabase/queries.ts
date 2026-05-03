import { Profile } from "@/types";
import { createClient } from "@/utils/supabase/server";
import { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { cache } from "react";

// Hàm này được cache lại để đảm bảo chỉ tạo 1 Supabase Client duy nhất cho mỗi request
export const getSupabase = cache(async () => {
  const cookieStore = await cookies();
  return createClient(cookieStore);
});

export const getUser = cache(async () => {
  const supabase = await getSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user;
});

export const getProfile = cache(async (userId?: string) => {
  let id = userId;
  if (!id) {
    const user = await getUser();
    if (!user) return null;
    id = user.id;
  }

  const supabase = await getSupabase();
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  return profile as Profile | null;
});

export const getIsAdmin = cache(async () => {
  const profile = await getProfile();
  return profile?.role === "admin";
});

const DEFAULT_FETCH_PAGE_SIZE = 1000;

interface FetchAllRowsOptions {
  pageSize?: number;
  orderBy?: string;
  ascending?: boolean;
  nullsFirst?: boolean;
}

export async function fetchAllRows<T = unknown>(
  supabase: SupabaseClient,
  table: string,
  columns = "*",
  options: FetchAllRowsOptions = {},
): Promise<T[]> {
  const pageSize = options.pageSize ?? DEFAULT_FETCH_PAGE_SIZE;
  const rows: T[] = [];
  let from = 0;

  while (true) {
    const to = from + pageSize - 1;
    const baseQuery = supabase.from(table).select(columns).range(from, to);
    const query = options.orderBy
      ? baseQuery.order(options.orderBy, {
        ascending: options.ascending ?? true,
        nullsFirst: options.nullsFirst,
      })
      : baseQuery;

    const { data, error } = await query;
    if (error) {
      throw error;
    }

    const pageRows = (data ?? []) as T[];
    rows.push(...pageRows);

    if (pageRows.length < pageSize) {
      break;
    }

    from += pageSize;
  }

  return rows;
}
