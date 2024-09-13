<script setup lang="ts">
import { MapPin, Calendar } from 'lucide-vue-next';
</script>

<template>
  <main class="flex flex-col items-center justify-center w-screen h-screen">
    <div class="text-center">
      <h1 class="text-4xl font-semibold">plann.er</h1>
      <p class="mt-2 text-zinc-300 text-lg">Convide seus amigos e planeje sua próxima viagem!</p>
    </div>

    <div class="flex items-center bg-zinc-900 rounded-lg mt-10 w-[720px] p-3">
      <MapPin />
      <input type="text" id="trip" placeholder="Para onde você vai?"
        class=" bg-transparent border-none outline-none text-white ml-2" />
      <div class="flex-1 flex justify-end">
        <div class="flex gap-3 items-center">
          <Calendar />
          <input type="text" id="date" placeholder="Quando?"
            class="bg-transparent border-none outline-none text-white w-28" />
        </div>
        <button class="bg-lime-300 text-black px-6 py-2 rounded-md hover:bg-lime-400 transition">
          Continuar
        </button>
      </div>

    </div>

    <div class="text-sm mt-8 text-center">
      <p class="text-zinc-500"> Ao planejar sua viagem pela plann.er você automaticamente concorda <br>com nossos
        <a href="#" class="text-zinc-300 underline">termos de uso</a> e
        <a href="#" class="text-zinc-300 underline">políticas de privacidade</a>.
      </p>
    </div>
  </main>
</template>
