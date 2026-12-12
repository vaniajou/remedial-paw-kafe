import type { PageLoad } from "./$types";
import type { Menu } from "#lib/api.ts";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

interface ResponsMenu {
  success: boolean;
  data: Menu[];
}

const dataCadangan: Menu[] = [
  { id: 1, nama: "Kopi Susu Gula Aren Kalimas", kategori: "Kopi", harga: 21000, stok: 12 },
  { id: 2, nama: "Wedang Jahe Sereh", kategori: "Non-Kopi", harga: 15000, stok: 0 },
  { id: 3, nama: "Roti Bakar Srikaya Keju", kategori: "Makanan", harga: 19000, stok: 6 },
];

export const load: PageLoad = async ({ fetch }) => {
  try {
    const respons = await fetch(`${API_URL}/menu`);
    if (!respons.ok) return { menu: dataCadangan, dariApi: false };
    const isi: ResponsMenu = await respons.json();
    return {
      menu: isi.success ? isi.data : dataCadangan,
      dariApi: isi.success,
    };
  } catch {
    return { menu: dataCadangan, dariApi: false };
  }
};
