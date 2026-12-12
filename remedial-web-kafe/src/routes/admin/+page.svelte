<script lang="ts">
  import { goto } from "$app/navigation";

  $effect(() => {
    goto("/admin/menu");
  });
</script>

<p>Menyiapkan daftar menu...</p>
