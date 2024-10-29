<script setup lang="ts">
import { MapPin, Calendar, UserPlus } from 'lucide-vue-next';
import { ref } from 'vue';

// Estado para controlar a exibição dos campos e mensagens de erro
const showTravelersInput = ref(false);
const tripLocation = ref('');
const tripDate = ref('');
const errorMessage = ref(''); // Para armazenar mensagens de erro
const isError = ref(false); // Para controlar o estado de erro

// Função para mostrar o campo de e-mail, apenas se local e data estiverem preenchidos
const handleContinue = () => {
  if (tripLocation.value && tripDate.value) {
    showTravelersInput.value = true;
    errorMessage.value = ''; // Limpar mensagem de erro
    isError.value = false; // Limpar estado de erro
  } else {
    errorMessage.value = 'Por favor, preencha o local e a data antes de continuar.';
    isError.value = true; // Atualiza estado de erro
  }
}
</script>

<template>
  <main class="flex flex-col items-center justify-center w-screen h-screen">
    <div class="text-center">
      <h1 class="text-4xl font-semibold">plann.er</h1>
      <p class="mt-2 text-zinc-300 text-lg">Convide seus amigos e planeje sua próxima viagem!</p>
    </div>

    <!-- Primeira seção: Local e Data -->
    <div class="flex items-center bg-zinc-900 rounded-lg mt-10 w-[720px] p-3">
      <MapPin />
      <input type="text" v-model="tripLocation" placeholder="Para onde você vai?"
        :class="{ 'border border-red-500': isError && !tripLocation }"
        class="bg-transparent border-none outline-none text-white ml-2 flex-1" />
      <div class="flex-1 flex justify-end">
        <div class="flex gap-3 items-center">
          <Calendar />
          <input type="text" v-model="tripDate" placeholder="Quando?"
            :class="{ 'border border-red-500': isError && !tripDate }"
            class="bg-transparent border-none outline-none text-white w-28" />
        </div>
        <button @click="handleContinue"
          class="bg-lime-300 text-black px-6 py-2 rounded-md hover:bg-lime-400 transition">
          Continuar
        </button>
      </div>
    </div>

    <!-- Mensagem de erro -->
    <p v-if="isError" class="text-red-500 text-sm mt-2">{{ errorMessage }}</p>

    <!-- Segunda seção: E-mail dos viajantes (exibido após continuar) -->
    <div v-if="showTravelersInput" class="flex items-center bg-zinc-900 rounded-lg mt-5 w-[720px] p-3">
      <UserPlus />
      <input type="email" id="traveler-email" placeholder="Quem estará na viagem?"
        class="bg-transparent border-none outline-none text-white ml-2 flex-1" />
      <button class="bg-lime-300 text-black px-6 py-2 rounded-md hover:bg-lime-400 transition">
        Confirmar viagem
      </button>
    </div>

    <span class="text-sm mt-8 text-center">
      <p class="text-zinc-500">Ao planejar sua viagem pela plann.er você automaticamente concorda <br>com nossos
        <a href="#" class="text-zinc-300 underline">termos de uso</a> e
        <a href="#" class="text-zinc-300 underline">políticas de privacidade</a>.
      </p>
    </span>
  </main>
</template>
