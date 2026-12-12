<script lang="ts">
  import { goto } from "$app/navigation";
  import { simpanSesi } from "#lib/auth.svelte.ts";

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

  let email = $state("");
  let password = $state("");
  let pesan = $state("");
  let mengirim = $state(false);

  async function kirim(event: SubmitEvent) {
    event.preventDefault();
    pesan = "";
    mengirim = true;

    try {
      const respons = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const isi = await respons.json();
      if (!respons.ok || !isi.success) {
        pesan = isi.message ?? "Login gagal.";
        return;
      }

      simpanSesi(isi.data.token, { email });
      goto("/admin/menu");
    } catch {
      pesan = "Tidak dapat terhubung ke server API.";
    } finally {
      mengirim = false;
    }
  }
</script>

<div class="auth-wrap">
  <div class="auth-card">
    <div class="auth-head">
      <h1>Masuk Dapur Admin</h1>
      <p>Khusus pengelola Kopi Kalimas untuk mengatur menu &amp; stok.</p>
    </div>

    <form onsubmit={kirim} class="form-login">
      <label>
        Email
        <input type="email" bind:value={email} placeholder="admin@kafe.com" required />
      </label>

      <label>
        Password
        <input type="password" bind:value={password} placeholder="••••••••" required />
      </label>

      <button type="submit" class="btn-submit" disabled={mengirim}>
        {mengirim ? "Memproses..." : "Masuk ke Dapur Admin"}
      </button>
    </form>

    {#if pesan}
      <p class="galat">{pesan}</p>
    {/if}
  </div>
</div>
