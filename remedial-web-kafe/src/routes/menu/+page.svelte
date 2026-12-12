<script lang="ts">
  import MenuCard from "#lib/MenuCard.svelte";

  let { data } = $props();

  let kataKunci = $state("");
  let kategoriDipilih = $state("Semua");

  const menuTersaring = $derived(
    data.menu.filter((item) => {
      const cocokNama = item.nama
        .toLowerCase()
        .includes(kataKunci.trim().toLowerCase());
      const cocokKategori =
        kategoriDipilih === "Semua" || item.kategori === kategoriDipilih;
      return cocokNama && cocokKategori;
    })
  );
</script>

<div class="page-head">
  <div>
    <h1>Katalog Menu</h1>
    <p class="subtitle">Sajian Kopi Kalimas yang ikut berubah mengikuti stok terbaru di dapur.</p>
  </div>
  <span class="status-pill" class:online={data.dariApi} class:offline={!data.dariApi}>
    {data.dariApi ? "Terhubung ke API (Data Langsung)" : "Mode Offline (Data Cadangan)"}
  </span>
</div>

<div class="filter-bar">
  <input
    type="text"
    bind:value={kataKunci}
    placeholder="Cari kopi, teh, atau camilan..."
  />
  <select bind:value={kategoriDipilih}>
    <option value="Semua">Semua Kategori</option>
    <option value="Kopi">Kopi</option>
    <option value="Non-Kopi">Non-Kopi</option>
    <option value="Makanan">Makanan</option>
  </select>
</div>

<p class="meta">Menampilkan <strong>{menuTersaring.length}</strong> sajian</p>

{#if menuTersaring.length === 0}
  <div class="empty-state">
    <p>Belum ada sajian yang cocok. Coba kata kunci atau kategori lain.</p>
  </div>
{:else}
  <div class="grid-menu">
    {#each menuTersaring as menu (menu.id)}
      <MenuCard {menu} />
    {/each}
  </div>
{/if}
